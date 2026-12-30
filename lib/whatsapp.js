import { SITE } from '@/src/config/site';

// Every customer WhatsApp link goes through here, so the site name is always the first line.
export function customerWaLink(message = 'Hi, I have a question.') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`*${SITE.name}*\n\n${message}`)}`;
}

export function adminWaLink(customerPhone, message) {
  const cleanPhone = customerPhone ? customerPhone.replace(/\D/g, '') : '';
  const encoded = encodeURIComponent(`*The Tattoo House*\n\n${message}`);
  if (cleanPhone) {
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }
  return `https://wa.me/${SITE.whatsapp}?text=${encoded}`;
}

export function orderWaText(order) {
  return `Hi, I would like to place order ${order.id} for total ${order.totalFormatted}. Customer: ${order.name} (${order.email}, ${order.phone}).`;
}
