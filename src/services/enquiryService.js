/**
 * Client-side RFQ enquiry formatter & mailto dispatcher routing all enquiries
 * directly to Sales@rexonglobal.in.
 */

export const SALES_ENQUIRY_EMAIL = 'Sales@rexonglobal.in';

export function buildSalesMailtoUrl(sanitized) {
  const subjectParts = [
    '[REXON Enquiry]',
    sanitized.productCategory,
    sanitized.productName ? `- ${sanitized.productName}` : '',
    `(${sanitized.companyName})`,
  ]
    .filter(Boolean)
    .join(' ');

  const lines = [
    'Hello REXON Sales Team,',
    '',
    'Please find my product / RFQ enquiry details below:',
    '',
    `Contact Name: ${sanitized.contactName}`,
    `Company Name: ${sanitized.companyName}`,
    `Email Address: ${sanitized.email || 'Not provided'}`,
    `Phone / WhatsApp: ${sanitized.phoneOrWhatsapp || 'Not provided'}`,
    `Product Category: ${sanitized.productCategory}`,
    `Product Name / Item: ${sanitized.productName || 'Not specified'}`,
    `Part Number / Make / Model: ${sanitized.partNumberOrModel || 'Not specified'}`,
    `Material / Size / Dimensions: ${sanitized.specification || 'Not specified'}`,
    `Quantity & Unit: ${sanitized.quantityAndUnit}`,
    `Delivery Location: ${sanitized.deliveryLocation || 'Not specified'}`,
    `Tank / Equipment Details: ${sanitized.equipmentDetails || 'Not specified'}`,
  ];

  if (sanitized.attachmentName) {
    lines.push(
      `Attachment Selected: ${sanitized.attachmentName} (Please attach this file manually to your email before sending)`
    );
  }

  if (sanitized.additionalNotes) {
    lines.push('', `Additional Notes / Compatibility: ${sanitized.additionalNotes}`);
  }

  lines.push('', `Submitted From: ${sanitized.sourcePage}`);

  const subject = encodeURIComponent(subjectParts);
  const body = encodeURIComponent(lines.join('\r\n'));

  return `mailto:${SALES_ENQUIRY_EMAIL}?subject=${subject}&body=${body}`;
}

export async function submitRFQ(payload) {
  const sanitized = {
    contactName: payload.contactName.trim(),
    companyName: payload.companyName.trim(),
    email: payload.email.trim(),
    phoneOrWhatsapp: payload.phoneOrWhatsapp.trim(),
    productCategory: payload.productCategory,
    productName: payload.productName.trim(),
    partNumberOrModel: payload.partNumberOrModel.trim(),
    specification: payload.specification.trim(),
    quantityAndUnit: payload.quantityAndUnit.trim(),
    deliveryLocation: payload.deliveryLocation.trim(),
    equipmentDetails: payload.equipmentDetails.trim(),
    additionalNotes: payload.additionalNotes.trim(),
    attachmentName: payload.attachmentName || '',
    sourcePage: payload.sourcePage || 'website',
    submittedAt: new Date().toISOString(),
  };

  const mailtoUrl = buildSalesMailtoUrl(sanitized);

  await new Promise((resolve) => setTimeout(resolve, 250));

  return {
    delivered: false,
    mode: 'mailto-client-dispatch',
    recipientEmail: SALES_ENQUIRY_EMAIL,
    mailtoUrl,
    payload: sanitized,
    message: `Your email client has been prepared with all enquiry details addressed to ${SALES_ENQUIRY_EMAIL}. If it did not open automatically, click the button below.`,
  };
}
