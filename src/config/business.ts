/**
 * Centralised XeroxGo business, product, policy, and navigation configuration.
 *
 * Authoritative source for all merchant disclosures, operating schedules,
 * pricing rates, supported formats, and policy parameters.
 *
 * Rules:
 * - Never invent house names, building numbers, GSTINs, Udyam numbers,
 *   statutory retention durations, or unverified commercial claims.
 * - Track remaining verification items in `publicationBlockers`.
 * - Never store internal hardware specs, component vendors, architecture
 *   details, manufacturing costs, API keys, or financial projections here.
 */

export interface PrintingRate {
  readonly id: 'a4-bw-single' | 'a4-bw-double';
  readonly label: string;
  readonly description: string;
  readonly paperSize: 'A4';
  readonly colourMode: 'Black & White';
  readonly sides: 'Single-sided' | 'Double-sided';
  readonly amountInr: number;
  readonly currency: 'INR';
  readonly unit: string;
}

export interface GrievanceContact {
  readonly name: string;
  readonly designation: string;
  readonly email: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly responseTimeline: string | null;
}

export interface LocationSchedule {
  readonly id: string;
  readonly name: string;
  readonly address: string;
  readonly operatingHours: string;
  readonly availabilityNote: string;
  readonly status: 'Planned initial deployment' | 'Active';
}

export interface PublicationBlocker {
  readonly field: string;
  readonly reason: string;
  readonly requiredFor: string;
}

export interface SupportedFileFormat {
  readonly id:
    | 'pdf'
    | 'word'
    | 'powerpoint'
    | 'excel'
    | 'images'
    | 'opendocument'
    | 'text'
    | 'rtf';
  readonly category: string;
  readonly badge: string;
  readonly extensions: readonly string[];
  readonly accentColor: string;
  readonly variant?: 'sheet' | 'image';
}

