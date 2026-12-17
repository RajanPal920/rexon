import nodemailer from 'nodemailer';

const PRIMARY_RECIPIENT = 'Sales@rexonglobal.in';
const CC_RECIPIENT = 'Management@rexonglobal.in';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Lightweight per-instance sliding window rate limit for spam protection
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 6;
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function cleanStr(val, maxLen = 400) {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body);
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, {
      ok: false,
      delivered: false,
      error: 'Method not allowed.',
    });
  }

  const clientIp =
    cleanStr(req.headers['x-forwarded-for']?.split(',')[0], 64) ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      ok: false,
      delivered: false,
      error: 'Too many enquiries submitted. Please wait a minute and try again.',
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, {
      ok: false,
      delivered: false,
      error: 'Invalid JSON request payload.',
    });
  }

  // Honeypot spam trap — silently drop bot submissions without sending mail
  if (cleanStr(body.website, 120) || cleanStr(body._gotcha, 120)) {
    return sendJson(res, 400, {
      ok: false,
      delivered: false,
      error: 'Invalid form submission.',
    });
  }

  const data = {
    contactName: cleanStr(body.contactName, 140),
    companyName: cleanStr(body.companyName, 160),
    email: cleanStr(body.email, 160),
    phoneOrWhatsapp: cleanStr(body.phoneOrWhatsapp, 60),
    country: cleanStr(body.country, 100),
    productCategory: cleanStr(body.productCategory, 140),
    productName: cleanStr(body.productName, 180),
    partNumberOrModel: cleanStr(body.partNumberOrModel, 140),
    specification: cleanStr(body.specification, 200),
    quantityAndUnit: cleanStr(body.quantityAndUnit, 100),
    deliveryLocation: cleanStr(body.deliveryLocation, 160),
    equipmentDetails: cleanStr(body.equipmentDetails, 240),
    additionalNotes: cleanStr(body.additionalNotes, 2000),
    attachmentName: cleanStr(body.attachmentName, 180),
    sourcePage: cleanStr(body.sourcePage, 120) || 'website',
    pageUrl: cleanStr(body.pageUrl, 500),
    submittedAt: new Date().toISOString(),
  };

  if (!data.contactName || !data.companyName || !data.email || !data.phoneOrWhatsapp) {
    return sendJson(res, 400, {
      ok: false,
      delivered: false,
      error: 'Full Name, Company Name, Email Address, and Phone Number are required.',
    });
  }

  if (!EMAIL_RE.test(data.email)) {
    return sendJson(res, 400, {
      ok: false,
      delivered: false,
      error: 'Please enter a valid Email Address.',
    });
  }

  if (!data.country || !data.quantityAndUnit) {
    return sendJson(res, 400, {
      ok: false,
      delivered: false,
      error: 'Country and Required Quantity are required.',
    });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure =
    process.env.SMTP_SECURE === 'true' || smtpPort === 465;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    return sendJson(res, 503, {
      ok: false,
      delivered: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Server email delivery is not configured yet. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS environment variables.',
    });
  }

  const toEmail = process.env.ENQUIRY_TO_EMAIL || PRIMARY_RECIPIENT;
  const ccEmail = process.env.ENQUIRY_CC_EMAIL || CC_RECIPIENT;
  const fromEmail =
    process.env.SMTP_FROM || `"REXON Website Enquiries" <${smtpUser}>`;

  const isContactEnquiry =
    data.sourcePage === 'contact-page' || data.sourcePage === 'contact-modal';
  const productSubjectLabel =
    data.productName || data.productCategory || 'ISO Tank Spares';
  const subject = isContactEnquiry
    ? 'New Website Inquiry – Rexon Global'
    : `New Product Inquiry – ${productSubjectLabel} – Rexon Global`;

  const rows = [
    ['Full Name', data.contactName],
    ['Company Name', data.companyName],
    ['Email Address', data.email],
    ['Phone Number', data.phoneOrWhatsapp],
    ['Country', data.country],
    ['Product Category', data.productCategory || 'Not specified'],
    ['Product Name', data.productName || 'Not specified'],
    ['Required Quantity', data.quantityAndUnit],
    ['Part Number / Model', data.partNumberOrModel || 'Not specified'],
    ['Material / Size', data.specification || 'Not specified'],
    ['Delivery Location', data.deliveryLocation || 'Not specified'],
    ['Tank / Equipment', data.equipmentDetails || 'Not specified'],
    ['Attachment Note', data.attachmentName || 'None'],
    ['Message / Requirements', data.additionalNotes || 'None'],
    ['Page URL', data.pageUrl || data.sourcePage],
    ['Submitted At (UTC)', data.submittedAt],
  ];

  const textBody = [
    'REXON GLOBAL — NEW WEBSITE ENQUIRY',
    '==================================',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join('\n');

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr>
          <td style="padding:10px 14px;border:1px solid #DCE5F0;background:#F5F8FC;font-weight:700;color:#123B68;width:210px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border:1px solid #DCE5F0;color:#142238;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:720px;margin:0 auto;color:#142238;">
      <div style="background:#052459;color:#FFFFFF;padding:18px 24px;border-bottom:4px solid #16865B;">
        <div style="font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6EE7B7;">REXON GLOBAL — B2B ENQUIRY DESK</div>
        <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(subject)}</h2>
      </div>
      <div style="padding:20px 24px;background:#FFFFFF;border:1px solid #DCE5F0;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${htmlRows}</table>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      cc: ccEmail,
      replyTo: data.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return sendJson(res, 200, {
      ok: true,
      delivered: true,
      recipients: [toEmail, ccEmail],
      subject,
      messageId: info.messageId,
      message: `Your enquiry has been sent to ${toEmail} and ${ccEmail}.`,
    });
  } catch (err) {
    console.error('[api/enquiry] Email delivery error:', err?.message || err);
    return sendJson(res, 502, {
      ok: false,
      delivered: false,
      error:
        'We could not deliver your enquiry at the moment. Please try again or contact Sales@rexonglobal.in.',
    });
  }
}
