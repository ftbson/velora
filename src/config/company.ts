
export interface CompanyConfig {
  // Identité légale
  legalName: string;           // Raison sociale complète (ex: "VELORA AG")
  legalForm: string;           // Forme juridique (ex: "Aktiengesellschaft", "GmbH", "Einzelfirma")
  street: string;              // Rue et numéro
  postalCode: string;          // Code postal
  city: string;                // Ville
  country: string;             // Pays (ex: "Schweiz")

  // Registres officiels
  uid: string;                 // Numéro IDE (Identifikationsnummer der Unternehmen) - format: CHE-XXX.XXX.XXX
  commercialRegister: string;  // Registre du commerce (ex: "Handelsregister des Kantons Zürich, CH-123.4.567.890-1")
  vatNumber: string | null;    // Numéro TVA (ex: "CHE-XXX.XXX.XXX MWST") ou null si non assujetti

  // Représentant légal
  responsiblePerson: string;   // Nom de la personne responsable (ex: "Max Muster, CEO")

  // Contact
  email: string;               // Email principal (ex: "kontact@veloras.ch")
  phone: string;               // Téléphone format affichage (ex: "+41 76 752 94 93")
  phoneRaw: string;            // Téléphone format tel: (ex: "+41767529493")
  openingHours: string;        // Horaires d'ouverture

  // Protection des données (nLPD)
  privacyEmail: string;        // Email pour demandes RGPD/nLPD (peut être identique à email)
  privacyAuthority: string;    // Autorité de surveillance compétente (ex: "Eidgenössischer Datenschutz- und Öffentlichkeitsbeauftragter (EDÖB)")
  supervisoryAuthority: string; // Aufsichtsbehörde für Impressum (optional, branchenspezifisch)
  osPlatformUrl: string;       // URL plateforme OS pour Impressum (optional, ex: "https://ec.europa.eu/consumers/odr/")

  // Livraison
  shippingCarrier: string;     // Transporteur (ex: "Planzer, DPD Schweiz, Poste Suisse")
  deliveryTimeText: string;    // Texte délai livraison (ex: "2 bis 4 Werktage")
  paymentDeadlineDays: number; // Délai paiement virement en jours (ex: 10)

  // Retours & Garantie
  returnPeriodDays: number;           // Délai de retour en jours (ex: 14 ou 30)
  returnShippingCostPolicy: string;   // Qui paie les frais de retour (ex: "Kostenlose Rücksendung bei Widerruf innerhalb der Frist")
  returnRefundDurationDays: number;   // Délai remboursement en jours (ex: 14)
  warrantyText: string;               // Texte garantie (ex: "Herstellergarantie gemaess Schweizer Obligationenrecht. 2 Jahre auf Neuwaren.")
  damageReportDays: number;           // Délai signalement dommages/transport (ex: 2)

  // Conservation des données (pour Datenschutz)
  dataRetentionAccountDays: number;       // Conservation données compte (ex: 30)
  dataRetentionOrderYears: number;        // Conservation données commande (ex: 10)
  dataRetentionInvoiceYears: number;      // Conservation factures (ex: 10)
  dataRetentionContactYears: number;      // Conservation contact (ex: 2)
  dataRetentionLogsDays: number;          // Conservation logs techniques (ex: 90)

  // TVA - exemption possible
  vatExempt: boolean | null;          // true si non assujetti à la TVA (ex: petite entreprise, OSS), null = non défini

  // Marque & Site
  brandName: string;           // Nom de marque affiché (ex: "VELORA")
  siteUrl: string;             // URL canonique (ex: "https://www.veloras.ch")
  authorizedDealer: boolean;   // Revendeur agréé pour marques (CUBE, Benno, O2feel, Granville)
  authorizedBrands: string[];  // Liste des marques dont on est revendeur agréé (ex: ["CUBE", "Benno Bikes", "O2FEEL", "Granville"])

  // Réseaux sociaux (pour JSON-LD sameAs)
  socialLinks: string[];       // URLs des profils sociaux (ex: ["https://instagram.com/velora", "https://facebook.com/velora"])

  // Paiement (pour mentions légales)
  paymentProviders: string[];  // Ex: ["Stripe (Karte, TWINT)", "Banküberweisung"]

  // Politique de retour acceptée (pour metadata)
  returnPolicyAccepted: boolean; // true si le client a confirmé la politique de retour
}

/**
 * Configuration - utilise des variables d'environnement avec fallbacks
 * IMPORTANT: Configurez ces variables dans votre environnement de production (Vercel, etc.)
 */
