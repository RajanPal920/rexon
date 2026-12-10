/**
 * Integration-ready RFQ submission handler matching Rexon Developer Guide Section 6.
 * No email or backend transmission occurs until the live API / sales email router is configured.
 */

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
    sourcePage: 'homepage',
    submittedAt: new Date().toISOString(),
  };

  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    delivered: false,
    mode: 'integration-ready-preview',
    payload: sanitized,
    message:
      'RFQ validated locally and structured for sales routing. Connect your backend API or email endpoint in src/services/enquiryService.js to dispatch live quotations.',
  };
}
