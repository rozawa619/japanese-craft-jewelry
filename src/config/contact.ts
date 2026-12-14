// Only enter the operator's dedicated Gmail address after explicit public-use
// confirmation. Never derive it from a login, Git identity or environment.
const approvedGmail: string = 'soracraftdiary@gmail.com';

export function dedicatedContact(address: string) {
  // A single plain Gmail mailbox, no aliases, recipients or mail headers.
  if (!/^[a-z0-9]+(?:\.[a-z0-9]+)*@gmail\.com$/.test(address)) return null;
  const length = address.split('@')[0].replaceAll('.', '').length;
  return length >= 6 && length <= 30 ? { address, href: 'mailto:' + address } : null;
}

export const contact = dedicatedContact(approvedGmail);
