import { useParams, Navigate } from 'react-router-dom'
import { useLocale } from '../lib/locale'
import { PAGES, PAGES_EN } from '../data/content'

export default function Legal() {
  const { t, href } = useLocale()
  const { page } = useParams()
  const content = t(PAGES, PAGES_EN)[page]
  if (!content) return <Navigate to={href('/')} replace />
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-display font-semibold text-pine-950 mb-10">{content.title}</h1>
      <div className="space-y-8">
        {content.body.map(([title, text]) => (
          <div key={title}><h2 className="text-xl font-bold text-pine-900 mb-2">{title}</h2><p className="text-slate-600 text-sm leading-relaxed">{text}</p></div>
        ))}
      </div>
    </div>
  )
}
