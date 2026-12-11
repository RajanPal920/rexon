/**
 * Verified GST Registration Certificate metadata sourced verbatim
 * from the uploaded Form GST REG-06 document (3 pages).
 */
export const CERTIFICATES_PAGE_DATA = {
  breadcrumbLabel: 'Certificates',
  eyebrow: 'COMPLIANCE & REGISTRATION',
  headingAccent: 'OUR',
  headingMain: 'CERTIFICATES',
  intro:
    'Our business documentation reflects our commitment to transparency and professional business practices.',
  gstCertificate: {
    pdfUrl: '/documents/rexon-gst-registration-certificate.pdf',
    downloadFilename: 'REXON-GST-Registration-Certificate-27AAECO6612K1Z9.pdf',
    sectionHeading: 'GST REGISTRATION CERTIFICATE',
    formTitle: 'Government of India — Form GST REG-06 [See Rule 10(1)]',
    shortDescription:
      'Official system-generated, digitally signed Goods and Services Tax Registration Certificate displaying verified registration details, principal place of business, and statutory annexures.',
    totalPages: 3,
    pageLabels: [
      { pageNumber: 1, label: 'Page 1 — Form GST REG-06 (Registration Certificate)' },
      { pageNumber: 2, label: 'Page 2 — Annexure A (Additional Places of Business)' },
      { pageNumber: 3, label: 'Page 3 — Annexure B (Directors & Managerial Persons)' },
    ],
    visibleDetails: [
      {
        label: 'Registration Number (GSTIN)',
        value: '27AAECO6612K1Z9',
        mono: true,
      },
      {
        label: 'Legal Name',
        value: 'OPTIMUS INNOVATIONS IND PRIVATE LIMITED',
      },
      {
        label: 'Trade Name',
        value: 'OPTIMUS INNOVATIONS IND PRIVATE LIMITED',
      },
      {
        label: 'Constitution of Business',
        value: 'Private Limited Company',
      },
      {
        label: 'Type of Registration',
        value: 'Regular',
      },
      {
        label: 'Validity & Date of Issue',
        value: 'From 18/04/2025 (To: Not Applicable) • Issued 18/04/2025',
      },
      {
        label: 'Jurisdictional Office',
        value: 'MUMBAI (Centre — Superintendent)',
      },
      {
        label: 'Principal Place of Business',
        value:
          'Shop No 2, Ground floor, Sudarshan Villa, Plot No A-60, Sector 13, Near Maharashtra school, Kalamboli, Navi Mumbai, Raigad, Maharashtra - 410218',
      },
    ],
    directorsNote: '3 Directors listed in Annexure B (State of Residence: Maharashtra)',
    footnote:
      'System generated digitally signed Registration Certificate issued on 18/04/2025 (Page 1, Annexure A & Annexure B).',
  },
};
