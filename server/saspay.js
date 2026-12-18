import { createHmac, timingSafeEqual } from 'node:crypto'

export function createSasPay(env, request = fetch) {
  const live = env.SASPAY_MODE === 'live'
  const host = live ? 'api.saspay.me' : 'sandbox-api.saspay.me'
  const checkoutOrigin = live ? 'https://pay.saspay.me' : 'https://sandbox-checkout.saspay.me'
  const key = env.SASPAY_API_KEY
  const secret = env.SASPAY_WEBHOOK_SECRET
  if (env.SASPAY_MODE && !['sandbox', 'live'].includes(env.SASPAY_MODE)) {
    throw new Error('SASPAY_MODE doit être sandbox ou live.')
  }
  if (!key && !secret) return null
  if (!key?.startsWith(live ? 'sk_live_' : 'sk_test_') || !env.SASPAY_APP_ORIGIN) {
    throw new Error('Configurez une clé SasPay du bon environnement et SASPAY_APP_ORIGIN.')
  }
  const appUrl = new URL(env.SASPAY_APP_ORIGIN)
  if (appUrl.href !== appUrl.origin + '/' || (appUrl.protocol !== 'https:' &&
      (live || !['localhost', '127.0.0.1'].includes(appUrl.hostname)))) {
    throw new Error('SASPAY_APP_ORIGIN doit être une origine HTTPS, ou localhost en sandbox.')
  }
  if (!secret && (live || !['localhost', '127.0.0.1'].includes(appUrl.hostname))) {
    throw new Error('Configurez le secret du webhook SasPay pour cette origine.')
  }

  async function call(path, data) {
    const response = await request(`https://${host}/api/v1/${path}`, {
      method: data ? 'POST' : 'GET',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: data && JSON.stringify(data),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (!response.ok) throw new Error(`SasPay a renvoyé HTTP ${response.status}`)
    const result = await response.json()
    if (result?.success === false) throw new Error('SasPay a refusé la requête.')
    return result?.data ?? result
  }

  return {
    mode: live ? 'live' : 'sandbox',
    origin: appUrl.origin,
    async create(payment, user) {
      const returnUrl = new URL(payment.locale === 'en' ? '/en/paiement' : '/paiement', appUrl)
      returnUrl.searchParams.set('offre', payment.offer)
      returnUrl.searchParams.set('commande', payment.id)
      const session = await call('checkout-sessions/', {
        amount: payment.amount.toFixed(2),
        currency: payment.currency,
        fee_charge_mode: 'DEDUCTED',
        ...(payment.country === 'INT' ? {} : { country: payment.country }),
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        description: `mboko CV — ${payment.label}`,
        customer_email: user.email,
        customer_name: user.name,
        return_url: returnUrl.href,
        metadata: { order_id: payment.id },
      })
      if (typeof session.id !== 'string' || !session.id ||
          new URL(session.checkout_url).origin !== checkoutOrigin ||
          Number(session.amount) !== payment.amount || session.currency !== payment.currency) {
        throw new Error('Réponse de checkout SasPay incohérente.')
      }
      if (session.fee_charge_mode !== 'DEDUCTED') {
        throw new Error('SasPay ne confirme pas la prise en charge des frais par le marchand.')
      }
      return session
    },
    status(id) {
      return call(`checkout-sessions/${encodeURIComponent(id)}/status/`)
    },
    verifyWebhook(headers, body) {
      if (!secret) return false
      const timestamp = headers['x-webhook-timestamp']
      const signature = headers['x-webhook-signature']
      if (typeof timestamp !== 'string' || !/^\d{10}$/.test(timestamp) ||
          Math.abs(Date.now() / 1000 - Number(timestamp)) > 300 ||
          typeof signature !== 'string' || !/^[a-f0-9]{64}$/.test(signature)) return false
      const expected = createHmac('sha256', secret).update(timestamp + '.').update(body).digest()
      return timingSafeEqual(expected, Buffer.from(signature, 'hex'))
    },
  }
}
