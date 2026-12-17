import { useLocale } from '../lib/locale'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function Contact() {
  const { t } = useLocale()
  const { toast, user } = useApp()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', subject: 'Question sur un paiement', message: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (!form.message.trim()) { toast(t('Écrivez votre message', 'Enter your message'), 'error'); return }
    // Stockage local des demandes de contact (à remplacer par un envoi email serveur)
    const prev = JSON.parse(localStorage.getItem('moncv.messages') || '[]')
    localStorage.setItem('moncv.messages', JSON.stringify([...prev, { ...form, date: new Date().toISOString() }]))
    setSent(true)
  }
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-display font-semibold text-pine-950 mb-4 text-center">{t("Contactez-nous", "Contact us")}</h1>
      <p className="text-center text-slate-600 mb-4">{t("Une question, un problème de paiement, une idée ? Nous répondons par email, en général sous 24 heures.", "Have a question, a payment issue or an idea? We usually reply by email within 24 hours.")}</p>
      <p className="text-center mb-10"><a href="mailto:support@moncv.app" className="text-pine-700 font-semibold underline">support@moncv.app</a></p>
      {sent ? (
        <div className="card p-10 text-center"><div className="text-4xl mb-4">✅</div><h2 className="text-2xl font-display font-semibold mb-2">{t("Message enregistré", "Message saved")}</h2><p className="text-slate-600">{t("Le message est conservé sur cet appareil. Pour l’envoyer, écrivez à support@moncv.app.", "Your message is saved on this device. To send it, email support@moncv.app.")}</p></div>
      ) : (
        <form onSubmit={submit} className="card p-8 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">{t("Votre nom", "Your name")}</label><input className="field" value={form.name} onChange={set('name')} required /></div>
            <div><label className="label">{t("Votre email", "Your email")}</label><input className="field" type="email" value={form.email} onChange={set('email')} required /></div>
          </div>
          <div><label className="label">{t("Sujet", "Subject")}</label><select className="field" value={form.subject} onChange={set('subject')}>{['Question sur un paiement', 'Problème technique', 'Offre Pro', 'Autre'].map((s, index) => <option key={s} value={s}>{t(s, ['Payment question', 'Technical issue', 'Pro plan', 'Other'][index])}</option>)}</select></div>
          <div><label className="label">{t("Votre message", "Your message")}</label><textarea className="field" rows={6} value={form.message} onChange={set('message')} required /></div>
          <button className="btn-primary w-full">{t("Enregistrer le message", "Save message")}</button>
        </form>
      )}
    </div>
  )
}
