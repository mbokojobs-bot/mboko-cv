import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { SEED_REVIEWS } from '../data/content.js'
import { api } from '../lib/api.js'
import { DEFAULT_COUNTRY } from '../data/countries.js'

const AppContext = createContext(null)

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem('moncv.' + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
const save = (key, value) => {
  try { localStorage.setItem('moncv.' + key, JSON.stringify(value)) } catch { /* quota */ }
}

// Hash simple (démonstration). En production : bcrypt côté serveur.
const hash = (s) => btoa(unescape(encodeURIComponent(s))).split('').reverse().join('')

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => load('session', null))
  const [users, setUsers] = useState(() => load('users', []))
  const [cvs, setCvs] = useState(() => load('cvs', []))
  const [credits, setCredits] = useState(() => load('credits', 0))
  const [proUntil, setProUntil] = useState(() => load('proUntil', null))
  const [purchases, setPurchases] = useState(() => load('purchases', []))
  const [reviews, setReviews] = useState(() => load('reviews', SEED_REVIEWS))
  const [country, setCountry] = useState(() => load('country', DEFAULT_COUNTRY))
  const [toasts, setToasts] = useState([])
  const [remote, setRemote] = useState(null)

  const refreshAccount = useCallback(async () => {
    const data = await api('/session')
    setRemote(data)
    return data
  }, [])

  useEffect(() => {
    refreshAccount().catch(() => setRemote({ enabled: false, unavailable: true }))
  }, [refreshAccount])

  useEffect(() => { save('session', user) }, [user])
  useEffect(() => { save('users', users) }, [users])
  useEffect(() => { save('cvs', cvs) }, [cvs])
  useEffect(() => { save('credits', credits) }, [credits])
  useEffect(() => { save('proUntil', proUntil) }, [proUntil])
  useEffect(() => { save('purchases', purchases) }, [purchases])
  useEffect(() => { save('reviews', reviews) }, [reviews])
  useEffect(() => { save('country', country) }, [country])

  const toast = useCallback((msg, type = 'ok') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, msg, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200)
  }, [])

  const signUp = useCallback((name, email, password) => {
    const clean = email.trim().toLowerCase()
    if (users.some((u) => u.email === clean)) return { ok: false, error: 'Un compte existe déjà avec cet email.' }
    if (password.length < 6) return { ok: false, error: 'Mot de passe : 6 caractères minimum.' }
    const u = { name: name.trim(), email: clean, pass: hash(password), createdAt: Date.now() }
    setUsers((prev) => [...prev, u])
    setUser({ name: u.name, email: u.email })
    return { ok: true }
  }, [users])

  const signIn = useCallback((email, password) => {
    const clean = email.trim().toLowerCase()
    const u = users.find((x) => x.email === clean)
    if (!u || u.pass !== hash(password)) return { ok: false, error: 'Email ou mot de passe incorrect.' }
    setUser({ name: u.name, email: u.email })
    return { ok: true }
  }, [users])

  const signOut = useCallback(() => setUser(null), [])

  const authenticate = useCallback(async (register, name, email, password) => {
    if (!remote || remote.unavailable) return { ok: false, error: 'Connexion momentanément indisponible.' }
    if (!remote.enabled) {
      if (!import.meta.env.DEV) return { ok: false, error: 'Connexion momentanément indisponible.' }
      return register ? signUp(name, email, password) : signIn(email, password)
    }
    try {
      const account = await api(register ? '/session/register' : '/session/login', { name, email, password })
      setRemote((state) => ({ ...state, ...account }))
      return { ok: true }
    } catch (error) {
      return { ok: false, error: error.message }
    }
  }, [remote, signIn, signUp])

  const logout = useCallback(async () => {
    if (!remote?.enabled) { signOut(); return true }
    try {
      const account = await api('/session/logout', {})
      setRemote((state) => ({ ...state, ...account }))
      return true
    } catch (error) {
      toast(error.message, 'error')
      return false
    }
  }, [remote, signOut, toast])

  const saveCv = useCallback((cv) => {
    setCvs((prev) => {
      const idx = prev.findIndex((c) => c.id === cv.id)
      const next = { ...cv, updatedAt: Date.now() }
      if (idx >= 0) { const copy = [...prev]; copy[idx] = next; return copy }
      return [next, ...prev]
    })
  }, [])

  const deleteCv = useCallback((id) => setCvs((prev) => prev.filter((c) => c.id !== id)), [])

  const isPro = proUntil && new Date(proUntil) > new Date()

  const recordPurchase = useCallback((purchase) => {
    setPurchases((p) => [{ id: Date.now(), date: new Date().toISOString(), ...purchase }, ...p])
    if (purchase.type === 'credits') setCredits((c) => c + purchase.credits)
    if (purchase.type === 'pro') {
      const base = proUntil && new Date(proUntil) > new Date() ? new Date(proUntil) : new Date()
      base.setMonth(base.getMonth() + purchase.months)
      setProUntil(base.toISOString())
    }
  }, [proUntil])

  const consumeCredit = useCallback(() => {
    if (isPro) return true
    if (credits > 0) { setCredits((c) => c - 1); return true }
    return false
  }, [credits, isPro])

  const unlockCv = useCallback(async (cvId) => {
    if (!remote?.enabled) return Boolean(import.meta.env.DEV && remote && !remote.unavailable && consumeCredit())
    try {
      const account = await api('/cv/unlock', { cvId })
      setRemote((state) => ({ ...state, ...account }))
      return true
    } catch (error) {
      toast(error.message, 'error')
      return false
    }
  }, [remote, consumeCredit, toast])

  const addReview = useCallback((r) => {
    setReviews((prev) => [{ id: 'r' + Date.now(), date: new Date().toISOString().slice(0, 10), ...r }, ...prev])
  }, [])

  const value = useMemo(() => ({
    user: remote?.enabled ? remote.user : import.meta.env.DEV && remote && !remote.unavailable ? user : null,
    authenticate, signOut: logout, refreshAccount,
    paymentMode: remote?.enabled ? remote.mode : null,
    paymentLoading: remote === null,
    demoEnabled: Boolean(import.meta.env.DEV && remote && !remote.enabled && !remote.unavailable),
    unlocked: remote?.enabled ? remote.unlocked : null,
    cvs, saveCv, deleteCv,
    credits: remote?.enabled ? remote.credits : credits,
    proUntil: remote?.enabled ? remote.proUntil : proUntil,
    isPro: remote?.enabled ? Date.parse(remote.proUntil) > Date.now() : isPro,
    unlockCv, recordPurchase,
    purchases: remote?.enabled ? remote.purchases : purchases,
    reviews, addReview,
    country, setCountry,
    toasts, toast,
  }), [user, authenticate, logout, refreshAccount, remote, cvs, saveCv, deleteCv, credits, proUntil, isPro, unlockCv, recordPurchase, purchases, reviews, addReview, country, toasts, toast])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp doit être utilisé dans AppProvider')
  return ctx
}
