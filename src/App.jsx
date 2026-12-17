import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import { Navbar, Footer, Toasts } from './components/Layout'
import Home from './pages/Home'
import Modeles from './pages/Modeles'
import Tarifs from './pages/Tarifs'
import Pro from './pages/Pro'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import Connexion from './pages/Connexion'
import Compte from './pages/Compte'
import Creer from './pages/Creer'
import Paiement from './pages/Paiement'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import { DocumentLocale, localize } from './lib/locale'

const Page = ({ children, footer = true }) => (
  <><Navbar /><main id="contenu">{children}</main>{footer && <Footer />}</>
)

const pages = [
  ['/', <Home />],
  ['/modeles', <Page><Modeles /></Page>],
  ['/tarifs', <Page><Tarifs /></Page>],
  ['/pro', <Page><Pro /></Page>],
  ['/faq', <Page><Faq /></Page>],
  ['/contact', <Page><Contact /></Page>],
  ['/connexion', <Page><Connexion /></Page>],
  ['/inscription', <Page><Connexion register /></Page>],
  ['/compte', <Page><Compte /></Page>],
  ['/creer', <Page><Creer /></Page>],
  ['/paiement', <Page><Paiement /></Page>],
  ['/legal/:page', <Page><Legal /></Page>],
]

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <DocumentLocale />
        <Routes>
          {['fr', 'en'].flatMap((language) => pages.map(([path, element]) => {
            const url = localize(path, language)
            return <Route key={url} path={url} element={element} />
          }))}
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
        <Toasts />
      </BrowserRouter>
    </AppProvider>
  )
}
