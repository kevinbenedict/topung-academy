import { client } from '../config/client';

/** WhatsApp link with the prefilled message from client.ts */
export function waLink(message: string = client.contact.whatsappMessage): string {
  return `https://wa.me/${client.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
