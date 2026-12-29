export function parsePaymentDetail(blob) {
  if (!blob) return [];
  const lines = blob.split('\n').map(l => l.trim()).filter(Boolean);
  const fields = [];
  for (const line of lines) {
    const parts = line.split(':');
    if (parts.length >= 2 && !/^https?:\/\//i.test(line)) {
      const label = parts[0].trim();
      const value = parts.slice(1).join(':').trim();
      fields.push({ label, value });
    } else {
      fields.push({ label: 'Detail', value: line });
    }
  }
  return fields;
}

export function money(amount) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD'
  }).format(amount || 0);
}
