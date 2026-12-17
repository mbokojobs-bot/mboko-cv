import { LocalLink, useLocale } from '../lib/locale'
import { useState } from 'react'
import { FAQ_ITEMS, FAQ_ITEMS_EN } from '../data/content'
import { ChevronDown } from 'lucide-react'

export default function Faq() {
  const { t } = useLocale()
  const [open, setOpen] = useState(0)
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-display font-semibold text-pine-950 mb-10 text-center">{t("Questions fréquentes", "Frequently asked questions")}</h1>
      <div className="space-y-3">
        {(t(FAQ_ITEMS, FAQ_ITEMS_EN)).map((item, i) => (
          <div key={i} className="card overflow-hidden">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-pine-950 hover:bg-slate-50">
              {item.q}
              <ChevronDown size={20} className={`shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{item.a}</p>}
          </div>
        ))}
      </div>
      <p className="text-center mt-10 text-sm text-slate-500">{t("Vous ne trouvez pas votre réponse ? ", "Still have a question? ")}<LocalLink to="/contact" className="text-pine-700 font-semibold underline">{t("Contactez-nous", "Contact us")}</LocalLink></p>
    </div>
  )
}
