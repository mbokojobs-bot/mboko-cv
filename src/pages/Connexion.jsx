import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { LocalLink as Link, useLocale } from '../lib/locale'
import { useApp } from '../context/AppContext'

export default function Connexion({ register = false }) {
  const { t, href } = useLocale()
  const { authenticate, demoEnabled, paymentLoading } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const requested = params.get('suite') || params.get('next')
  const next = requested && /^\/(?!\/)[^\\\s]*$/.test(requested) ? requested : '/compte'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    const res = await authenticate(register, form.name, form.email, form.password)
    setBusy(false)
    if (!res.ok) { setError(res.error); return }
    navigate(href(next))
  }
  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="text-3xl font-display font-semibold text-pine-950 mb-2 text-center">{register ? t("Créez votre compte", "Create your account") : t("Connexion", "Log in")}</h1>
      <p className="text-center text-slate-600 mb-8 text-sm">{register ? t("Gratuit. Il sert à sauvegarder vos CV et à les télécharger.", "Create a free account to save and download your CVs.") : t("Retrouvez vos crédits et votre historique d’achat.", "Find your credits and purchase history.")}</p>
      <form onSubmit={submit} className="card p-8 space-y-5">
        {register && <div><label className="label" htmlFor="account-name">{t("Nom complet", "Full name")}</label><input id="account-name" className="field" autoComplete="name" value={form.name} onChange={set('name')} required /></div>}
        <div><label className="label" htmlFor="account-email">{t("Adresse email", "Email address")}</label><input id="account-email" className="field" autoComplete="email" type="email" value={form.email} onChange={set('email')} required /></div>
        <div><label className="label" htmlFor="account-password">{t("Mot de passe", "Password")}</label><input id="account-password" className="field" autoComplete={register ? 'new-password' : 'current-password'} type="password" minLength={register ? (demoEnabled ? 6 : 8) : undefined} value={form.password} onChange={set('password')} required /></div>
        {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        <button className="btn-primary w-full" disabled={busy || paymentLoading}>{register ? t("Créer mon compte", "Create my account") : t("Se connecter", "Log in")}</button>
        {register && <p className="text-center text-xs text-slate-500">{t('En créant un compte, vous acceptez les ', 'By creating an account, you agree to the ')}<Link to="/legal/cgu" className="underline">{t("conditions d'utilisation", "terms of use")}</Link>{t(' et la ', ' and the ')}<Link to="/legal/confidentialite" className="underline">{t("politique de confidentialité", "privacy policy")}</Link>.</p>}
        <p className="text-center text-sm text-slate-500">
          {register ? t("Déjà un compte ? ", "Already have an account? ") : t("Pas encore de compte ? ", "Don't have an account yet? ")}
          <Link to={(register ? '/connexion' : '/inscription') + '?suite=' + encodeURIComponent(next)} className="text-pine-700 font-semibold underline">{register ? t("Se connecter", "Log in") : t("S'inscrire", "Sign up")}</Link>
        </p>
        {demoEnabled && <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">{t("Compte de démonstration sur cet appareil.", "Demo account on this device.")}</p>}
      </form>
    </div>
  )
}
