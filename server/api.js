import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { promisify } from 'node:util'
import { COUNTRIES, OFFERS } from '../src/data/countries.js'
import { createSasPay } from './saspay.js'

const derive = promisify(scrypt)
const digest = (value) => createHash('sha256').update(value).digest('hex')
const sessionLifetime = 60 * 60 * 24 * 14
const validId = (id) => typeof id === 'string' && /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)
const offers = Object.values(OFFERS)
const events = new Set(['transaction.success', 'transaction.failed', 'transaction.cancelled'])

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

async function readBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > 65536) throw new HttpError(413, 'Requête trop volumineuse.')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

function parse(body) {
  try {
    const value = JSON.parse(body)
    if (value && typeof value === 'object' && !Array.isArray(value)) return value
  } catch { /* invalid JSON */ }
  throw new HttpError(400, 'Requête JSON invalide.')
}

function json(res, data, status = 200) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(data))
}

export function createApi(env, request) {
  const saspay = createSasPay(env, request)
  if (!saspay) return { handle: (_req, res) => json(res, { enabled: false }, 503), close() {} }
  const file = env.SASPAY_DB_PATH || `var/moncv-${saspay.mode}.sqlite`
  if (file !== ':memory:') mkdirSync(dirname(resolve(file)), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=3000;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
      salt TEXT NOT NULL, password TEXT NOT NULL, credits INTEGER NOT NULL DEFAULT 0, pro_until TEXT
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), request_id TEXT NOT NULL,
      offer TEXT NOT NULL, country TEXT NOT NULL, amount INTEGER NOT NULL, currency TEXT NOT NULL,
      status TEXT NOT NULL, provider_id TEXT UNIQUE, transaction_id TEXT UNIQUE, checkout_url TEXT,
      created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, checked_at INTEGER NOT NULL DEFAULT 0,
      UNIQUE (user_id, request_id)
    );
    CREATE UNIQUE INDEX IF NOT EXISTS payment_open ON payments(user_id, offer, country)
      WHERE status IN ('creating', 'pending');
    CREATE INDEX IF NOT EXISTS payment_pending ON payments(status, checked_at);
    CREATE TABLE IF NOT EXISTS webhook_events (
      event TEXT NOT NULL, transaction_id TEXT NOT NULL, received_at INTEGER NOT NULL,
      PRIMARY KEY (event, transaction_id)
    );
    CREATE TABLE IF NOT EXISTS unlocked_cvs (
      user_id TEXT NOT NULL REFERENCES users(id), cv_id TEXT NOT NULL, PRIMARY KEY (user_id, cv_id)
    );
  `)

  function transaction(action) {
    db.exec('BEGIN IMMEDIATE')
    try {
      const result = action()
      db.exec('COMMIT')
      return result
    } catch (error) {
      db.exec('ROLLBACK')
      throw error
    }
  }

  const tokenFrom = (req) => (req.headers.cookie || '').match(/(?:^|;\s*)moncv_session=([a-f0-9]{64})(?:;|$)/)?.[1]
  function currentUser(req) {
    const token = tokenFrom(req)
    return token && db.prepare(`
      SELECT users.* FROM users JOIN sessions ON sessions.user_id=users.id
      WHERE sessions.token=? AND sessions.expires_at>?
    `).get(digest(token), Date.now())
  }

  function writeCookie(res, value, maxAge) {
    const secure = saspay.origin.startsWith('https:') ? '; Secure' : ''
    res.setHeader('Set-Cookie', `moncv_session=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`)
  }

  function account(user) {
    if (!user) return { user: null, credits: 0, proUntil: null, purchases: [], unlocked: [] }
    const purchases = db.prepare("SELECT * FROM payments WHERE user_id=? AND status='paid' ORDER BY updated_at DESC")
      .all(user.id).map((p) => ({
        id: p.id, date: new Date(p.updated_at).toISOString(), offer: OFFERS[p.offer].label,
        method: 'SasPay', amount: p.amount, currency: p.currency,
      }))
    const unlocked = db.prepare('SELECT cv_id FROM unlocked_cvs WHERE user_id=?').all(user.id).map((c) => c.cv_id)
    return { user: { name: user.name, email: user.email }, credits: user.credits, proUntil: user.pro_until, purchases, unlocked }
  }

  const authAttempts = new Map()
  async function signIn(data, register, req, res) {
    const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const password = data.password
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
        typeof password !== 'string' || password.length > 128 ||
        (register && (password.length < 8 || !name || name.length > 120))) {
      throw new HttpError(400, 'Vérifiez votre nom, votre email et votre mot de passe (8 caractères minimum).')
    }
    const source = req.socket.remoteAddress
    const now = Date.now()
    for (const [id, limit] of authAttempts) if (limit.until <= now) authAttempts.delete(id)
    const limit = authAttempts.get(source) || { count: 0, until: now + 60000 }
    if (++limit.count > 30) throw new HttpError(429, 'Réessayez dans une minute.')
    authAttempts.set(source, limit)
    let user = db.prepare('SELECT * FROM users WHERE email=?').get(email)
    const salt = user?.salt || randomBytes(16).toString('hex')
    const hash = await derive(password, salt, 64)
    if (register) {
      const id = randomUUID()
      const created = db.prepare('INSERT OR IGNORE INTO users (id,email,name,salt,password) VALUES (?,?,?,?,?)')
        .run(id, email, name, salt, hash.toString('hex'))
      if (!created.changes) throw new HttpError(409, 'Un compte existe déjà avec cet email.')
      user = db.prepare('SELECT * FROM users WHERE id=?').get(id)
    } else if (!user || !timingSafeEqual(hash, Buffer.from(user.password, 'hex'))) {
      throw new HttpError(401, 'Email ou mot de passe incorrect.')
    }
    const token = randomBytes(32).toString('hex')
    const old = tokenFrom(req)
    if (old) db.prepare('DELETE FROM sessions WHERE token=?').run(digest(old))
    db.prepare('DELETE FROM sessions WHERE expires_at<=?').run(now)
    db.prepare('INSERT INTO sessions VALUES (?,?,?)').run(digest(token), user.id, now + sessionLifetime * 1000)
    writeCookie(res, token, sessionLifetime)
    return account(user)
  }

  const paymentById = db.prepare('SELECT * FROM payments WHERE id=?')
  const byRequest = db.prepare('SELECT * FROM payments WHERE user_id=? AND request_id=?')
  const openPayment = db.prepare("SELECT * FROM payments WHERE user_id=? AND offer=? AND country=? AND status IN ('creating','pending')")
  const abandonInterrupted = db.prepare("UPDATE payments SET status='unavailable', updated_at=? WHERE id=? AND status='creating' AND updated_at<=?")
  function expireCreating(id) {
    const now = Date.now()
    abandonInterrupted.run(now, id, now - 30000)
  }
  const view = (p) => ({
    id: p.id, status: p.status, offer: p.offer, country: p.country, amount: p.amount,
    currency: p.currency, checkoutUrl: p.status === 'pending' ? p.checkout_url : null,
  })

  async function createPayment(data, user) {
    const offer = offers.find(({ id }) => id === data.offer)
    const country = COUNTRIES.find(({ code }) => code === data.country)
    if (!offer || !country || !validId(data.requestId)) throw new HttpError(400, 'Offre, pays ou référence invalide.')
    const selection = transaction(() => {
      const existing = byRequest.get(user.id, data.requestId)
      if (existing && (existing.offer !== offer.id || existing.country !== country.code)) {
        throw new HttpError(409, 'Référence déjà utilisée pour une autre offre.')
      }
      if (existing) {
        if (existing.status === 'creating') expireCreating(existing.id)
        return { payment: paymentById.get(existing.id) }
      }
      const open = openPayment.get(user.id, offer.id, country.code)
      if (open && (open.status !== 'creating' || Date.now() - open.updated_at < 30000)) return { payment: open }
      if (open) expireCreating(open.id)
      const id = randomUUID()
      const now = Date.now()
      db.prepare(`INSERT INTO payments (id,user_id,request_id,offer,country,amount,currency,status,created_at,updated_at)
        VALUES (?,?,?,?,?,?,?,'creating',?,?)`).run(id, user.id, data.requestId, offer.id, country.code,
        offer.priceFor(country), country.currency, now, now)
      return { payment: paymentById.get(id), created: true }
    })
    const { payment, created } = selection
    if (!created) return view(payment)
    try {
      const session = await saspay.create({ ...payment, label: offer.label, locale: data.locale }, user)
      db.prepare("UPDATE payments SET status='pending', provider_id=?, checkout_url=?, updated_at=? WHERE id=? AND status='creating'")
        .run(session.id, session.checkout_url, Date.now(), payment.id)
    } catch {
      db.prepare("UPDATE payments SET status='unavailable', updated_at=? WHERE id=? AND status='creating'").run(Date.now(), payment.id)
    }
    return view(paymentById.get(payment.id))
  }

  const checking = new Map()
  async function refresh(payment) {
    if (payment.status !== 'pending') return
    if (checking.has(payment.id)) return checking.get(payment.id)
    const job = (async () => {
      db.prepare('UPDATE payments SET checked_at=? WHERE id=?').run(Date.now(), payment.id)
      const status = await saspay.status(payment.provider_id)
      if (status.id && status.id !== payment.provider_id) throw new Error('Session SasPay incohérente.')
      transaction(() => {
        if (paymentById.get(payment.id)?.status !== 'pending') return
        if (status.status === 'PAID' && status.transaction_status === 'SUCCESS' && status.transaction_id) {
          const now = Date.now()
          db.prepare("UPDATE payments SET status='paid', transaction_id=?, updated_at=? WHERE id=?")
            .run(status.transaction_id, now, payment.id)
          const offer = OFFERS[payment.offer]
          if (offer.type === 'credits') {
            db.prepare('UPDATE users SET credits=credits+? WHERE id=?').run(offer.credits, payment.user_id)
          } else {
            const user = db.prepare('SELECT pro_until FROM users WHERE id=?').get(payment.user_id)
            const until = new Date(Math.max(now, Date.parse(user.pro_until) || 0))
            const day = until.getUTCDate()
            until.setUTCDate(1)
            until.setUTCMonth(until.getUTCMonth() + offer.months)
            const last = new Date(Date.UTC(until.getUTCFullYear(), until.getUTCMonth() + 1, 0)).getUTCDate()
            until.setUTCDate(Math.min(day, last))
            db.prepare('UPDATE users SET pro_until=? WHERE id=?').run(until.toISOString(), payment.user_id)
          }
        } else if (['CANCELLED', 'CANCELED', 'EXPIRED', 'FAILED'].includes(status.status)) {
          db.prepare("UPDATE payments SET status='closed', updated_at=? WHERE id=?").run(Date.now(), payment.id)
        }
      })
    })()
    checking.set(payment.id, job)
    try { await job } finally { checking.delete(payment.id) }
  }

  let reconciliation
  function reconcile() {
    if (reconciliation) return reconciliation
    const rows = db.prepare("SELECT * FROM payments WHERE status='pending' ORDER BY checked_at LIMIT 10").all()
    reconciliation = Promise.allSettled(rows.map(refresh)).finally(() => { reconciliation = null })
    return reconciliation
  }
  const timer = setInterval(reconcile, 60000)
  timer.unref()

  async function route(req, res) {
    const { pathname } = new URL(req.url, 'http://localhost')
    const method = req.method
    if (method === 'GET' && pathname === '/api/session') {
      return json(res, { enabled: true, mode: saspay.mode, ...account(currentUser(req)) })
    }
    if (method === 'POST' && pathname === '/api/payments/webhook') {
      const raw = await readBody(req)
      if (!saspay.verifyWebhook(req.headers, raw)) throw new HttpError(403, 'Signature invalide.')
      const { event, data } = parse(raw)
      if (events.has(event) && typeof data?.id === 'string' && data.id.length <= 128) {
        const recorded = db.prepare('INSERT OR IGNORE INTO webhook_events VALUES (?,?,?)').run(event, data.id, Date.now())
        if (recorded.changes) void reconcile()
      }
      return json(res, { received: true })
    }
    if (method === 'POST' && req.headers.origin !== saspay.origin) throw new HttpError(403, 'Origine invalide.')
    if (method === 'POST' && ['/api/session/login', '/api/session/register'].includes(pathname)) {
      return json(res, await signIn(parse(await readBody(req)), pathname.endsWith('/register'), req, res))
    }
    if (method === 'POST' && pathname === '/api/session/logout') {
      const token = tokenFrom(req)
      if (token) db.prepare('DELETE FROM sessions WHERE token=?').run(digest(token))
      writeCookie(res, '', 0)
      return json(res, account(null))
    }
    const user = currentUser(req)
    if (!user) throw new HttpError(401, 'Connectez-vous pour continuer.')
    if (method === 'POST' && pathname === '/api/payments/create-payment-intent') {
      return json(res, await createPayment(parse(await readBody(req)), user))
    }
    const match = /^\/api\/payments\/([\da-f-]+)$/i.exec(pathname)
    if (method === 'GET' && match) {
      const payment = paymentById.get(match[1])
      if (!payment || payment.user_id !== user.id) throw new HttpError(404, 'Commande introuvable.')
      if (payment.status === 'creating') expireCreating(payment.id)
      if (Date.now() - payment.checked_at > 4000) await refresh(payment).catch(() => {})
      return json(res, view(paymentById.get(payment.id)))
    }
    if (method === 'POST' && pathname === '/api/cv/unlock') {
      const { cvId } = parse(await readBody(req))
      if (typeof cvId !== 'string' || !/^cv-[\da-z-]{1,100}$/.test(cvId)) throw new HttpError(400, 'CV invalide.')
      transaction(() => {
        if (db.prepare('SELECT 1 FROM unlocked_cvs WHERE user_id=? AND cv_id=?').get(user.id, cvId)) return
        const fresh = db.prepare('SELECT credits, pro_until FROM users WHERE id=?').get(user.id)
        if (!(Date.parse(fresh.pro_until) > Date.now())) {
          const spent = db.prepare('UPDATE users SET credits=credits-1 WHERE id=? AND credits>0').run(user.id)
          if (!spent.changes) throw new HttpError(409, 'Crédits insuffisants.')
        }
        db.prepare('INSERT INTO unlocked_cvs VALUES (?,?)').run(user.id, cvId)
      })
      return json(res, account(currentUser(req)))
    }
    throw new HttpError(404, 'Route introuvable.')
  }

  return {
    async handle(req, res) {
      try { await route(req, res) } catch (error) {
        if (res.headersSent || res.destroyed) return
        if (!error.status) console.error('Erreur interne mboko CV', error.name)
        json(res, { error: error.status ? error.message : 'Le service est momentanément indisponible.' }, error.status || 500)
      }
    },
    async close() {
      clearInterval(timer)
      await reconciliation
      await Promise.allSettled(checking.values())
      db.close()
    },
  }
}
