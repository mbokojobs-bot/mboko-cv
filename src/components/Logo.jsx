import { LocalLink, useLocale } from '../lib/locale'

export default function Logo({ light = false }) {
  const { t } = useLocale()
  const wordmark = (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap font-display text-2xl font-bold leading-none ${light ? 'text-white' : 'text-pine-950'}`}>
      <img src="/favicon.svg" alt="" width={34} height={34} />
      <span>mboko CV</span>
    </span>
  )
  return light ? wordmark : <LocalLink to="/" aria-label={t('mboko CV — accueil', 'mboko CV — home')}>{wordmark}</LocalLink>
}

