import { STORE_CONFIG } from '../config/storeConfig';

/**
 * Formats a number as Indian Rupees (e.g., 1850 -> "₹1,850")
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Returns true ONLY if storeConfig.whatsappNumber has been replaced
 * with a real numeric phone number (10-15 digits, no placeholder X).
 */
export function isWhatsAppConfigured() {
  const raw = String(STORE_CONFIG.whatsappNumber || '').trim();
  if (!raw || /x/i.test(raw)) return false;
  const digits = raw.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Cleans the configured WhatsApp number into wa.me-ready digits.
 */
export function getCleanWhatsAppDigits() {
  return String(STORE_CONFIG.whatsappNumber || '').replace(/\D/g, '');
}

/**
 * Builds a structured enquiry message for a single product.
 */
export function buildProductEnquiryMessage({
  productName,
  samplePrice,
  categoryLabel,
  sku,
  quantity = 1,
  customerNote = '',
  customerName = '',
}) {
  const lines = [
    `Hello ${STORE_CONFIG.brandName},`,
    '',
    'I would like to enquire about the following product:',
    `• Product: ${productName}`,
  ];

  if (sku) lines.push(`• Reference Code: ${sku}`);
  if (categoryLabel) lines.push(`• Category: ${categoryLabel}`);
  lines.push(`• Displayed Sample Price: ${formatINR(samplePrice)} (sample price)`);
  lines.push(`• Quantity Interested: ${quantity}`);

  if (customerName.trim()) {
    lines.push(`• My Name: ${customerName.trim()}`);
  }

  lines.push('');
  lines.push(
    customerNote.trim()
      ? `Enquiry: ${customerNote.trim()}`
      : 'Enquiry: Please share the current price, availability, and ordering details.'
  );

  return lines.join('\n');
}

/**
 * Builds a combined WhatsApp message for multiple enquiry basket items.
 */
export function buildBasketEnquiryMessage({ items, customerNote = '', customerName = '' }) {
  const lines = [
    `Hello ${STORE_CONFIG.brandName},`,
    '',
    'I would like to enquire about the following items from your catalogue:',
    '',
  ];

  items.forEach((item, index) => {
    lines.push(
      `${index + 1}. ${item.name} (${item.sku}) — Qty: ${item.quantity} — Sample Price: ${formatINR(
        item.samplePrice
      )} each`
    );
  });

  const sampleSubtotal = items.reduce((sum, item) => sum + item.samplePrice * item.quantity, 0);
  lines.push('');
  lines.push(`Reference Sample Total: ${formatINR(sampleSubtotal)} (sample prices only — confirm actual total)`);

  if (customerName.trim()) {
    lines.push(`Customer Name: ${customerName.trim()}`);
  }

  lines.push('');
  lines.push(
    customerNote.trim()
      ? `Message: ${customerNote.trim()}`
      : 'Please share current prices, stock availability, and delivery/pickup details.'
  );

  return lines.join('\n');
}

/**
 * Builds a contact enquiry message from the Contact page form.
 */
export function buildGeneralContactMessage({ name, phone, subject, message }) {
  const lines = [
    `Hello ${STORE_CONFIG.brandName},`,
    '',
    `Name: ${name || '[Not provided]'}`,
    `Phone / WhatsApp: ${phone || '[Not provided]'}`,
    `Subject: ${subject || 'General Enquiry'}`,
    '',
    'Message:',
    message || '[No message entered]',
  ];
  return lines.join('\n');
}

/**
 * Returns a valid wa.me URL ONLY if a real number is configured.
 * Otherwise returns null so the UI never fakes a working link.
 */
export function getWhatsAppUrl(message) {
  if (!isWhatsAppConfigured()) return null;
  const digits = getCleanWhatsAppDigits();
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
