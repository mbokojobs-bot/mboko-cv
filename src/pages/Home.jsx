import React from 'react'
import { LocalLink as Link, useLocale } from '../lib/locale'
import { useApp } from '../context/AppContext'
import { Navbar, Footer } from '../components/Layout'
import { getTemplate } from '../data/templates'
import Tarifs from './Tarifs'
import CvPreview from '../components/CvPreview'
import { exampleCv } from '../data/exampleCv'
import { Check, BadgeCheck, Star, ArrowRight, Smartphone, Palette, Download } from 'lucide-react'

export default function Home() {
  const { t, language } = useLocale()
  const { reviews } = useApp()
  const [reviewOpen, setReviewOpen] = React.useState(false)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="contenu">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-[72px] grid items-center gap-14 md:grid-cols-[1.1fr_1fr]">
              <div>
                <h1 className="text-[32px] md:text-[52px] font-display font-semibold text-pine-950 leading-[1.1]">
                  {t('Créez un CV professionnel en 10 minutes, depuis votre téléphone.', 'Build a professional CV in 10 minutes, right from your phone.')}
                </h1>
                <p className="mt-5 mb-7 max-w-[520px] text-[17px] text-slate-600 md:text-[19px]">
                  {t('Aucune compétence requise. Aperçu gratuit, un seul paiement, pas d’abonnement.', 'No skills needed. Free preview, one single payment, no subscription.')}
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <Link to="/creer" className="btn-primary">{t("Créer mon CV", "Create my CV")} <ArrowRight size={18} /></Link>
                  <Link to="/modeles" className="btn-ghost"><Palette size={18} /> {t("Voir les modèles", "See templates")}</Link>
                </div>
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-1.5"><Check size={16} className="text-pine-600" /> {t("Aperçu gratuit", "Free preview")}</li>
                  <li className="flex items-center gap-1.5"><Check size={16} className="text-pine-600" /> {t("Un seul paiement", "One single payment")}</li>
                  <li className="flex items-center gap-1.5"><Check size={16} className="text-pine-600" />{t('En français et en anglais', 'In English and French')}</li>
                </ul>
              </div>
              <div className="relative mx-2 md:mx-0">
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-pine-100 md:aspect-[4/5]">
                  <div aria-hidden="true" className="absolute -right-16 -bottom-16 h-72 w-72 rounded-full bg-pine-200/60" />
                  <div aria-hidden="true" className="absolute top-10 -left-10 h-40 w-40 rounded-full bg-gold-400/20" />
                  <picture>
                    <source media="(max-width: 640px)" srcSet="/img/accueil-aicha-480.webp" />
                    <img src="/img/accueil-aicha.webp" width="615" height="1044" alt={t("Jeune femme souriante, ravie d’avoir obtenu son CV", "Smiling young woman, delighted with her new CV")} fetchPriority="high" className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2" />
                  </picture>
                </div>
                <div className="absolute top-8 -right-1 flex items-center gap-1.5 rounded-xl bg-pine-700 px-3.5 py-2.5 text-sm text-white shadow-card"><BadgeCheck size={16} /> {t("CV prêt", "CV ready")}</div>
                <div className="absolute bottom-5 -left-2 p-3 bg-white rounded-xl shadow-card flex items-center gap-3">
                    <div className="w-10 h-10 bg-pine-100 rounded-full flex items-center justify-center text-pine-800 font-bold">AK</div>
                    <div>
                      <div className="font-bold text-pine-900">Aïcha K.</div>
                      <div className="text-xs text-slate-500 font-medium">{t("Comptable junior", "Junior accountant")}</div>
                    </div>
                </div>
              </div>
        </section>

        {/* Steps Section */}
        <section id="comment" className="py-14 md:py-20 scroll-mt-16 bg-pine-50">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-4xl font-display font-semibold text-pine-950">{t("Trois étapes, et c'est prêt.", "Three steps, and you're done.")}</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { i: Smartphone, t: t("Répondez aux questions", "Answer the questions"), d: t("Des questions simples, une à la fois. Nous vous donnons des exemples pour chaque champ.", "Simple questions, one at a time. We give you examples for every field.") },
                { i: Palette, t: t("Choisissez un modèle", "Pick a template"), d: t("Ou laissez mboko CV choisir pour vous le modèle adapté à votre métier.", "Or let mboko CV pick the right template for your job.") },
                { i: Download, t: t("Téléchargez votre PDF", "Download your PDF"), d: t("Un seul paiement par Mobile Money. Trois modifications incluses.", "One single payment by Mobile Money. Three edits included.") },
              ].map((s) => (
                <div key={s.t} className="card p-6">
                  <s.i className="text-pine-700 mb-4" size={28} />
                  <h3 className="text-xl font-bold text-pine-950 mb-2">{s.t}</h3>
                  <p className="text-slate-600">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2 md:px-8">
            <div>
              <h2 className="mb-4 font-display text-2xl font-semibold text-pine-950 md:text-4xl">{t("Vous ne savez pas quoi écrire ? Nous vous aidons.", "Don't know what to write? We help you.")}</h2>
              <p className="text-slate-600">{t("Écrivez avec vos mots. mboko CV vous propose des formulations professionnelles et les compétences clés de votre métier.", "Write in your own words. mboko CV suggests professional wording and key skills for your job.")}</p>
            </div>
            <div className="card space-y-4 p-5">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="mb-1 text-xs font-semibold text-slate-600">{t("Vous écrivez", "You write")}</p>
                <p className="italic text-slate-700">{t("« Je gérais la caisse et les stocks. Je formais les nouveaux. »", "“I handled the till and the stock. I trained the new staff.”")}</p>
              </div>
              <div className="rounded-xl bg-pine-50 p-4 text-pine-900">
                <p className="mb-1 text-xs font-semibold">{t("mboko CV propose", "mboko CV suggests")}</p>
                <ul className="list-inside list-disc text-sm">
                  <li>{t("Gestion quotidienne de la caisse principale", "Daily management of the main till")}</li>
                  <li>{t("Suivi des stocks et commandes fournisseurs", "Stock monitoring and supplier orders")}</li>
                  <li>{t("Formation et accompagnement des nouveaux collaborateurs", "Training and onboarding new staff")}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <h2 className="mb-3 font-display text-2xl font-semibold text-pine-950 md:text-4xl">{t("12 modèles de CV professionnels", "12 professional CV templates")}</h2>
              <p className="text-slate-600">{t("Chaque modèle existe en 5 couleurs. Chaque CV payé inclut une version simple pour les logiciels de recrutement (ATS).", "Each template comes in five colours. Paid CVs include a simple version that recruitment software can read.")}</p>
            </div>
            <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
              {['emeraude', 'horizon', 'direction', 'resultats'].map((id) => {
                const template = getTemplate(id)
                return (
                  <Link key={id} to="/modeles" className="card overflow-hidden p-3 hover:shadow-lift">
                    <div aria-hidden="true" className="mb-3 overflow-hidden rounded-lg border border-slate-200">
                      <CvPreview data={exampleCv(language, id)} templateId={id} language={language} />
                    </div>
                    <p className="text-center text-sm font-semibold text-pine-900">{language === 'en' ? template.nameEn : template.name}</p>
                  </Link>
                )
              })}
            </div>
            <div className="text-center"><Link to="/modeles" className="btn-ghost">{t("Voir tous les modèles", "See all templates")} <ArrowRight size={16} /></Link></div>
          </div>
        </section>

        <Tarifs embedded />

        <section className="bg-pine-50 py-14 md:py-20">
          <div className="mx-auto max-w-2xl px-5">
            <h2 className="mb-7 text-center font-display text-2xl font-semibold text-pine-950 md:text-4xl">{t("Ils ont créé leur CV avec mboko CV.", "They built their CV with mboko CV.")}</h2>
            {reviews.slice(0, 1).map((review) => (
              <article key={review.id} className="card mb-5 p-6">
                <div className="mb-3 flex gap-1" aria-label={`${review.rating} sur 5 étoiles`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star aria-hidden="true" key={i} size={16} className={i < review.rating ? 'fill-gold-500 text-gold-500' : 'text-slate-200'} />
                  ))}
                </div>
                <p className="mb-3 italic text-slate-700">« {review.text} »</p>
                <p className="text-sm font-semibold text-pine-900">{review.name}</p>
                {review.role && <p className="text-xs text-slate-600">{review.role}</p>}
              </article>
            ))}
            <div className="mb-4 text-center">
              <button type="button" className="btn-ghost" aria-expanded={reviewOpen} onClick={() => setReviewOpen(!reviewOpen)}>
                {reviewOpen ? t("Fermer le formulaire", "Close the form") : t("Donnez votre avis", "Share your review")}
              </button>
            </div>
            {reviewOpen && <ReviewForm />}
          </div>
        </section>

        <section className="bg-pine-800 px-5 py-14 text-center text-white md:py-20">
          <h2 className="mb-3 font-display text-3xl font-semibold md:text-4xl">{t("Votre prochain entretien commence ici.", "Your next interview starts here.")}</h2>
          <p className="mb-6 text-pine-100">{t("10 minutes, un téléphone, et un CV dont vous serez fier.", "10 minutes, a phone, and a CV you'll be proud of.")}</p>
          <Link to="/creer" className="btn-gold">{t("Créer mon CV", "Create my CV")} <ArrowRight size={16} /></Link>
        </section>
      </main>
      <Footer flush />
    </div>
  )
}

