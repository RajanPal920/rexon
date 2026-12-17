/**
 * Centralized RFQ & website enquiry service.
 * Submits all enquiries to /api/enquiry for server-side validation,
 * spam protection, and simultaneous delivery to Sales@rexonglobal.in
 * and Management@rexonglobal.in.
 */

export const SALES_ENQUIRY_EMAIL = 'Sales@rexonglobal.in';
export const MANAGEMENT_ENQUIRY_EMAIL = 'Management@rexonglobal.in';

export async function submitRFQ(payload) {
  const sanitized = {
    contactName: (payload.contactName || '').trim(),
    companyName: (payload.companyName || '').trim(),
    email: (payload.email || '').trim(),
    phoneOrWhatsapp: (payload.phoneOrWhatsapp || '').trim(),
    country: (payload.country || '').trim(),
    productCategory: payload.productCategory || '',
    productName: (payload.productName || '').trim(),
    partNumberOrModel: (payload.partNumberOrModel || '').trim(),
    specification: (payload.specification || '').trim(),
    quantityAndUnit: (payload.quantityAndUnit || '').trim(),
    deliveryLocation: (payload.deliveryLocation || '').trim(),
    equipmentDetails: (payload.equipmentDetails || '').trim(),
    additionalNotes: (payload.additionalNotes || '').trim(),
    attachmentName: payload.attachmentName || '',
    sourcePage: payload.sourcePage || 'website',
    pageUrl:
      payload.pageUrl ||
      (typeof window !== 'undefined' ? window.location.href : ''),
    website: payload.website || '',
  };

  const response = await fetch('/api/enquiry', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(sanitized),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || !data?.delivered) {
    throw new Error(
      data?.error ||
        `Unable to send your enquiry right now (HTTP ${response.status}). Please try again or contact ${SALES_ENQUIRY_EMAIL}.`
    );
  }

  return {
    delivered: true,
    recipients: data.recipients || [SALES_ENQUIRY_EMAIL, MANAGEMENT_ENQUIRY_EMAIL],
    subject: data.subject || '',
    messageId: data.messageId || '',
    payload: sanitized,
    message:
      data.message ||
      `Your enquiry has been delivered to ${SALES_ENQUIRY_EMAIL} and ${MANAGEMENT_ENQUIRY_EMAIL}.`,
  };
}
