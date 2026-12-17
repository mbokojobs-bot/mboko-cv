import { LocalLink, useLocale } from '../lib/locale'

export default function NotFound() {
  const { t } = useLocale()
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <div className="text-7xl mb-6">📄</div>
      <h1 className="text-3xl font-display font-semibold text-pine-950 mb-3">{t("Page introuvable", "Page not found")}</h1>
      <p className="text-slate-600 mb-8">{t("Cette page n'existe pas. Retournez à l'accueil ou créez votre CV.", "This page could not be found. Go to the homepage or create your CV.")}</p>
      <LocalLink to="/" className="btn-primary">{t("Retour à l'accueil", "Back to homepage")}</LocalLink>
    </div>
  )
}