function ReviewForm() {
  const { t } = useLocale()
  const { addReview, toast } = useApp()
  const [form, setForm] = React.useState({ name: '', text: '', rating: 5 })
  const submit = (e) => {
    e.preventDefault()
    if (!form.text.trim()) { toast(t("Écrivez un petit mot 😊", "Write a few words to leave a review."), 'error'); return }
    addReview({ name: form.name.trim() || t("Anonyme", "Anonymous"), text: form.text.trim(), rating: form.rating })
    setForm({ name: '', text: '', rating: 5 })
    toast(t("Merci pour votre avis !", "Thank you for your review!"))
  }
  return (
    <form onSubmit={submit} className="card p-8 max-w-2xl mx-auto">
      <h3 className="text-xl font-display font-semibold text-pine-950 mb-2">{t("Donnez votre avis", "Share your review")}</h3>
      <p className="text-sm text-slate-500 mb-6">{t("30 secondes suffisent : une note et une phrase.", "It only takes 30 seconds: a rating and a sentence.")}</p>
      <div className="flex gap-1 mb-5">{Array.from({ length: 5 }).map((_, i) => <button type="button" key={i} onClick={() => setForm({ ...form, rating: i + 1 })}><Star size={26} className={i < form.rating ? 'text-gold-500 fill-gold-500' : 'text-slate-200'} /></button>)}</div>
      <div className="grid gap-4">
        <input className="field" placeholder={t("Prénom ou pseudo", "First name or nickname")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea className="field" rows={3} placeholder={t("Votre avis", "Your review")} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
        <button className="btn-primary w-full">{t("Envoyer mon avis", "Send my review")}</button>
      </div>
    </form>
  )
}
