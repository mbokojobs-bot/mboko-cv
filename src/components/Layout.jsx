import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LocalLink, localize, useLocale } from '../lib/locale'
import { useApp } from '../context/AppContext'
import Logo from './Logo'

export function Navbar() {
  const { language, t, href } = useLocale()
  const { pathname, search, hash } = useLocation()
  const { user, credits, isPro } = useApp()
  const [open, setOpen] = React.useState(false)
  const links = [
    { to: '/modeles', label: t('Modèles', 'Templates') },
    { to: '/tarifs', label: t('Prix', 'Pricing') },
    { to: '/faq', label: 'FAQ' },
  ]
  const languageSwitch = (
    <div role="group" aria-label={t('Langue', 'Language')} className="inline-flex items-center gap-0.5 rounded-full border border-slate-200 p-0.5 text-xs font-bold">
      {['fr', 'en'].map((code) => (
        <Link key={code} to={localize(pathname + search + hash, code)} lang={code}
          aria-current={language === code ? 'page' : undefined} onClick={() => setOpen(false)}
          className={language === code ? 'rounded-full bg-pine-800 px-2 py-1 text-white' : 'rounded-full px-2 py-1 text-slate-600'}>
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  )
  return (
    <nav aria-label={t("Navigation principale", "Main navigation")} className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-pine-900">{t("Aller au contenu", "Skip to content")}</a>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Logo />
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href={href("/#comment")} className="hover:text-pine-700">{t("Comment ça marche", "How it works")}</a>
            {links.map((l) => <LocalLink key={l.to} to={l.to} className="hover:text-pine-700">{l.label}</LocalLink>)}
            {languageSwitch}
            {user ? (
              <LocalLink to="/compte" className="font-semibold text-pine-800">{user.name} {isPro ? <span className="chip ml-1">Pro</span> : credits > 0 && <span className="chip ml-1">{credits} {t('crédit', 'credit')}{credits > 1 ? 's' : ''}</span>}</LocalLink>
            ) : (
              <LocalLink to="/connexion" className="text-slate-900">{t("Se connecter", "Log in")}</LocalLink>
            )}
            <LocalLink to="/creer" className="btn-primary py-2 px-4">{t("Créer mon CV", "Create my CV")}</LocalLink>
          </div>
          <div className="flex items-center gap-3 md:hidden">{languageSwitch}<button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden p-2 text-2xl text-slate-600">{open ? '×' : '☰'}</button></div>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-4 shadow-lg">
          <a href={href("/#comment")} onClick={() => setOpen(false)} className="block text-lg font-medium text-slate-900">{t("Comment ça marche", "How it works")}</a>
          {links.map((l) => <LocalLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="block text-lg font-medium text-slate-900">{l.label}</LocalLink>)}
          {user ? <LocalLink to="/compte" onClick={() => setOpen(false)} className="block text-lg font-medium text-slate-900">{t("Mon compte", "My account")}</LocalLink> : <LocalLink to="/connexion" onClick={() => setOpen(false)} className="block text-lg font-medium text-slate-900">{t("Se connecter", "Log in")}</LocalLink>}
          <LocalLink to="/creer" onClick={() => setOpen(false)} className="btn-primary w-full py-3">{t("Créer mon CV", "Create my CV")}</LocalLink>
        </div>
      )}
    </nav>
  )
}

export function Footer({ flush = false }) {
  const { t } = useLocale()
  return (
    <footer className={`bg-pine-950 text-white pt-16 pb-10 ${flush ? '' : 'mt-16'}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-10">
          <div className="sm:col-span-2 md:col-span-1">
            <Logo light />
            <p className="text-pine-200/70 max-w-sm mt-5 mb-6 text-sm">{t("Votre CV pro, en 10 minutes.", "Your pro CV in 10 minutes.")}</p>
          </div>
          <div>
            <h4 className="font-bold mb-5 uppercase tracking-widest text-xs text-pine-300/60">{t("Produit", "Product")}</h4>
            <ul className="space-y-3 text-pine-200/80 text-sm">
              <li><LocalLink to="/modeles" className="hover:text-white">{t("Modèles", "Templates")}</LocalLink></li>
              <li><LocalLink to="/tarifs" className="hover:text-white">{t("Tarifs", "Pricing")}</LocalLink></li>
              <li><LocalLink to="/pro" className="hover:text-white">{t("Offre Pro", "Pro plan")}</LocalLink></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-5 uppercase tracking-widest text-xs text-pine-300/60">{t("Aide", "Help")}</h4>
            <ul className="space-y-3 text-pine-200/80 text-sm">
              <li><LocalLink to="/faq" className="hover:text-white">FAQ</LocalLink></li>
              <li><LocalLink to="/contact" className="hover:text-white">{t("Contact", "Contact us")}</LocalLink></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-5 uppercase tracking-widest text-xs text-pine-300/60">{t("Légal", "Legal")}</h4>
            <ul className="space-y-3 text-pine-200/80 text-sm">
              <li><LocalLink to="/legal/mentions" className="hover:text-white">{t("Mentions légales", "Legal notice")}</LocalLink></li>
              <li><LocalLink to="/legal/cgu" className="hover:text-white">{t("Conditions d’utilisation", "Terms of use")}</LocalLink></li>
              <li><LocalLink to="/legal/cgv" className="hover:text-white">{t("Conditions de vente", "Terms of sale")}</LocalLink></li>
              <li><LocalLink to="/legal/confidentialite" className="hover:text-white">{t("Confidentialité", "Privacy")}</LocalLink></li>
              <li><LocalLink to="/legal/cookies" className="hover:text-white">Cookies</LocalLink></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-white/5 text-center text-pine-300/50 text-sm">© 2026 mboko CV</div>
      </div>
    </footer>
  )
}

export function Toasts() {
  const { toasts } = useApp()
  return (
    <div className="fixed bottom-5 right-5 z-[100] space-y-2">
      {toasts.map((t) => (
        <div key={t.id} className={`px-5 py-3 rounded-xl shadow-lift text-sm font-semibold text-white ${t.type === 'error' ? 'bg-red-600' : 'bg-pine-800'}`}>{t.msg}</div>
      ))}
    </div>
  )
}
