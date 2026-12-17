export const FAQ_ITEMS = [
  { q: 'Est-ce vraiment gratuit pour essayer ?', a: 'Oui. Vous créez votre CV, testez toutes les options et voyez un aperçu gratuit avec filigrane. Vous ne payez que quand vous téléchargez le PDF final, sans filigrane.' },
  { q: 'Y a-t-il un abonnement caché ?', a: 'Non. Pour les particuliers, c’est un paiement unique : un CV ou un pack de 5. Aucun prélèvement automatique. L’offre Pro (pour les pros) est un abonnement mensuel ou annuel que vous renouvelez vous-même.' },
  { q: 'Comment payer ?', a: 'Par Mobile Money (MTN, Orange, Wave, M-Pesa, Moov… selon votre pays), par carte bancaire en USD, ou via un code prépayé mboko CV acheté chez un partenaire agréé.' },
  { q: 'Qu’est-ce qu’une « modification » ?', a: 'Après un achat, vous pouvez ouvrir votre CV et corriger son contenu (texte, photo, mise en page). Chaque téléchargement du PDF final compte pour une modification. Le pack 5 CV inclut 4 modifications par CV.' },
  { q: 'Mon CV est-il lisible par les logiciels de recrutement (ATS) ?', a: 'Oui. Chaque achat inclut une version « simple » de votre CV, sans mise en page complexe, lisible par les logiciels de tri des candidatures. Choisissez le modèle « Clarté » pour une compatibilité maximale.' },
  { q: 'Puis-je mettre ma photo ?', a: 'Oui, tous les modèles sauf « Clarté » affichent votre photo. Au Sénégal, en Côte d’Ivoire et dans la plupart des pays francophones, la photo est d’usage sur le CV. Pour les candidatures internationales, préférez la version sans photo.' },
  { q: 'Mon CV peut-il être en anglais ?', a: 'Oui. Rédigez votre contenu en anglais et choisissez EN dans la dernière étape pour traduire les titres des rubriques. Le menu de langue change aussi la langue de l’interface.' },
  { q: 'Que se passe-t-il si le paiement échoue ?', a: 'Aucun montant n’est débité si la transaction est refusée. Votre CV et vos informations sont conservés : reprenez le paiement quand vous voulez. Contact : support@moncv.app' },
  { q: 'Puis-je être remboursé ?', a: 'Si le PDF téléchargé est inutilisable (erreur de notre fait), nous corrigeons ou remboursons sous 7 jours. Voir nos Conditions Générales de Vente.' },
  { q: 'Mes données sont-elles protégées ?', a: 'Vos données restent sur votre appareil jusqu’à la création d’un compte, et ne sont jamais vendues. Voir notre Politique de confidentialité pour le détail.' },
]

export const FAQ_ITEMS_EN = [
  { q: 'Can I try it for free?', a: 'Yes. Create your CV, try the options and see a free watermarked preview. You pay when you download the final PDF without a watermark.' },
  { q: 'Is there a subscription?', a: 'Individual purchases are one-off payments for a single CV or a five-CV pack. Pro is a monthly or annual plan that you renew manually.' },
  { q: 'How can I pay?', a: 'The hosted checkout shows the payment methods available for your country and currency.' },
  { q: 'What counts as an edit?', a: 'After purchase you can reopen the CV and update its text, photo or layout. Each export of the final PDF counts as an edit. The five-CV pack includes four edits per CV.' },
  { q: 'Can recruitment software (ATS) read my CV?', a: 'Each purchase includes a simple version of your CV. Choose the Clarity template for a straightforward layout.' },
  { q: 'Can I add my photo?', a: 'Yes. All templates except Clarity display a photo. For international applications you may prefer the photo-free version.' },
  { q: 'Can I create my CV in English?', a: 'Yes. Write your content in English and choose EN on the final step to use English section headings. Use the language menu to change the interface language as well.' },
  { q: 'What happens if my payment fails?', a: 'Your CV stays saved on your device. You can retry through the hosted checkout or contact support@moncv.app.' },
  { q: 'Can I get a refund?', a: 'See the Terms of Sale for refund conditions and how to contact support.' },
  { q: 'Where is my CV saved?', a: 'CVs and drafts are saved on this device. See the Privacy Policy for information about account and transaction data.' },
]

