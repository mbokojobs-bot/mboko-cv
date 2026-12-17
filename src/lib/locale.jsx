import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export function localize(path, language) {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const unprefixed = path.replace(/^\/en(?=\/|[?#]|$)/, '') || '/'
  const base = unprefixed.startsWith('/') ? unprefixed : '/' + unprefixed
  return language === 'en' ? (/^\/(?:[?#]|$)/.test(base) ? '/en' + base.slice(1) : '/en' + base) : base
}

export function useLocale() {
  const location = useLocation()
  const language = /^\/en(?:\/|$)/.test(location.pathname) ? 'en' : 'fr'
  return {
    language,
    t: (fr, en) => language === 'en' ? en : fr,
    href: (path) => localize(path, language),
  }
}

export function LocalLink({ to, ...props }) {
  const { href } = useLocale()
  return <Link to={typeof to === 'string' ? href(to) : to} {...props} />
}

export function DocumentLocale() {
  const { language, t } = useLocale()
  useEffect(() => {
    document.documentElement.lang = language
    document.title = t('mboko CV — Votre CV professionnel en 10 minutes', 'mboko CV — Build a professional CV in 10 minutes')
  }, [language])
  return null
}

