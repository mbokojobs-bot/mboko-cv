import { useEffect, useRef, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router-dom'
import { LocalLink as Link, useLocale } from '../lib/locale'
import { useApp } from '../context/AppContext'
import { COUNTRIES, getCountry, formatPrice, countryName, OFFERS, packDiscount } from '../data/countries'
import { ShieldCheck, Check, ArrowLeft } from 'lucide-react'
import { api } from '../lib/api'

export default function Paiement() {
  const { t, href } = useLocale()
  const { country, demoEnabled, paymentLoading, paymentMode, user } = useApp()
  const [params, setParams] = useSearchParams()
  const offerId = params.get('offre')
  const offer = Object.values(OFFERS).find(({ id }) => id === offerId) || OFFERS.A
  const c = getCountry(country)
  const orderId = params.get('commande')
  if (paymentLoading) return <p className="py-20 text-center" role="status">{t("Chargement du paiement…", "Loading checkout…")}</p>
  if ((paymentMode || demoEnabled) && !user) {
    return <Navigate replace to={href('/inscription?suite=' + encodeURIComponent(href('/paiement?' + params)))} />
  }
  if (paymentMode && orderId) return <Order key={orderId} id={orderId} />
  return <Checkout key={`${offer.id}-${c.code}`} offer={offer} c={c}
    onOrder={(id) => setParams({ offre: offer.id, commande: id }, { replace: true })} />
}

function Order({ id }) {
  const { t, language } = useLocale()
  const { refreshAccount, paymentMode } = useApp()
  const [payment, setPayment] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    let timer
    async function check() {
      try {
        const order = await api('/payments/' + encodeURIComponent(id))
        if (!active) return
        setPayment(order)
        setError('')
        if (order.status === 'paid') void refreshAccount().catch(() => {})
        if (['pending', 'creating'].includes(order.status)) timer = setTimeout(check, 5000)
      } catch (err) {
        if (active) setError(err.message)
      }
    }
    void check()
    return () => { active = false; clearTimeout(timer) }
  }, [id, refreshAccount])
  const status = payment?.status
  const paid = status === 'paid'
  const ended = ['closed', 'unavailable'].includes(status)
  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      {paymentMode === 'sandbox' && <p className="chip mb-4">SasPay Sandbox</p>}
      <h1 className="text-3xl font-display font-semibold text-pine-950 mb-4">
        {paid ? t("Paiement confirmé", "Payment confirmed") : ended || error ? t("Commande indisponible", "Order unavailable") : t("Vérification du paiement", "Checking payment")}
      </h1>
      <p className="text-slate-600 mb-8" role="status">{error || (paid
        ? t("Votre achat est disponible dans votre compte.", "Your purchase is available in your account.")
        : ended ? t("Vous pouvez démarrer une nouvelle commande.", "You can start a new order.")
        : t("En attente de la confirmation de SasPay.", "Waiting for confirmation from SasPay."))}</p>
      <div className="flex flex-wrap gap-3 justify-center">
        {paid && <Link to="/creer" className="btn-primary">{t("Créer mon CV", "Create my CV")}</Link>}
        {payment?.checkoutUrl && !paid && <a href={payment.checkoutUrl} className="btn-primary">{t("Reprendre le paiement", "Resume payment")} — {formatPrice(payment.amount, getCountry(payment.country), language)}</a>}
        {(ended || error) && <Link to={`/paiement?offre=${payment?.offer || 'A'}`} className="btn-primary">{t("Nouvelle commande", "New order")}</Link>}
        <Link to="/compte" className="btn-ghost">{t("Mon compte", "My account")}</Link>
      </div>
    </div>
  )
}

