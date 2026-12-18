import assert from 'node:assert/strict'
import { createHmac, randomUUID } from 'node:crypto'
import { createServer } from 'node:http'
import { once } from 'node:events'
import { test } from 'node:test'
import { createApi } from './api.js'

const origin = 'http://localhost:5173'
const signingSecret = 'local-test-fixture'

async function fixture(t, webhookSecret = signingSecret, feeMode = 'DEDUCTED') {
  const sessions = new Map()
  const requests = []
  const backend = createApi({
    SASPAY_MODE: 'sandbox', SASPAY_API_KEY: 'sk_test_fixture', SASPAY_WEBHOOK_SECRET: webhookSecret,
    SASPAY_APP_ORIGIN: origin, SASPAY_DB_PATH: ':memory:',
  }, async (url, options) => {
    assert.equal(new URL(url).origin, 'https://sandbox-api.saspay.me')
    assert.equal(options.headers.Authorization, 'Bearer sk_test_fixture')
    if (options.method === 'POST') {
      const payload = JSON.parse(options.body)
      requests.push(payload)
      const id = randomUUID()
      sessions.set(id, { id, status: 'PENDING' })
      return Response.json({ success: true, data: { ...payload, fee_charge_mode: feeMode, id, checkout_url: 'https://sandbox-checkout.saspay.me/checkout/' + id }, code: 201 })
    }
    const session = sessions.get(url.split('/').at(-3))
    assert.ok(session)
    return Response.json(session)
  })

  const server = createServer(backend.handle).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve))
    await backend.close()
  })
  const base = 'http://127.0.0.1:' + server.address().port + '/api'
  async function request(path, data, cookie, headers = {}) {
    const response = await fetch(base + path, {
      method: data === undefined ? 'GET' : 'POST',
      body: data === undefined || typeof data === 'string' ? data : JSON.stringify(data),
      headers: { Origin: origin, 'Content-Type': 'application/json', ...(cookie && { Cookie: cookie }), ...headers },
    })
    return { code: response.status, body: await response.json(), cookie: response.headers.get('set-cookie')?.split(';')[0] }
  }
  async function register(email) {
    const { cookie, code } = await request('/session/register', { email, name: 'Alice', password: 'synthetic123' })
    assert.equal(code, 200)
    assert.ok(cookie)
    return (path, body) => request(path, body, cookie)
  }
  function notify(event, id, age = 0, secret = signingSecret) {
    const timestamp = String(Math.floor(Date.now() / 1000) - age)
    const raw = JSON.stringify({ event, data: { id } }, null, 2)
    const signature = createHmac('sha256', secret).update(timestamp + '.' + raw).digest('hex')
    return request('/payments/webhook', raw, null, {
      'X-Webhook-Timestamp': timestamp, 'X-Webhook-Signature': signature,
    })
  }
  return { request, register, requests, sessions, notify }
}

const create = '/payments/create-payment-intent'