export const companyConfig: CompanyConfig = {
  // Identité légale - À CONFIGURER VIA ENV
  legalName: process.env.COMPANY_LEGAL_NAME || "VELORA AG",
  legalForm: process.env.COMPANY_LEGAL_FORM || "Aktiengesellschaft",
  street: process.env.COMPANY_STREET || "Musterstrasse 1",
  postalCode: process.env.COMPANY_POSTAL_CODE || "8000",
  city: process.env.COMPANY_CITY || "Zürich",
  country: process.env.COMPANY_COUNTRY || "Schweiz",

  // Registres officiels - À CONFIGURER VIA ENV
  uid: process.env.COMPANY_UID || "CHE-XXX.XXX.XXX",
  commercialRegister: process.env.COMPANY_COMMERCIAL_REGISTER || "Handelsregister des Kantons Zürich, CH-XXX.X.XXX.XXX-X",
  vatNumber: process.env.COMPANY_VAT_NUMBER || null,

  // Représentant légal - À CONFIGURER VIA ENV
  responsiblePerson: process.env.COMPANY_RESPONSIBLE_PERSON || "Max Muster, CEO",

  // Contact
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "kontact@veloras.ch",
  phone: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+41 76 752 94 93",
  phoneRaw: process.env.NEXT_PUBLIC_PHONE_RAW || "+41767529493",
  openingHours: process.env.COMPANY_OPENING_HOURS || "Mo. – Fr.: 08:30 – 18:00 | Sa.: 09:00 – 16:00",

  // Protection des données
  privacyEmail: process.env.PRIVACY_EMAIL || "datenschutz@veloras.ch",
  privacyAuthority: "Eidgenössischer Datenschutz- und Öffentlichkeitsbeauftragter (EDÖB), Feldeggweg 1, 3003 Bern",
  supervisoryAuthority: process.env.COMPANY_SUPERVISORY_AUTHORITY || "",
  osPlatformUrl: process.env.COMPANY_OS_PLATFORM_URL || "https://ec.europa.eu/consumers/odr/",

  // Livraison
  shippingCarrier: "Planzer / DPD Schweiz / Poste Suisse",
  deliveryTimeText: "2 bis 4 Werktage",
  paymentDeadlineDays: 10,

  // Retours & Garantie
  returnPeriodDays: 14,
  returnShippingCostPolicy: "Kostenlose Rücksendung bei Widerruf innerhalb der Frist. Bei Garantiefällen übernimmt VELORA die Rücksendekosten.",
  returnRefundDurationDays: 14,
  warrantyText: "Herstellergarantie gemäss Schweizer Obligationenrecht (OR). 2 Jahre Gewährleistung auf Neuwaren ab Lieferung. Batterien und Verschleissteile ausgenommen.",
  damageReportDays: 2,

  // Conservation des données
  dataRetentionAccountDays: 30,
  dataRetentionOrderYears: 10,
  dataRetentionInvoiceYears: 10,
  dataRetentionContactYears: 2,
  dataRetentionLogsDays: 90,

  // TVA
  vatExempt: process.env.COMPANY_VAT_EXEMPT === "true" ? true : (process.env.COMPANY_VAT_EXEMPT === "false" ? false : null),

  // Marque & Site
  brandName: "VELORA",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.veloras.ch",
  authorizedDealer: process.env.COMPANY_AUTHORIZED_DEALER === "true",
  authorizedBrands: ["CUBE", "Benno Bikes", "O2FEEL", "Granville"],

  // Réseaux sociaux
  socialLinks: process.env.COMPANY_SOCIAL_LINKS ? process.env.COMPANY_SOCIAL_LINKS.split(",") : [],

  // Paiement
  paymentProviders: ["Banküberweisung", "Stripe (Karte, TWINT)"],

  // Politique de retour
  returnPolicyAccepted: false,
};

/**
 * Liste des champs obligatoires pour la conformité Google Merchant Center
 * Utilisée par le script de validation au build
 */
export const REQUIRED_FIELDS: (keyof CompanyConfig)[] = [
  "legalName",
  "legalForm",
  "street",
  "postalCode",
  "city",
  "country",
  "uid",
  "commercialRegister",
  "responsiblePerson",
  "email",
  "phone",
  "phoneRaw",
  "openingHours",
  "privacyEmail",
  "privacyAuthority",
  "shippingCarrier",
  "deliveryTimeText",
  "paymentDeadlineDays",
  "returnPeriodDays",
  "returnShippingCostPolicy",
  "returnRefundDurationDays",
  "warrantyText",
  "damageReportDays",
  "dataRetentionAccountDays",
  "dataRetentionOrderYears",
  "dataRetentionInvoiceYears",
  "dataRetentionContactYears",
  "dataRetentionLogsDays",
  "siteUrl",
];

/**
 * Vérifie la configuration et retourne les champs manquants
 * À appeler au build pour afficher les avertissements
 */
export function validateCompanyConfig(): { missing: string[]; warnings: string[] } {
  const missing: string[] = [];
  const warnings: string[] = [];

  for (const field of REQUIRED_FIELDS) {
    const value = companyConfig[field];
    if (value === "" || value === null || (Array.isArray(value) && value.length === 0)) {
      missing.push(field);
    }
  }

  // Avertissements spécifiques
  if (!companyConfig.vatNumber) {
    warnings.push("vatNumber: Non assujetti à la TVA (confirmer si correct)");
  }
  if (!companyConfig.authorizedDealer) {
    warnings.push("authorizedDealer: false - Marquer true si revendeur agréé officiel CUBE/Benno/O2feel/Granville");
  }
  if (companyConfig.paymentProviders.length === 1 && companyConfig.paymentProviders[0] === "Banküberweisung") {
    warnings.push("paymentProviders: Seulement virement bancaire - Intégrer Stripe pour cartes/TWINT");
  }

  return { missing, warnings };
}

/**
 * Helper pour obtenir l'adresse formatée (pour Impressum, footer, JSON-LD)
 */
export function getFormattedAddress(): string {
  const { street, postalCode, city, country } = companyConfig;
  if (!street || !postalCode || !city) return "";
  return `${street}, ${postalCode} ${city}, ${country}`;
}

/**
 * Helper pour les métadonnées Open Graph / JSON-LD
 * Prevents double slashes by normalizing both base URL and path
 */
export function getSiteUrl(path: string = ""): string {
  const base = companyConfig.siteUrl.replace(/\/$/, "");
  if (!path) return base;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${cleanPath}`;
}