import { LocalLink, useLocale } from '../lib/locale'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { getTemplate, getTheme } from '../data/templates'
import { COUNTRIES, formatPrice } from '../data/countries'
import { Plus, Trash2, Download, FileText, LogOut, Crown } from 'lucide-react'

export default function Compte() {
  const { t, language, href } = useLocale()
  const { user, signOut, cvs, deleteCv, credits, isPro, proUntil, purchases, unlocked, demoEnabled, paymentLoading } = useApp()
  const navigate = useNavigate()
  if (paymentLoading) return <p className="py-20 text-center" role="status">{t("Chargement du compte…", "Loading account…")}</p>

  if (!user) return (
    <div className="max-w-md mx-auto px-4 py-24 text-center">
      <h1 className="text-3xl font-display font-semibold text-pine-950 mb-4">{t("Mon compte", "My account")}</h1>
      <p className="text-slate-600 mb-8">{t("Connectez-vous pour retrouver vos CV, vos crédits et vos achats.", "Log in to access your CVs, credits and purchases.")}</p>
      <LocalLink to={'/connexion?suite=' + encodeURIComponent(href('/compte'))} className="btn-primary">{t("Se connecter", "Log in")}</LocalLink>
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-display font-semibold text-pine-950">{t("Bonjour, ", "Hello, ")}{user.name} 👋</h1>
          <p className="text-slate-500 text-sm">{user.email}</p>
        </div>
        <div className="flex gap-3">
          <LocalLink to="/creer" className="btn-primary"><Plus size={18} />{t("Nouveau CV", "New CV")}</LocalLink>
          <button onClick={async () => { if (await signOut()) navigate(href('/')) }} className="btn-ghost"><LogOut size={18} />{t("Déconnexion", "Log out")}</button>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-12">
        <div className="card p-6"><div className="text-3xl font-bold text-pine-800">{credits}</div><div className="text-sm text-slate-500">{t("Crédits CV disponibles", "Available CV credits")}</div><LocalLink to="/paiement?offre=B" className="text-xs font-bold text-pine-700 underline">{t("Recharger", "Buy credits")}</LocalLink></div>
        <div className="card p-6"><div className="text-3xl font-bold text-pine-800">{cvs.length}</div><div className="text-sm text-slate-500">{t("CV enregistrés", "Saved CVs")}</div></div>
        <div className="card p-6">
          <div className="text-3xl font-bold text-pine-800 flex items-center gap-2">{isPro ? <><Crown className="text-gold-500" />Pro</> : '—'}</div>
          <div className="text-sm text-slate-500">{isPro ? t('Actif jusqu’au', 'Active until') + ' ' + new Date(proUntil).toLocaleDateString(language) : t('Pas d’abonnement Pro', 'No Pro plan')}</div>
          {!isPro && <LocalLink to="/pro" className="text-xs font-bold text-pine-700 underline">{t("Découvrir Pro", "Explore Pro")}</LocalLink>}
        </div>
      </div>

      <h2 className="text-xl font-display font-semibold text-pine-950 mb-4 flex items-center gap-2"><FileText size={20} />{t("Mes CV", "My CVs")}</h2>
      {cvs.length === 0 ? (
        <div className="card p-10 text-center text-slate-500 mb-12">{t("Aucun CV enregistré pour l'instant. ", "You have no saved CVs yet. ")}<LocalLink to="/creer" className="text-pine-700 font-semibold underline">{t("Créez votre premier CV", "Create your first CV")}</LocalLink></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {cvs.map((cv) => (
            <div key={cv.id} className="card p-5">
              <div className="flex items-center gap-2 mb-1"><span className="w-3 h-3 rounded-full" style={{ background: getTheme(cv.themeId).accent }} /><span className="font-bold text-pine-950 truncate">{cv.title || cv.info.firstName + ' ' + cv.info.lastName || t('Sans titre', 'Untitled')}</span></div>
              <div className="text-xs text-slate-500 mb-3">{t(getTemplate(cv.templateId).name, getTemplate(cv.templateId).nameEn)} · {t('modifié le', 'edited on')} {new Date(cv.updatedAt || cv.createdAt).toLocaleDateString(language)}</div>
              {(unlocked?.includes(cv.id) || (demoEnabled && cv.paid)) && <span className="chip mb-3">{t("Débloqué", "Unlocked")}</span>}
              <div className="flex gap-2">
                <LocalLink to={`/creer?id=${cv.id}`} className="btn-ghost flex-1 text-xs py-2">{t("Ouvrir", "Open")}</LocalLink>
                <button onClick={() => deleteCv(cv.id)} className="btn-ghost text-xs py-2 px-3 text-red-500"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="text-xl font-display font-semibold text-pine-950 mb-4 flex items-center gap-2"><Download size={20} />{t("Historique des achats", "Purchase history")}</h2>
      {purchases.length === 0 ? <p className="text-slate-500 text-sm">{t("Aucun achat pour l'instant.", "No purchases yet.")}</p> : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-left"><tr><th className="p-4">Date</th><th className="p-4">{t("Offre", "Plan")}</th><th className="p-4">{t("Moyen", "Method")}</th><th className="p-4 text-right">{t("Montant", "Amount")}</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {purchases.map((p) => (
                <tr key={p.id}><td className="p-4">{new Date(p.date).toLocaleDateString(language)}</td><td className="p-4 font-semibold">{p.offer}</td><td className="p-4 text-slate-500">{p.method}</td><td className="p-4 text-right font-bold">{formatPrice(p.amount, COUNTRIES.find((country) => country.currency === p.currency) || { symbol: p.currency }, language)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
