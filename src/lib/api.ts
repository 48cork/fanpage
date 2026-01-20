import { z } from 'zod';
import { contactSchema } from '../../../shared/schemas';

export const contactFormSchema = contactSchema;

export type ContactFormData = z.infer<typeof contactFormSchema>;

export async function submitContact(data: ContactFormData) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit contact form');
  }

  return response.json();
}
