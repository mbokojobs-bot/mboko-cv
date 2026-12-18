import { LocalLink as Link, useLocale } from '../lib/locale'
import { useApp } from '../context/AppContext'
import { COUNTRIES, getCountry, formatPrice, countryName, packDiscount } from '../data/countries'
import { Check } from 'lucide-react'

export default function Tarifs({ embedded = false }) {
  const { t, language } = useLocale()
  const { country, setCountry } = useApp()
  const c = getCountry(country)
  const Heading = embedded ? 'h2' : 'h1'
  return (
    <div id={embedded ? 'prix' : undefined} className="max-w-5xl mx-auto px-4 py-16">
      <Heading className="text-3xl md:text-4xl font-display font-semibold text-pine-950 mb-6 text-center">{embedded ? t("Vous payez une fois. C'est tout.", "You pay once. That's it.") : t("Des prix simples, payés une seule fois", "Simple pricing, one single payment")}</Heading>
      {!embedded && <p className="text-center text-slate-600 mb-10">{t("L'aperçu est toujours gratuit. Vous ne payez que pour télécharger votre CV.", "The preview is always free. You only pay to download your CV.")}</p>}

      <div className="flex flex-col items-center gap-2 mb-12">
        <label className="label" htmlFor="pricing-country">{t("Prix affichés pour", "Prices shown for")}</label>
        <select id="pricing-country" value={country} onChange={(e) => setCountry(e.target.value)} className="field max-w-xs text-center">
          {COUNTRIES.map((x) => <option key={x.code} value={x.code}>{countryName(x, language)}</option>)}
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-14">
        <div className="card p-8">
          <h3 className="text-2xl font-display font-semibold text-pine-950 mb-2">{t("Un CV", "One CV")}</h3>
          <div className="text-4xl font-bold text-pine-800 mb-6">{formatPrice(c.single, c, language)} <span className="text-base text-slate-400 font-normal">/ CV</span></div>
          <ul className="space-y-3 mb-8 text-sm text-slate-600">
            {[t("PDF haute définition, prêt à envoyer", "High-resolution PDF, ready to send"), t("Version simple (ATS) pour les logiciels de recrutement", "Simple version for recruitment software (ATS)"), t("3 modifications incluses", "3 edits included"), t("Pas d'abonnement", "No subscription")].map((f) => <li key={f} className="flex gap-2"><Check size={18} className="text-pine-600 shrink-0" />{f}</li>)}
          </ul>
          <Link to="/creer" className="btn-primary w-full">{t("Choisir", "Choose")} — {formatPrice(c.single, c, language)}</Link>
        </div>
        <div className="card p-8 border-pine-600 relative">
          <span className="absolute -top-3 left-8 rounded-full bg-gold-400 px-3 py-1 text-[10px] font-bold text-pine-950 uppercase">{t(`Économisez ${packDiscount(c)} %`, `Save ${packDiscount(c)}%`)}</span>
          <h3 className="text-2xl font-display font-semibold text-pine-950 mb-2">{t("Pack 5 CV", "5-CV pack")}</h3>
          <div className="text-4xl font-bold text-pine-800 mb-1">{formatPrice(c.pack, c, language)} <span className="text-base text-slate-400 font-normal line-through">{formatPrice(c.single * 5, c, language)}</span></div>
          <div className="text-sm text-slate-500 mb-6">{t('Soit', 'Equivalent to')} {formatPrice(c.pack / 5, c, language)} {t("par CV", "per CV")}</div>
          <ul className="space-y-3 mb-8 text-sm text-slate-600">
            {[t("5 CV différents", "5 different CVs"), t("4 modifications par CV", "4 edits per CV"), t("Crédits sans date limite", "Credits never expire"), t("Idéal pour plusieurs postes", "Ideal for several jobs")].map((f) => <li key={f} className="flex gap-2"><Check size={18} className="text-pine-600 shrink-0" />{f}</li>)}
          </ul>
          <Link to="/paiement?offre=B" className="btn-gold w-full">{t("Choisir", "Choose")} — {formatPrice(c.pack, c, language)}</Link>
        </div>
      </div>

      <p className="text-center text-sm text-slate-500 mb-12">{t("Paiement par Mobile Money, Wave ou carte bancaire (en USD). Aucun abonnement pour les particuliers.", "Pay by Mobile Money, Wave or bank card (USD). No subscription for individuals.")}<br /><Link to="/pro" className="text-pine-700 font-semibold underline">{t("Découvrir l'offre Pro", "Discover the Pro plan")} — {formatPrice(c.proM, c, language)} / {t("mois", "month")}</Link></p>

      {!embedded && <><h2 className="text-2xl font-display font-semibold text-pine-950 mb-6 text-center">{t("Ce qui est inclus", "What's included")}</h2>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-500"><tr><th className="p-4 text-left"></th><th className="p-4">{t("Gratuit", "Free")}</th><th className="p-4">{t("Un CV", "One CV")} / {t("Pack 5 CV", "5-CV pack")}</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {[
              [t("Créer et modifier votre CV", "Create and edit your CV"), true, true],
              [t("Aide à la rédaction", "Writing help"), true, true],
              [t("Aperçu avec filigrane", "Watermarked preview"), true, true],
              [t("PDF sans filigrane", "PDF without a watermark"), false, true],
              [t("Version ATS incluse", "ATS version included"), false, true],
              [t("Modifications après paiement", "Edits after payment"), false, true],
            ].map(([f, a, b]) => (
              <tr key={f}><td className="p-4 font-medium">{f}</td><td className="p-4 text-center">{a ? '✅' : '—'}</td><td className="p-4 text-center">{b ? '✅' : '—'}</td></tr>
            ))}
          </tbody>
        </table>
      </div></>}
    </div>
  )
}
