// Pays, devises et prix (affichage local). Montants en unité de la devise locale.
export const COUNTRIES = [
  { code: 'BJ', name: 'Bénin', currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['MTN Mobile Money', 'Moov Money', 'Wave', 'Carte bancaire'] },
  { code: 'BF', name: 'Burkina Faso', currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['Orange Money', 'Moov Money', 'Coris Money', 'Carte bancaire'] },
  { code: 'CI', name: "Côte d'Ivoire", currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['Wave', 'Orange Money', 'MTN Mobile Money', 'Moov Money', 'Carte bancaire'] },
  { code: 'ML', name: 'Mali', currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['Orange Money', 'Moov Money', 'Wave', 'Carte bancaire'] },
  { code: 'NE', name: 'Niger', currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['Airtel Money', 'Moov Money', 'Zamani Money', 'Carte bancaire'] },
  { code: 'SN', name: 'Sénégal', currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['Wave', 'Orange Money', 'Free Money', 'Carte bancaire'] },
  { code: 'TG', name: 'Togo', currency: 'XOF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['Flooz (Moov)', 'T-Money', 'Carte bancaire'] },
  { code: 'CM', name: 'Cameroun', currency: 'XAF', symbol: 'F', single: 1000, pack: 4000, proM: 10000, proY: 110000, methods: ['MTN Mobile Money', 'Orange Money', 'Carte bancaire'] },
  { code: 'CD', name: 'RD Congo', currency: 'CDF', symbol: 'FC', single: 2500, pack: 10000, proM: 25000, proY: 275000, methods: ['M-Pesa', 'Airtel Money', 'Orange Money', 'Carte bancaire'] },
  { code: 'GN', name: 'Guinée', currency: 'GNF', symbol: 'FG', single: 10000, pack: 40000, proM: 100000, proY: 1100000, methods: ['Orange Money', 'MTN Mobile Money', 'Carte bancaire'] },
  { code: 'GH', name: 'Ghana', currency: 'GHS', symbol: 'GH₵', single: 15, pack: 60, proM: 150, proY: 1650, methods: ['MTN Mobile Money', 'Vodafone Cash', 'AirtelTigo Money', 'Carte bancaire'] },
  { code: 'NG', name: 'Nigeria', currency: 'NGN', symbol: '₦', single: 1500, pack: 6000, proM: 15000, proY: 165000, methods: ['OPay', 'PalmPay', 'Carte bancaire'] },
  { code: 'KE', name: 'Kenya', currency: 'KES', symbol: 'KSh', single: 150, pack: 600, proM: 1500, proY: 16500, methods: ['M-Pesa', 'Airtel Money', 'Carte bancaire'] },
  { code: 'RW', name: 'Rwanda', currency: 'RWF', symbol: 'FRw', single: 2000, pack: 8000, proM: 20000, proY: 220000, methods: ['MTN Mobile Money', 'Airtel Money', 'Carte bancaire'] },
  { code: 'UG', name: 'Ouganda', currency: 'UGX', symbol: 'USh', single: 6000, pack: 24000, proM: 60000, proY: 660000, methods: ['MTN Mobile Money', 'Airtel Money', 'Carte bancaire'] },
  { code: 'TZ', name: 'Tanzanie', currency: 'TZS', symbol: 'TSh', single: 2500, pack: 10000, proM: 25000, proY: 275000, methods: ['M-Pesa', 'Airtel Money', 'Mixx by Yas', 'Carte bancaire'] },
  { code: 'ZM', name: 'Zambie', currency: 'ZMW', symbol: 'ZK', single: 40, pack: 160, proM: 400, proY: 4400, methods: ['MTN Mobile Money', 'Airtel Money', 'Carte bancaire'] },
  { code: 'MW', name: 'Malawi', currency: 'MWK', symbol: 'MK', single: 1800, pack: 7200, proM: 18000, proY: 198000, methods: ['Airtel Money', 'TNM Mpamba', 'Carte bancaire'] },
  { code: 'INT', name: 'Autre pays (carte, USD)', currency: 'USD', symbol: '$', single: 2, pack: 8, proM: 18, proY: 198, methods: ['Carte bancaire (Visa / Mastercard)'] },
]

export const DEFAULT_COUNTRY = 'CM'

export function getCountry(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES.find((c) => c.code === DEFAULT_COUNTRY)
}

const englishRegions = new Intl.DisplayNames(['en'], { type: 'region' })

export function countryName(country, language) {
  if (language !== 'en') return country.name
  if (country.code === 'INT') return 'Other country (card, USD)'
  if (country.code === 'CD') return 'DR Congo'
  return englishRegions.of(country.code)
}

export function formatPrice(amount, country, language = 'fr') {
  const formatted = new Intl.NumberFormat(language === 'en' ? 'en-US' : 'fr-FR', { maximumFractionDigits: 0 }).format(amount)
  if (country.currency === 'USD') return `$${formatted}`
  return `${formatted} ${country.symbol}`
}

export const OFFERS = {
  A: { id: 'A', label: 'Un CV', labelEn: 'One CV', descEn: 'One high-resolution CV plus the ATS version', type: 'credits', credits: 1, priceFor: (c) => c.single, desc: '1 CV en haute définition + version ATS' },
  B: { id: 'B', label: 'Pack 5 CV', labelEn: '5-CV pack', descEn: 'Five CVs, four edits each, no expiration', badgeEn: 'Save 20%', type: 'credits', credits: 5, priceFor: (c) => c.pack, desc: '5 CV au choix, 4 modifications chacun, sans date limite', badge: 'Économisez 20 %' },
  PRO_M: { id: 'PRO_M', label: 'Offre Pro — Mensuel', labelEn: 'Pro plan — Monthly', descEn: '20 CVs a month, unlimited edits', type: 'pro', months: 1, priceFor: (c) => c.proM, desc: '20 CV par mois, modifications illimitées' },
  PRO_Y: { id: 'PRO_Y', label: 'Offre Pro — Annuel', labelEn: 'Pro plan — Yearly', descEn: '20 CVs a month, one month free', badgeEn: 'One month free', type: 'pro', months: 12, priceFor: (c) => c.proY, desc: "20 CV par mois, 1 mois offert", badge: '1 mois offert' },
}