export const SEED_REVIEWS = [
  { id: 'seed-1', name: 'Aminata D.', role: 'Commerciale, Abidjan', rating: 5, text: 'J’ai créé mon CV en 12 minutes depuis mon téléphone. J’ai eu deux entretiens la semaine suivante.', date: '2026-11-02' },
  { id: 'seed-2', name: 'Koffi M.', role: 'Étudiant en stage, Lomé', rating: 5, text: 'Le paiement par Flooz était très simple. Le modèle Émeraude est magnifique.', date: '2026-10-18' },
  { id: 'seed-3', name: 'Fatou S.', role: 'Assistante de direction, Dakar', rating: 4, text: 'Très bon rapport qualité-prix. L’aide à la rédaction m’a aidée à formuler mes expériences.', date: '2026-10-05' },
]

export const STEPS = [
  { n: 1, title: 'Répondez aux questions', text: 'Une question à la fois, des exemples pour chaque champ. 10 minutes suffisent.' },
  { n: 2, title: 'Choisissez un modèle', text: '12 modèles professionnels, 5 couleurs. Ou laissez mboko CV choisir pour vous.' },
  { n: 3, title: 'Téléchargez votre PDF', text: 'Un seul paiement par Mobile Money. Version ATS incluse, 3 modifications.' },
]