function Checkout({ offer, c, onOrder }) {
  const { t, language } = useLocale()
  const { setCountry, recordPurchase, paymentMode, demoEnabled } = useApp()
  const price = offer.priceFor(c)
  const badge = offer.id === 'B' ? t(`Économisez ${packDiscount(c)} %`, `Save ${packDiscount(c)}%`) : t(offer.badge, offer.badgeEn)
  const [method, setMethod] = useState(c.methods[0])
  const [phase, setPhase] = useState('form')
  const timer = useRef(null)
  const requestId = useRef(null)
  const busyRef = useRef(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => () => clearTimeout(timer.current), [])

  const pay = async (e) => {
    e.preventDefault()
    if (busyRef.current || timer.current !== null) return
    if (paymentMode) {
      busyRef.current = true
      setBusy(true)
      setError('')
      try {
        requestId.current ??= crypto.randomUUID()
        const payment = await api('/payments/create-payment-intent', { requestId: requestId.current, offer: offer.id, country: c.code, locale: language })
        if (payment.checkoutUrl && payment.amount === price && payment.currency === c.currency) window.location.assign(payment.checkoutUrl)
        else onOrder(payment.id)
      } catch (err) {
        setError(err.message)
      } finally {
        busyRef.current = false
        setBusy(false)
      }
      return
    }
    if (!demoEnabled) return
    setPhase('processing')
    // Simulation de transaction (mode démo : aucun débit réel)
    timer.current = setTimeout(() => {
      recordPurchase({ offer: offer.label, type: offer.type, credits: offer.credits, months: offer.months, amount: price, currency: c.currency, method })
      setPhase('success')
    }, 2500)
  }

  if (phase === 'success') return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center">
      <div className="w-20 h-20 bg-pine-100 rounded-full flex items-center justify-center mx-auto mb-6"><Check size={40} className="text-pine-700" /></div>
      <h1 className="text-3xl font-display font-semibold text-pine-950 mb-3">{t("Simulation terminée", "Simulation complete")}</h1>
      <p className="text-slate-600 mb-8">{t(offer.label, offer.labelEn)} — {formatPrice(price, c, language)} via {method}.<br />{offer.type === 'credits' ? t(`${offer.credits} crédit(s) ajouté(s) à votre compte.`, `${offer.credits} credit(s) added to your account.`) : t("Votre abonnement Pro est actif.", "Your Pro subscription is active.")}</p>
      <div className="flex gap-3 justify-center"><Link to="/creer" className="btn-primary">{t("Créer mon CV", "Create my CV")}</Link><Link to="/compte" className="btn-ghost">{t("Mon compte", "My account")}</Link></div>
      <p className="text-xs text-slate-400 mt-8">{t("Reçu enregistré dans votre compte. Mode démo : aucun montant n'a été débité.", "Receipt saved in your account. Demo mode: no charge was made.")}</p>
    </div>
  )

  if (phase === 'processing') return (
    <div className="max-w-lg mx-auto px-4 py-32 text-center">
      <div className="w-16 h-16 border-4 border-pine-200 border-t-pine-700 rounded-full animate-spin mx-auto mb-8" />
      <h1 className="text-2xl font-display font-semibold text-pine-950 mb-2">{t("Simulation en cours…", "Running simulation…")}</h1>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <Link to="/tarifs" className="inline-flex items-center gap-1 text-sm text-slate-500 mb-6 hover:text-pine-700"><ArrowLeft size={16} />{t("Retour aux tarifs", "Back to pricing")}</Link>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-8">
          <span className="chip mb-3">{t(offer.label, offer.labelEn)}</span>
          <div className="text-5xl font-bold text-pine-800 my-4">{formatPrice(price, c, language)}</div>
          <p className="text-slate-600 text-sm mb-6">{t(offer.desc, offer.descEn)}</p>
          {badge && <p className="text-xs font-bold text-gold-600 uppercase mb-4">{badge}</p>}
          <div className="space-y-2 text-sm text-slate-500 border-t border-slate-100 pt-4">
            <p>{t("✅ Paiement unique, sans prélèvement automatique", "✅ One-time payment, no automatic charges")}</p>
            <p>{t("✅ Version ATS incluse avec chaque CV", "✅ ATS version included with each CV")}</p>
            <p>{t("✅ Assistance : support@moncv.app", "✅ Support: support@moncv.app")}</p>
          </div>
        </div>
        <form onSubmit={pay} className="card p-8 space-y-5">
          <div><label className="label" htmlFor="billing-country">{t("Pays de facturation", "Billing country")}</label>
            <select id="billing-country" className="field" value={c.code} disabled={busy} onChange={(e) => setCountry(e.target.value)}>{COUNTRIES.map((x) => <option key={x.code} value={x.code}>{countryName(x, language)}</option>)}</select>
          </div>
          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
          {paymentMode ? <>
            {paymentMode === 'sandbox' && <p className="chip">{t("SasPay Sandbox · Aucun débit", "SasPay Sandbox · No charge")}</p>}
            <p className="text-sm text-slate-600">{t("Choisissez votre moyen de paiement sur la page sécurisée de SasPay.", "Choose your payment method on the secure SasPay checkout.")}</p>
            <button className="btn-primary w-full py-4" disabled={busy}>{busy ? t("Ouverture du paiement…", "Opening checkout…") : t('Payer', 'Pay') + ' ' + formatPrice(price, c, language)}</button>
          </> : demoEnabled ? <>
            <fieldset>
              <legend className="label">{t("Moyen de paiement simulé", "Simulated payment method")}</legend>
              <div className="space-y-2">{c.methods.map((m) => (
                <label key={m} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-sm font-semibold ${method === m ? 'border-pine-700 bg-pine-50 text-pine-900' : 'border-slate-200'}`}>
                  <input type="radio" name="method" className="accent-pine-700" checked={method === m} onChange={() => setMethod(m)} />{m}
                </label>
              ))}</div>
            </fieldset>
            <button className="btn-primary w-full py-4">{t("Simuler un paiement de", "Simulate a payment of")} {formatPrice(price, c, language)}</button>
            <p className="flex items-center justify-center gap-2 text-xs text-slate-500"><ShieldCheck size={14} />{t("Mode développement · Aucun débit", "Development mode · No charge")}</p>
          </> : <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{t("Le paiement en ligne est momentanément indisponible.", "Online payments are temporarily unavailable.")}</p>}
        </form>
      </div>
    </div>
  )
}