export interface WorkflowStep {
  readonly step: number;
  readonly visual: 'upload' | 'customise' | 'token' | 'pay' | 'collect';
  readonly title: string;
  readonly description: string;
  readonly theme: 'dark' | 'light';
}

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export const BUSINESS_CONFIG = {
  brandName: 'XeroxGo',
  tagline: 'Automated self-service document printing.',
  description:
    'XeroxGo is a self-service printing brand owned and operated by Bibin Benny, a sole proprietor based in Kasaragod, Kerala, India.',
  tradingBrandStatement: 'XeroxGo is owned and operated by Bibin Benny.',
  ownershipStatement:
    'XeroxGo is a self-service printing brand owned and operated by Bibin Benny, a sole proprietor based in Kasaragod, Kerala, India.',

  positioning: {
    firstInKeralaClaimVerified: false,
    publicStatement:
      'Kerala-engineered high-speed self-service laser printing vending machine.',
    proposedStatement:
      "Kerala's first high-speed self-service laser printing vending machine.",
  },

  // Confirmed merchant details matching Razorpay registration
  legalMerchantName: 'Bibin Benny',
  razorpayRegisteredBusinessName: 'Bibin Benny',
  razorpayRegisteredBrandName: 'Bibin Benny',
  businessConstitution: 'Sole proprietorship',
  businessStatus: 'Pre-launch, awaiting payment integration',
  businessLocation: 'Kasaragod, Kerala, India',
  businessAddress: 'Chittarikkal P.O., Kasaragod, Kerala – 671326, India',
  businessAddressLines: [
    'Chittarikkal P.O., Kasaragod',
    'Kerala – 671326, India',
  ] as readonly string[],
  registeredAddressType: 'Residential address matching Razorpay KYC records',
  gstRegistered: false,
  gstin: null as string | null,
  udyamRegistered: false,

  // Support & grievance details
  supportEmail: 'bibin.benny.cse@gmail.com',
  supportPhone: '+91 7560923619',
  supportPhoneHref: 'tel:+917560923619',
  supportOperatingHours: '8:00 AM – 10:00 PM IST',
  printPortalUrl: 'https://xeroxgo.vercel.app/',

  grievanceContact: {
    name: 'Bibin Benny',
    designation: 'Proprietor & Grievance Officer',
    email: 'bibin.benny.cse@gmail.com',
    phone: '+91 7560923619',
    phoneHref: 'tel:+917560923619',
    responseTimeline: null,
  } satisfies GrievanceContact,

  // General product capability vs location-specific operating hours
  productCapabilities: {
    roundTheClockLabel: '24/7',
    roundTheClockDescription: 'Designed for round-the-clock operation.',
    ratedSpeedPpm: 48,
    ratedSpeedNote: 'Up to 48 pages per minute (rated speed, subject to verification).',
    availabilityClause:
      'XeroxGo kiosks are designed for round-the-clock operation. Actual service availability and operating hours may vary depending on installation location, premises accessibility, institutional schedules and maintenance requirements.',
  },

  kioskLocation: {
    name: 'Vimal Jyothi Engineering College',
    locality: 'Chemperi, Kannur, Kerala, India',
    shortLabel: 'Vimal Jyothi Engineering College, Chemperi, Kannur, Kerala, India',
    operatingHours: '8:00 AM – 6:00 PM IST',
    availabilityNote: 'Subject to campus accessibility, institutional schedules and holidays.',
    status: 'Planned initial deployment',
  },

  // Scalable array for future location-specific operating schedules
  locationSchedules: [
    {
      id: 'vjec-chemperi',
      name: 'Vimal Jyothi Engineering College, Chemperi',
      address: 'Vimal Jyothi Engineering College, Chemperi, Kannur, Kerala, India',
      operatingHours: '8:00 AM – 6:00 PM IST',
      availabilityNote: 'Subject to campus accessibility, institutional schedules and holidays.',
      status: 'Planned initial deployment',
    },
  ] satisfies readonly LocationSchedule[],

  payments: {
    provider: 'Razorpay',
    method: 'Dynamic UPI QR',
    receiptMethod: 'Digital receipt',
    currency: 'INR',
    additionalServiceChargesInr: 0,
    privacyPolicyUrl: 'https://razorpay.com/privacy/',
    privacyDisclosure:
      'Payments are processed through Razorpay. XeroxGo does not collect or store UPI PINs, banking passwords or sensitive payment credentials. Transaction references, payment amounts and payment statuses may be retained for payment verification, reconciliation, refunds, customer support and applicable legal obligations.',
    refundCreditGuidance:
      'According to Razorpay’s standard normal refund lifecycle, UPI refunds typically take 2 to 7 working days after initiation to reflect in the customer’s account, depending on banking partners and the customer’s bank.',
  },

  policyCommitments: {
    proposedUnpaidRetentionHours: 1,
    proposedFailedJobRetentionHours: 24,
    plannedRefundMode: 'Automatic full refunds (intended implementation)',
    proposedRefundInitiationBusinessDays: 2,
  },

  // Domain & publication date (set only once actual production URL / launch date are confirmed)
  websiteUrl: null as string | null,
  serviceCommencementDate: null as string | null,
  policyEffectiveDate: null as string | null,
  transactionRecordRetentionPeriod: null as string | null,

  printingRates: [
    {
      id: 'a4-bw-single',
      label: 'A4 Black & White — Single-sided',
      description: 'A4 black-and-white printing on one side of the paper.',
      paperSize: 'A4',
      colourMode: 'Black & White',
      sides: 'Single-sided',
      amountInr: 3,
      currency: 'INR',
      unit: 'per sheet',
    },
    {
      id: 'a4-bw-double',
      label: 'A4 Black & White — Double-sided',
      description:
        'A4 black-and-white printing on both sides of the paper. Final odd page prints single-sided at ₹3.',
      paperSize: 'A4',
      colourMode: 'Black & White',
      sides: 'Double-sided',
      amountInr: 5,
      currency: 'INR',
      unit: 'per sheet',
    },
  ] satisfies readonly PrintingRate[],

  pricingExamples: [1, 2, 3, 4, 5, 10] as const,

  aboutHighlights: [
    'High-speed laser printing (rated up to 48 pages per minute, subject to verification)',
    'Self-service operation designed for round-the-clock use where premises permit',
    'Affordable, transparent A4 black-and-white pricing with ₹0 additional service charges',
    'Cashless dynamic UPI QR payments powered by Razorpay',
    'Privacy-focused document handling',
    'Multiple supported document formats converted automatically to print-ready PDF',
    'Token-based order retrieval at the kiosk',
    'Digital receipts for completed print orders',
  ] as const,

  customerFeatures: [
    'Convenient self-service operation',
    'High-speed black-and-white laser printing',
    'Automatic double-sided printing',
    'Flexible document printing preferences',
    'Cashless dynamic UPI QR payments',
    'Privacy-focused document handling',
    'Transparent printing charges',
    'Digital receipts',
  ] as const,

  privacyAssurances: [
    'Uploaded documents are processed solely to fulfil your print order.',
    'UPI PINs, banking passwords and sensitive payment credentials are never collected or stored by XeroxGo.',
  ] as const,

  /**
   * Confirmed file formats verified against the live XeroxGo print portal
   * (`https://xeroxgo.vercel.app/` input accept list & portal script).
   * Unconfirmed formats (CSV, TIFF, HEIC) are intentionally excluded until
   * backend support is confirmed by the owner.
   */
  supportedFormats: [
    {
      id: 'pdf',
      category: 'PDF',
      badge: 'PDF',
      extensions: ['PDF'],
      accentColor: '#c43e35',
    },
    {
      id: 'word',
      category: 'Word',
      badge: 'DOCX',
      extensions: ['DOC', 'DOCX'],
      accentColor: '#2558b8',
    },
    {
      id: 'powerpoint',
      category: 'PowerPoint',
      badge: 'PPTX',
      extensions: ['PPT', 'PPTX'],
      accentColor: '#c75a24',
    },
    {
      id: 'excel',
      category: 'Excel',
      badge: 'XLSX',
      extensions: ['XLS', 'XLSX'],
      accentColor: '#1b7a47',
    },
    {
      id: 'images',
      category: 'Images',
      badge: 'IMG',
      extensions: ['JPG', 'JPEG', 'PNG', 'WEBP', 'BMP'],
      accentColor: '#6e48b8',
      variant: 'image',
    },
    {
      id: 'opendocument',
      category: 'OpenDocument',
      badge: 'ODF',
      extensions: ['ODT', 'ODS', 'ODP'],
      accentColor: '#0d7c86',
    },
    {
      id: 'text',
      category: 'Plain Text',
      badge: 'TXT',
      extensions: ['TXT'],
      accentColor: '#636368',
    },
    {
      id: 'rtf',
      category: 'Rich Text',
      badge: 'RTF',
      extensions: ['RTF'],
      accentColor: '#495e88',
    },
  ] satisfies readonly SupportedFileFormat[],

  customerWorkflow: [
    {
      step: 1,
      visual: 'upload',
      title: 'Upload documents',
      description:
        'Scan the kiosk QR code or visit the portal and upload your files from your phone.',
      theme: 'dark',
    },
    {
      step: 2,
      visual: 'customise',
      title: 'Customise your prints',
      description:
        'Preview your documents and choose pages, copies, single-sided or double-sided settings.',
      theme: 'light',
    },
    {
      step: 3,
      visual: 'token',
      title: 'Receive token',
      description:
        'Review your order details and receive a unique print token for kiosk retrieval.',
      theme: 'dark',
    },
    {
      step: 4,
      visual: 'pay',
      title: 'Enter token & pay',
      description:
        'Enter your token at the kiosk, review the amount and pay via the dynamic UPI QR.',
      theme: 'light',
    },
    {
      step: 5,
      visual: 'collect',
      title: 'Collect your prints',
      description:
        'Printing starts after payment verification. Collect documents and access your digital receipt.',
      theme: 'dark',
    },
  ] satisfies readonly WorkflowStep[],

  /**
   * Remaining verification & pre-launch items tracked outside public placeholder text.
   */
  publicationBlockers: [
    {
      field: 'businessAddress (KYC match)',
      reason:
        'Chittarikkal P.O., Kasaragod, Kerala – 671326, India is approved for website display, but verify whether Razorpay KYC records require a specific house name or building number.',
      requiredFor: 'Exact KYC match during Razorpay merchant website review.',
    },
    {
      field: 'websiteUrl',
      reason: 'Final production HTTPS domain / live Vercel URL not yet deployed and configured.',
      requiredFor: 'Canonical URLs, sitemap, robots.txt, and Razorpay verification submission.',
    },
    {
      field: 'policyEffectiveDate / serviceCommencementDate',
      reason: 'Set to the actual initial production publication date and confirmed launch date.',
      requiredFor: 'Effective dates on legal policies and commercial availability messaging.',
    },
    {
      field: 'gstRegistered (tax review)',
      reason:
        'Proprietor confirms GST is not registered; confirm ongoing threshold compliance with an accountant if turnover grows. No GSTIN or exemption claim is published.',
      requiredFor: 'Tax compliance and invoice accuracy.',
    },
    {
      field: 'transactionRecordRetentionPeriod',
      reason:
        'Statutory accounting/tax retention duration for payment and refund records requires legal or accounting confirmation.',
      requiredFor: 'Privacy Policy recordkeeping accuracy.',
    },
    {
      field: 'backendVerification',
      reason:
        'Confirm live backend enforcement of 1-hour unpaid deletion, post-print deletion, 24-hour failed-job deletion, duplicate payment handling, automatic full refunds (2 business days), digital receipts, and exact odd-page duplex / multi-copy calculations.',
      requiredFor: 'Commercial launch and live payment activation.',
    },
    {
      field: 'operatingDays',
      reason: 'Specific operating days at Vimal Jyothi Engineering College, Chemperi are not yet confirmed.',
      requiredFor: 'Complete location schedule details.',
    },
    {
      field: 'ratedSpeedPpm',
      reason: 'Rated up to 48 pages per minute must be verified against the deployed printing unit before unqualified claims.',
      requiredFor: 'Product accuracy.',
    },
    {
      field: 'positioning.firstInKeralaClaimVerified',
      reason:
        'Substantiation required before publishing "Kerala\'s first" wording; currently showing "Kerala-engineered".',
      requiredFor: 'Advertising claims compliance.',
    },
  ] satisfies readonly PublicationBlocker[],
} as const;