export const PAGES = {
  mentions: { title: 'Mentions légales', body: [
    ['Éditeur du site', 'MonCV SAS au capital de 1 000 000 FCFA, immatriculée au RCCM sous le numéro CI-ABJ-2026-B-00000, dont le siège social est à Cocody, Abidjan, Côte d’Ivoire. Directeur de la publication : la direction de mboko CV.'],
    ['Hébergement', 'Le site est hébergé par un prestataire cloud européen et ouest-africain. Les données des CV sont stockées chiffrées au repos.'],
    ['Contact', 'support@moncv.app — Réponse sous 24 h ouvrées.'],
    ['Propriété intellectuelle', 'Les modèles de CV, la charte graphique et le contenu éditorial de mboko CV sont la propriété de l’éditeur. Toute reproduction est interdite sans autorisation écrite.'],
  ]},
  cgu: { title: "Conditions générales d'utilisation", body: [
    ['Objet', 'Les présentes CGU régissent l’utilisation du service mboko CV : création, personnalisation et téléchargement de CV au format PDF.'],
    ['Compte', 'La création d’un compte est nécessaire pour acheter et retrouver vos CV. Vous êtes responsable de la confidentialité de vos identifiants. Les informations saisies doivent être exactes.'],
    ['Usage acceptable', 'Il est interdit d’utiliser mboko CV pour créer des documents frauduleux (diplômes falsifiés, identités usurpées). mboko CV se réserve le droit de suspendre tout compte en cas d’abus manifeste.'],
    ['Disponibilité', 'Le service est fourni « en l’état ». Nous nous efforçons d’assurer une disponibilité continue mais ne garantissons pas une absence totale d’interruption.'],
    ['Responsabilité', 'mboko CV est un outil d’aide à la rédaction. La véracité des informations figurant sur votre CV relève de votre seule responsabilité.'],
  ]},
  cgv: { title: 'Conditions générales de vente', body: [
    ['Prix', 'Les prix sont affichés toutes taxes comprises, en devise locale selon le pays sélectionné. Le paiement est exigible à la commande.'],
    ['Produits', '« Un CV » donne droit à un téléchargement haute définition + 3 modifications. « Pack 5 CV » : 5 CV au choix, 4 modifications chacun, sans date limite. L’offre Pro donne 20 téléchargements par mois et des modifications illimitées.'],
    ['Paiement', 'Mobile Money (opérateurs locaux), carte bancaire via nos partenaires de paiement, ou codes prépayés. Aucun prélèvement automatique pour les particuliers.'],
    ['Rétractation', 'Le service étant exécuté immédiatement sur demande expresse, le droit de rétractation ne s’applique pas après téléchargement du PDF. En cas d’erreur technique avérée, nous corrigeons ou remboursons sous 7 jours.'],
    ['Remboursements', 'Toute demande est à adresser à support@moncv.app en précisant la date et le moyen de paiement. Réponse sous 72 h ouvrées.'],
  ]},
  confidentialite: { title: 'Politique de confidentialité', body: [
    ['Données collectées', 'Identité et coordonnées fournies (nom, email, téléphone), contenu du CV (expériences, diplômes, photo), données de transaction (montant, devise, opérateur — jamais vos codes secrets).'],
    ['Finalités', 'Générer et stocker vos CV, traiter les paiements, vous envoyer vos reçus et vous répondre. Aucune revente à des tiers, aucune prospection sans consentement.'],
    ['Durée de conservation', 'Compte et CV : tant que le compte est actif. Après 24 mois d’inactivité, le compte et les CV sont supprimés après rappel par email.'],
    ['Vos droits', 'Accès, rectification, export et suppression sur simple demande à support@moncv.app. Réponse sous 30 jours.'],
    ['Cookies', 'Uniquement des cookies techniques (session, préférences) et, avec votre consentement, une mesure d’audience anonymisée. Voir la page Cookies.'],
  ]},
  cookies: { title: 'Politique cookies', body: [
    ['Cookies strictement nécessaires', 'Session de connexion, panier, préférence de pays et de langue. Sans eux, le service ne peut pas fonctionner.'],
    ['Mesure d’audience', 'Statistiques agrégées et anonymisées (pages vues, taux de conversion). Activées uniquement avec votre consentement via le bandeau.'],
    ['Gestion', 'Vous pouvez accepter ou refuser la mesure d’audience à tout moment via « Gérer les cookies » en bas de chaque page. Votre choix est conservé 12 mois.'],
  ]},
}
export const PAGES_EN = {
  mentions: { title: 'Legal notice', body: [
    ['Publisher', 'Publisher information is available from support@moncv.app.'],
    ['Hosting', 'Contact support@moncv.app for information about hosting.'],
    ['Contact', 'support@moncv.app'],
    ['Intellectual property', 'The templates, visual identity and editorial content are owned by the publisher. Reproduction requires written permission.'],
  ] },
  cgu: { title: 'Terms of use', body: [
    ['Scope', 'These terms govern the creation, editing and download of CVs in PDF format.'],
    ['Account', 'An account is required to buy downloads and access account features. Keep your credentials private and provide accurate information.'],
    ['Acceptable use', 'Do not create fraudulent documents, use forged qualifications or impersonate another person. Abuse may lead to account suspension.'],
    ['Availability', 'The service is provided as is. Service interruptions may occur.'],
    ['Responsibility', 'You are responsible for the accuracy of the information in your CV.'],
  ] },
  cgv: { title: 'Terms of sale', body: [
    ['Prices', 'The price is shown in the currency for the selected country. Payment is due at checkout.'],
    ['Products', 'A single CV purchase includes one high-resolution export and three edits. A five-CV pack includes four edits per CV. Pro includes 20 downloads per month and unlimited edits.'],
    ['Payment', 'The hosted checkout displays the payment methods available for your order. Individual purchases are one-off payments.'],
    ['Technical issues', 'If a technical issue makes your downloaded PDF unusable, contact support for a correction or refund.'],
    ['Refunds', 'Email support@moncv.app with the date and payment method.'],
  ] },
  confidentialite: { title: 'Privacy policy', body: [
    ['Data collected', 'Information includes account details, the CV content you enter or import, and transaction details such as amount, currency and operator. The payment provider collects payment credentials on its own page.'],
    ['How data is used', 'Data supports the CV editor, account features, payment processing and customer support.'],
    ['Storage', 'CVs and drafts are saved in the browser on the device you use. Account and transaction records are kept on the server.'],
    ['Your rights', 'Contact support@moncv.app to request access, correction, export or deletion.'],
    ['Cookies', 'See the Cookie Policy for details about the session cookie and browser storage.'],
  ] },
  cookies: { title: 'Cookie policy', body: [
    ['Session', 'A session cookie keeps you signed in to your account.'],
    ['Browser storage', 'The site uses browser storage for CV drafts and preferences. Clearing site data removes those local drafts.'],
  ] },
}

