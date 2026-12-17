import { LocalLink, useLocale } from '../lib/locale'
import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { COUNTRIES, getCountry, formatPrice, countryName } from '../data/countries'
import { Check } from 'lucide-react'

export default function Pro() {
  const { t, language } = useLocale()
  const { country, setCountry } = useApp()
  const c = getCountry(country)
  const [yearly, setYearly] = useState(false)
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <span className="chip mb-4">{t("Offre Pro", "Pro plan")}</span>
        <h1 className="text-4xl md:text-5xl font-display font-semibold text-pine-950 mb-4">{t("Vous créez des CV pour vos clients ? Passez Pro.", "Create CVs for your clients with Pro.")}</h1>
        <p className="text-slate-600">{t("Pour les cybercafés, secrétariats, rédacteurs de CV et cabinets de recrutement.", "For internet cafés, office services, CV writers and recruitment agencies.")}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6 mb-12">
        {[['20 CV par mois', 'Un CV par client, chacun avec sa photo et son modèle.'], ['Modifications illimitées', 'Corrigez autant de fois que vos clients le demandent.'], ['Pas de prélèvement automatique', 'Nous vous prévenons avant la fin. Vous renouvelez quand vous voulez.'], ["Moins cher à l'année", "L'offre annuelle coûte 11 mois au lieu de 12."]].map(([title, description], index) => (
          
          <div key={title} className="card p-6"><h3 className="font-bold text-pine-900 mb-1">{t(title, ['20 CVs a month', 'Unlimited edits', 'Manual renewal', 'Save with annual billing'][index])}</h3><p className="text-sm text-slate-600">{t(description, ['One CV per client, each with its own photo and template.', 'Edit your clients’ CVs whenever they need changes.', 'We remind you before your plan expires. Renew whenever you like.', 'A year costs the same as 11 months.'][index])}</p></div>
        ))}
      </div>
      <div className="flex justify-center gap-3 items-center mb-8">
        <button onClick={() => setYearly(false)} className={`px-4 py-2 rounded-full text-sm font-semibold ${!yearly ? 'bg-pine-800 text-white' : 'bg-slate-100 text-slate-600'}`}>{t("Mensuel", "Monthly")}</button>
        <button onClick={() => setYearly(true)} className={`px-4 py-2 rounded-full text-sm font-semibold ${yearly ? 'bg-pine-800 text-white' : 'bg-slate-100 text-slate-600'}`}>{t("Annuel — 1 mois offert", "Yearly — save one month")}</button>
      </div>
      <div className="card p-8 max-w-md mx-auto text-center">
        <div className="text-5xl font-bold text-pine-800 mb-2">{formatPrice(yearly ? c.proY : c.proM, c, language)}<span className="text-lg font-normal text-slate-400"> / {yearly ? t('an', 'year') : t('mois', 'month')}</span></div>
        <ul className="space-y-3 my-8 text-sm text-slate-600 text-left">
          {['20 CV par mois', 'Modifications illimitées', 'Pour cybercafés et rédacteurs de CV', 'Renouvellement manuel, sans prélèvement'].map((f, index) => <li key={f} className="flex gap-2"><Check size={18} className="text-pine-600 shrink-0" />{t(f, ['20 CVs a month', 'Unlimited edits', 'For internet cafés and CV writers', 'Manual renewal'][index])}</li>)}
        </ul>
        <LocalLink to={`/paiement?offre=${yearly ? 'PRO_Y' : 'PRO_M'}`} className="btn-primary w-full">{yearly ? t('Choisir Pro Annuel', 'Choose yearly Pro') : t('Choisir Pro Mensuel', 'Choose monthly Pro')}</LocalLink>
        <div className="mt-6"><select value={country} onChange={(e) => setCountry(e.target.value)} className="field text-center text-xs">{COUNTRIES.map((x) => <option key={x.code} value={x.code}>{countryName(x, language)}</option>)}</select></div>
      </div>
    </div>
  )
}