export const PRIMARY_NAV_LINKS: readonly NavLink[] = [
  { label: 'Product', href: '/#product' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const FOOTER_NAV_LINKS: readonly NavLink[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cancellation and Refund Policy', href: '/refunds' },
] as const;

export const POLICY_LINKS: readonly NavLink[] = [
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Cancellation and Refund Policy', href: '/refunds' },
] as const;

export function formatInrRate(amount: number): string {
  return `₹${amount}`;
}

export function calculateSingleSidedTotal(pages: number): number {
  return pages * BUSINESS_CONFIG.printingRates[0].amountInr;
}

export function calculateDoubleSidedTotal(pages: number): number {
  const doubleRate = BUSINESS_CONFIG.printingRates[1].amountInr;
  const singleRate = BUSINESS_CONFIG.printingRates[0].amountInr;
  return Math.floor(pages / 2) * doubleRate + (pages % 2) * singleRate;
}

export function getPublicPositioningStatement(): string {
  return BUSINESS_CONFIG.positioning.firstInKeralaClaimVerified
    ? BUSINESS_CONFIG.positioning.proposedStatement
    : BUSINESS_CONFIG.positioning.publicStatement;
}

export function getEffectiveDate(): string | null {
  return BUSINESS_CONFIG.policyEffectiveDate;
}