test('vend le pack au tarif serveur, vérifie le paiement et crédite le compte une seule fois', async (t) => {
  const { request, register, requests, sessions, notify } = await fixture(t)
  const buyer = await register('alice@example.test')
  const buyer2 = await register('ben@example.test')
  const data = { offer: 'B', country: 'CM', requestId: randomUUID(), amount: 1, currency: 'USD' }
  assert.equal((await request(create, data)).code, 401)
  const [first, repeat, concurrent] = await Promise.all([
    buyer(create, data), buyer(create, data), buyer(create, { ...data, requestId: randomUUID() }),
  ])
  const id = first.body.id
  assert.equal(first.code, 200)
  assert.equal(repeat.body.id, id)
  assert.equal(concurrent.body.id, id)
  assert.equal(requests.length, 1)
  assert.equal(first.body.amount, 6000)
  assert.equal(requests[0].amount, '6000.00')
  assert.equal(requests[0].currency, 'XAF')
  assert.equal(requests[0].country, 'CM')
  assert.equal(requests[0].fee_charge_mode, 'DEDUCTED')
  assert.equal(new URL(requests[0].return_url).searchParams.get('commande'), id)
  assert.equal((await buyer2('/payments/' + id)).code, 404)
  assert.equal((await buyer('/payments/' + id)).body.status, 'pending')
  assert.equal((await buyer('/session')).body.credits, 0)

  const provider = sessions.values().next().value
  const tx = randomUUID()
  Object.assign(provider, { status: 'PAID', transaction_status: 'SUCCESS', transaction_id: tx })
  assert.equal((await notify('transaction.success', tx, 301)).code, 403)
  assert.equal((await notify('transaction.success', tx, 0, 'incorrect')).code, 403)
  assert.equal((await buyer('/session')).body.credits, 0)
  assert.equal((await notify('transaction.success', tx)).code, 200)
  assert.equal((await notify('transaction.success', tx)).code, 200)
  assert.equal((await buyer('/payments/' + id)).body.status, 'paid')
  assert.equal((await buyer(create, data)).body.status, 'paid')
  const account = (await buyer('/session')).body
  assert.equal(account.credits, 5)
  assert.equal(account.purchases.length, 1)
  assert.equal(account.purchases[0].currency, 'XAF')

  const unlock = { cvId: 'cv-test' }
  await Promise.all([buyer('/cv/unlock', unlock), buyer('/cv/unlock', unlock)])
  const after = (await buyer('/session')).body
  assert.equal(after.credits, 4)
  assert.deepEqual(after.unlocked, ['cv-test'])
})

test('un échec ne crédite rien et une session expirée permet une nouvelle commande', async (t) => {
  const { register, sessions, requests, notify } = await fixture(t)
  const buyer = await register('alice@example.test')
  const data = { offer: 'A', country: 'INT', requestId: randomUUID() }
  const first = (await buyer(create, data)).body
  const session = sessions.values().next().value
  assert.equal(requests[0].country, undefined)
  assert.equal(first.amount, 3.30)
  assert.equal(requests[0].amount, '3.30')
  assert.equal(requests[0].currency, 'USD')
  Object.assign(session, { transaction_status: 'FAILED', transaction_id: randomUUID() })
  assert.equal((await notify('transaction.failed', session.transaction_id)).code, 200)
  assert.equal((await buyer('/payments/' + first.id)).body.status, 'pending')
  assert.equal((await buyer('/session')).body.credits, 0)
  session.status = 'EXPIRED'
  assert.equal((await notify('transaction.cancelled', session.transaction_id)).code, 200)
  assert.equal((await buyer('/payments/' + first.id)).body.status, 'closed')
  const retry = (await buyer(create, { ...data, requestId: randomUUID() })).body
  assert.equal(retry.status, 'pending')
  assert.notEqual(retry.id, first.id)
})
test('le client ne reçoit aucun lien de paiement si SasPay ajoute les frais au prix', async (t) => {
  const { register } = await fixture(t, signingSecret, 'ADD_ON')
  const buyer = await register('alice@example.test')
  const order = await buyer(create, { offer: 'A', country: 'CM', requestId: randomUUID() })
  assert.equal(order.code, 200)
  assert.equal(order.body.status, 'unavailable')
  assert.equal(order.body.checkoutUrl, null)
})

test('le sandbox local confirme par interrogation et conserve la route de retour anglaise', async (t) => {
  const { register, requests, sessions, notify } = await fixture(t, '')
  const buyer = await register('sandbox@example.test')
  const order = await buyer(create, { offer: 'A', country: 'BJ', locale: 'en', requestId: randomUUID() })
  assert.equal(order.code, 200)
  assert.equal(new URL(requests[0].return_url).pathname, '/en/paiement')
  assert.equal(requests[0].amount, '2000.00')
  assert.equal(requests[0].currency, 'XOF')
  const provider = sessions.values().next().value
  const tx = randomUUID()
  Object.assign(provider, { status: 'PAID', transaction_status: 'SUCCESS', transaction_id: tx })
  assert.equal((await notify('transaction.success', tx)).code, 403)
  assert.equal((await buyer('/payments/' + order.body.id)).body.status, 'paid')
  assert.equal((await buyer('/session')).body.credits, 1)
})

