/**
 * Centralised XeroxGo business, product, policy, and navigation configuration.
 *
 * Rules:
 * - Only store confirmed public-facing information.
 * - Unconfirmed legal and operational fields remain `null` and are tracked
 *   in `publicationBlockers` rather than fabricated on live pages.
 * - Never store internal hardware specs, component vendors, architecture
 *   details, manufacturing steps, API keys, or financial projections here.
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
  readonly name: string | null;
  readonly designation: string | null;
  readonly email: string | null;
  readonly phone: string | null;
  readonly responseTimeline: string | null;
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
    'XeroxGo is a student-led technology startup from Kerala developing automated self-service printing solutions designed to make everyday document printing simpler, faster and more accessible.',

  positioning: {
    firstInKeralaClaimVerified: false,
    publicStatement:
      'Kerala-engineered high-speed self-service laser printing vending machine.',
    proposedStatement:
      "Kerala's first high-speed self-service laser printing vending machine.",
  },

  // Confirmed merchant details (Phase 4)
  legalMerchantName: 'Bibin Benny',
  businessConstitution: 'Sole proprietorship',
  businessLocation: 'Kannur, Kerala, India',
  supportEmail: 'bibin.benny.cse@gmail.com',
  supportPhone: '+91 75609 23619',
  supportPhoneHref: 'tel:+917560923619',
  printPortalUrl: 'https://xeroxgo.vercel.app/',

  kioskLocation: {
    name: 'Vimal Jyothi Engineering College',
    locality: 'Chemperi, Kannur, Kerala, India',
    shortLabel: 'Vimal Jyothi Engineering College, Chemperi, Kerala',
  },

  payments: {
    provider: 'Razorpay',
    method: 'UPI',
    privacyPolicyUrl: 'https://razorpay.com/privacy/',
  },

  policyCommitments: {
    proposedUnpaidRetentionHours: 1,
    plannedRefundMode: 'Automatic',
    proposedRefundInitiationBusinessDays: 2,
  },

  // Unconfirmed fields (kept null; tracked in publicationBlockers)
  businessAddress: null as string | null, // Full registered postal address + PIN code
  supportOperatingHours: null as string | null,
  gstRegistered: null as boolean | null,
  gstin: null as string | null,
  websiteUrl: null as string | null, // Confirmed production domain URL
  serviceCommencementDate: null as string | null,
  policyEffectiveDate: null as string | null, // Approved publication date
  failedOrderRetentionPeriod: null as string | null,
  transactionRecordRetentionPeriod: null as string | null,

  grievanceContact: {
    name: null,
    designation: null,
    email: null,
    phone: null,
    responseTimeline: null,
  } satisfies GrievanceContact,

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
      description: 'A4 black-and-white printing on both sides of the paper.',
      paperSize: 'A4',
      colourMode: 'Black & White',
      sides: 'Double-sided',
      amountInr: 5,
      currency: 'INR',
      unit: 'per sheet',
    },
  ] satisfies readonly PrintingRate[],

  customerFeatures: [
    'Convenient self-service operation',
    'High-speed black-and-white laser printing',
    'Automatic double-sided printing',
    'Flexible document printing preferences',
    'Cashless UPI payments',
    'Privacy-focused document handling',
    'Transparent printing charges',
  ] as const,

  privacyAssurances: [
    'Uploaded documents are used solely for printing and deleted afterwards.',
    'Card and UPI payment details are never stored by XeroxGo.',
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
        'Scan the kiosk QR code and upload your documents directly from your smartphone.',
      theme: 'dark',
    },
    {
      step: 2,
      visual: 'customise',
      title: 'Customise your prints',
      description:
        'Preview your documents and configure page selection, copies, printing sides and preferences.',
      theme: 'light',
    },
    {
      step: 3,
      visual: 'token',
      title: 'Get your token',
      description:
        'Review your order, confirm your preferences and receive a unique 4-digit print token.',
      theme: 'dark',
    },
    {
      step: 4,
      visual: 'pay',
      title: 'Enter token & pay',
      description:
        'Enter your token at the kiosk, review the final amount and pay via the displayed UPI QR.',
      theme: 'light',
    },
    {
      step: 5,
      visual: 'collect',
      title: 'Collect your prints',
      description:
        'Collect your documents after payment verification and printing.',
      theme: 'dark',
    },
  ] satisfies readonly WorkflowStep[],

  /**
   * Remaining items that MUST be confirmed and verified by the business owner
   * before publishing final legal policies or submitting for Razorpay KYC.
   */
  publicationBlockers: [
    {
      field: 'businessAddress',
      reason: 'Complete registered business postal address and PIN code not yet supplied.',
      requiredFor: 'Contact page, legal pages, sample invoice, and Razorpay verification.',
    },
    {
      field: 'grievanceContact',
      reason: 'Designated grievance representative name, designation, and contact not yet confirmed.',
      requiredFor: 'Contact page, Privacy Policy, and Indian IT/consumer compliance.',
    },
    {
      field: 'supportOperatingHours',
      reason: 'Customer support operating hours and response SLA not yet confirmed.',
      requiredFor: 'Contact page and customer expectations.',
    },
    {
      field: 'gstRegistered / gstin',
      reason: 'GST registration status and tax-inclusive/exclusive pricing treatment not yet confirmed.',
      requiredFor: 'Pricing page tax disclosure and final invoice template.',
    },
    {
      field: 'websiteUrl',
      reason: 'Final production domain URL not yet confirmed.',
      requiredFor: 'Canonical metadata, sitemap generation, and Razorpay registration.',
    },
    {
      field: 'serviceCommencementDate / policyEffectiveDate',
      reason: 'Confirmed commercial launch date and approved policy effective date not yet set.',
      requiredFor: 'About page availability claim and legal policy effective dates.',
    },
    {
      field: 'failedOrderRetentionPeriod / transactionRecordRetentionPeriod',
      reason: 'Exact retention periods for failed paid orders and transaction records not yet confirmed.',
      requiredFor: 'Privacy Policy verification against backend systems.',
    },
    {
      field: 'technicalCommitments',
      reason:
        'Automatic refunds (2 business days), 1-hour unpaid deletion, and post-print deletion must be validated against live backend, queues, and backups.',
      requiredFor: 'Privacy Policy and Cancellation & Refund Policy sign-off.',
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

export function getPublicPositioningStatement(): string {
  return BUSINESS_CONFIG.positioning.firstInKeralaClaimVerified
    ? BUSINESS_CONFIG.positioning.proposedStatement
    : BUSINESS_CONFIG.positioning.publicStatement;
}

export function getEffectiveDateLabel(): string {
  return (
    BUSINESS_CONFIG.policyEffectiveDate ??
    'Pending approved publication date (development preview)'
  );
}
