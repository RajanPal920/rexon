import gstCertificateAiImg from '../assets/images/gst-certificate-ai.webp';

/**
 * Verified statutory & compliance certificate metadata sourced verbatim
 * from Page 1 of the official PDF documents in /public/documents/.
 */
const GST_CERTIFICATE = {
  id: 'gst',
  tabLabel: 'GST Registration',
  shortTag: 'FORM GST REG-06',
  imageUrl: gstCertificateAiImg,
  downloadFilename: 'REXON-GST-Registration-Certificate-27AAECO6612K1Z9.webp',
  sectionHeading: 'GST REGISTRATION CERTIFICATE',
  formTitle: 'Government of India — Form GST REG-06 [See Rule 10(1)]',
  shortDescription:
    'Official system-generated, digitally signed Goods and Services Tax Registration Certificate displaying verified registration details and principal place of business.',
  previewLabel: 'Form GST REG-06 — Registration Certificate (Page 1)',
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
  footnote:
    'System generated digitally signed Registration Certificate issued on 18/04/2025 by the jurisdictional authority.',
};

const ISO_CERTIFICATE = {
  id: 'iso-9001',
  tabLabel: 'ISO 9001:2015',
  shortTag: 'ISO 9001:2015 QMS',
  pdfUrl:
    '/documents/rexon-OPTIMUS-INNOVATIONS-IND-PRIVATE-LIMITEDFINAL-certificate.pdf',
  downloadFilename: 'REXON-ISO-9001-2015-Certificate-25ZGZO02521Q.pdf',
  sectionHeading: 'ISO 9001:2015 CERTIFICATE OF REGISTRATION',
  formTitle: 'International Quality Certification Services UK Ltd (IQCS)',
  shortDescription:
    'Quality Management System Certificate of Registration assessing compliance with ISO 9001:2015 for marine & industrial solutions and business consultancy services.',
  previewLabel: 'ISO 9001:2015 — Certificate of Registration (Page 1)',
  visibleDetails: [
    {
      label: 'Certificate Number',
      value: '25ZGZO02521Q',
      mono: true,
    },
    {
      label: 'Standard',
      value: 'ISO 9001:2015 (Quality Management System)',
    },
    {
      label: 'Organization Name',
      value: 'OPTIMUS INNOVATIONS IND PRIVATE LIMITED',
    },
    {
      label: 'Registered Scope',
      value: 'Marine & industrial solutions and business consultancy services',
    },
    {
      label: 'Certification Body',
      value: 'International Quality Certification Services UK Ltd (IQCS)',
    },
    {
      label: 'Issued & Expiry Dates',
      value: 'Issued: 08/04/2025 • Expiry: 07/04/2028',
    },
    {
      label: 'Surveillance Schedule',
      value: '1st Surveillance: 07/04/2026 • 2nd Surveillance: 07/04/2027',
    },
    {
      label: 'Registered Address',
      value:
        'Shop No 2 Sudarshan Villa, Plot A60 Sector 13, Kalamboli Node, Panvel, Raigarh (MH) - 410218, Maharashtra, India',
    },
  ],
  footnote:
    'Authenticity verifiable at www.ukacert.co.uk / www.iqcscert.co.uk. Subject to surveillance and renewal audits.',
};

const IEC_CERTIFICATE = {
  id: 'iec',
  tabLabel: 'IEC (Import-Export)',
  shortTag: 'DGFT IEC',
  pdfUrl: '/documents/rexon-OfIEC-certificate.pdf',
  downloadFilename: 'REXON-IEC-Certificate-AAECO6612K.pdf',
  sectionHeading: 'IMPORTER-EXPORTER CODE (IEC) CERTIFICATE',
  formTitle:
    'Ministry of Commerce and Industry — Directorate General of Foreign Trade (DGFT)',
  shortDescription:
    'Official Importer-Exporter Code (IEC) issued by the Office of the Additional Director General of Foreign Trade, Mumbai.',
  previewLabel: 'DGFT Importer-Exporter Code Certificate (Page 1)',
  visibleDetails: [
    {
      label: 'IEC / PAN Number',
      value: 'AAECO6612K',
      mono: true,
    },
    {
      label: 'Firm Name',
      value: 'OPTIMUS INNOVATIONS IND PRIVATE LIMITED',
    },
    {
      label: 'Nature of Concern',
      value: 'Private Limited',
    },
    {
      label: 'Issuing Authority',
      value: 'Additional Director General of Foreign Trade, Mumbai',
    },
    {
      label: 'Date of Issue',
      value: '08/04/2025 (Last Modified: 08/04/2025)',
    },
    {
      label: 'File Number',
      value: 'MUMIECPAPPLY00003638AM26',
      mono: true,
    },
    {
      label: 'Registered Address',
      value:
        'Shop No 2 Sudarshan Villa, Plot A60, Sector 13, Kalamboli Node, Panvel, Raigad, Maharashtra - 410218',
    },
  ],
  footnote:
    'System-generated DGFT certificate. Authenticity and updated particulars can be checked online at https://dgft.gov.in.',
};

const UDYAM_CERTIFICATE = {
  id: 'udyam',
  tabLabel: 'Udyam (MSME)',
  shortTag: 'UDYAM MSME',
  pdfUrl: '/documents/rexon-Udyam-certificate.pdf',
  downloadFilename: 'REXON-Udyam-Registration-Certificate-UDYAM-MH-27-0196588.pdf',
  sectionHeading: 'UDYAM REGISTRATION CERTIFICATE (MSME)',
  formTitle: 'Ministry of Micro, Small and Medium Enterprises — Government of India',
  shortDescription:
    'Official Udyam Registration Certificate issued by the Ministry of MSME confirming enterprise classification and registered trading activity.',
  previewLabel: 'Udyam Registration Certificate (Page 1)',
  visibleDetails: [
    {
      label: 'Udyam Registration Number',
      value: 'UDYAM-MH-27-0196588',
      mono: true,
    },
    {
      label: 'Name of Enterprise',
      value: 'OPTIMUS INNOVATIONS IND PRIVATE LIMITED',
    },
    {
      label: 'Enterprise Type',
      value: 'Micro (Classification Year: 2025-26)',
    },
    {
      label: 'Major Activity',
      value: 'Trading (NIC 47190 — Retail & Non-Specialized Trade)',
    },
    {
      label: 'Date of Incorporation',
      value: '24/03/2025',
    },
    {
      label: 'Date of Udyam Registration',
      value: '08/04/2025 (Commencement: 07/04/2025)',
    },
    {
      label: 'Official Address',
      value:
        'Shop No 02, Plot A60, Sudarshan Villa, Sector 13, Roadpali, Kalamboli Node, Raigad, Maharashtra - 410218',
    },
  ],
  footnote:
    'Computer-generated Udyam Registration Certificate issued under the Ministry of MSME classification.',
};

export const CERTIFICATES_PAGE_DATA = {
  breadcrumbLabel: 'Certificates',
  eyebrow: 'COMPLIANCE & REGISTRATION',
  headingAccent: 'OUR',
  headingMain: 'CERTIFICATES',
  intro:
    'Our business documentation reflects our commitment to transparency and professional business practices.',
  gstCertificate: GST_CERTIFICATE,
  certificates: [
    GST_CERTIFICATE,
    ISO_CERTIFICATE,
    IEC_CERTIFICATE,
    UDYAM_CERTIFICATE,
  ],
};
