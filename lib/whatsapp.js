import { SITE } from '@/src/config/site';

export function customerWaLink(message) {
  const phone = SITE.whatsapp;
  const encoded = encodeURIComponent(`Hi The Tattoo House, ${message}`);
  return `https://wa.me/${phone}?text=${encoded}`;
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
  return `Hi The Tattoo House, I would like to place order ${order.id} for total ${order.totalFormatted}. Customer: ${order.name} (${order.email}, ${order.phone}).`;
}
