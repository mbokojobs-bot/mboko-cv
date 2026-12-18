// Pays, devises et prix (affichage local). Montants en unité de la devise locale.
// Taux opérationnels ONU du 15 décembre 2026, unités de devise par USD.
// https://treasury.un.org/operationalrates/OperationalRates.php
const ratesPerUsd = {
  XAF: 606.974, XOF: 606.974, CDF: 2257.56, GNF: 8867.12, GHS: 11.84,
  NGN: 1394.05, KES: 130, RWF: 1461.295, UGX: 4325, TZS: 2677, ZMW: 21.49,
  MWK: 1724, USD: 1,
}
const decimalCurrencies = new Set(['GHS', 'ZMW', 'USD'])

function localPrice(amountXaf, currency) {
  const precision = decimalCurrencies.has(currency) ? 100 : 1
  return Math.round(amountXaf * ratesPerUsd[currency] / ratesPerUsd.XAF * precision) / precision
}

export const COUNTRIES = [
  { code: 'BJ', name: 'Bénin', currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['MTN Mobile Money', 'Moov Money', 'Wave', 'Carte bancaire'] },
  { code: 'BF', name: 'Burkina Faso', currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['Orange Money', 'Moov Money', 'Coris Money', 'Carte bancaire'] },
  { code: 'CI', name: "Côte d'Ivoire", currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['Wave', 'Orange Money', 'MTN Mobile Money', 'Moov Money', 'Carte bancaire'] },
  { code: 'ML', name: 'Mali', currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['Orange Money', 'Moov Money', 'Wave', 'Carte bancaire'] },
  { code: 'NE', name: 'Niger', currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['Airtel Money', 'Moov Money', 'Zamani Money', 'Carte bancaire'] },
  { code: 'SN', name: 'Sénégal', currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['Wave', 'Orange Money', 'Free Money', 'Carte bancaire'] },
  { code: 'TG', name: 'Togo', currency: 'XOF', symbol: 'F', proM: 10000, proY: 110000, methods: ['Flooz (Moov)', 'T-Money', 'Carte bancaire'] },
  { code: 'CM', name: 'Cameroun', currency: 'XAF', symbol: 'F', proM: 10000, proY: 110000, methods: ['MTN Mobile Money', 'Orange Money', 'Carte bancaire'] },
  { code: 'CD', name: 'RD Congo', currency: 'CDF', symbol: 'FC', proM: 25000, proY: 275000, methods: ['M-Pesa', 'Airtel Money', 'Orange Money', 'Carte bancaire'] },
  { code: 'GN', name: 'Guinée', currency: 'GNF', symbol: 'FG', proM: 100000, proY: 1100000, methods: ['Orange Money', 'MTN Mobile Money', 'Carte bancaire'] },
  { code: 'GH', name: 'Ghana', currency: 'GHS', symbol: 'GH₵', proM: 150, proY: 1650, methods: ['MTN Mobile Money', 'Vodafone Cash', 'AirtelTigo Money', 'Carte bancaire'] },
  { code: 'NG', name: 'Nigeria', currency: 'NGN', symbol: '₦', proM: 15000, proY: 165000, methods: ['OPay', 'PalmPay', 'Carte bancaire'] },
  { code: 'KE', name: 'Kenya', currency: 'KES', symbol: 'KSh', proM: 1500, proY: 16500, methods: ['M-Pesa', 'Airtel Money', 'Carte bancaire'] },
  { code: 'RW', name: 'Rwanda', currency: 'RWF', symbol: 'FRw', proM: 20000, proY: 220000, methods: ['MTN Mobile Money', 'Airtel Money', 'Carte bancaire'] },
  { code: 'UG', name: 'Ouganda', currency: 'UGX', symbol: 'USh', proM: 60000, proY: 660000, methods: ['MTN Mobile Money', 'Airtel Money', 'Carte bancaire'] },
  { code: 'TZ', name: 'Tanzanie', currency: 'TZS', symbol: 'TSh', proM: 25000, proY: 275000, methods: ['M-Pesa', 'Airtel Money', 'Mixx by Yas', 'Carte bancaire'] },
  { code: 'ZM', name: 'Zambie', currency: 'ZMW', symbol: 'ZK', proM: 400, proY: 4400, methods: ['MTN Mobile Money', 'Airtel Money', 'Carte bancaire'] },
  { code: 'MW', name: 'Malawi', currency: 'MWK', symbol: 'MK', proM: 18000, proY: 198000, methods: ['Airtel Money', 'TNM Mpamba', 'Carte bancaire'] },
  { code: 'INT', name: 'Autre pays (carte, USD)', currency: 'USD', symbol: '$', proM: 18, proY: 198, methods: ['Carte bancaire (Visa / Mastercard)'] },
].map((country) => ({
  ...country,
  single: localPrice(2000, country.currency),
  pack: localPrice(6000, country.currency),
}))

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
  const digits = decimalCurrencies.has(country.currency) ? 2 : 0
  const formatted = new Intl.NumberFormat(language === 'en' ? 'en-US' : 'fr-FR', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : digits,
    maximumFractionDigits: digits,
  }).format(amount)
  if (country.currency === 'USD') return `$${formatted}`
  return `${formatted} ${country.symbol}`
}

export function packDiscount(country) {
  return Math.round((1 - country.pack / (5 * country.single)) * 100)
}

export const OFFERS = {
  A: { id: 'A', label: 'Un CV', labelEn: 'One CV', descEn: 'One high-resolution CV plus the ATS version', type: 'credits', credits: 1, priceFor: (c) => c.single, desc: '1 CV en haute définition + version ATS' },
  B: { id: 'B', label: 'Pack 5 CV', labelEn: '5-CV pack', descEn: 'Five CVs, four edits each, no expiration', type: 'credits', credits: 5, priceFor: (c) => c.pack, desc: '5 CV au choix, 4 modifications chacun, sans date limite' },
  PRO_M: { id: 'PRO_M', label: 'Offre Pro — Mensuel', labelEn: 'Pro plan — Monthly', descEn: '20 CVs a month, unlimited edits', type: 'pro', months: 1, priceFor: (c) => c.proM, desc: '20 CV par mois, modifications illimitées' },
  PRO_Y: { id: 'PRO_Y', label: 'Offre Pro — Annuel', labelEn: 'Pro plan — Yearly', descEn: '20 CVs a month, one month free', badgeEn: 'One month free', type: 'pro', months: 12, priceFor: (c) => c.proY, desc: "20 CV par mois, 1 mois offert", badge: '1 mois offert' },
}
