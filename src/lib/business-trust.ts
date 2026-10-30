import { z } from 'zod';
import { BUSINESS_SECTIONS } from '../../supabase/functions/_shared/business-trust-fields';
export { BUSINESS_SECTIONS, SCHEDULER_URL, GUIDE_PATH, intakeLabel } from '../../supabase/functions/_shared/business-trust-fields';
export type { BusinessField } from '../../supabase/functions/_shared/business-trust-fields';

const optionalEmail = z.union([z.string().trim().email('Enter a valid email.').max(255), z.literal('')]).optional();
const fields: Record<string, z.ZodTypeAny> = {};
for (const field of BUSINESS_SECTIONS.flatMap(s => s.fields)) {
  let rule: z.ZodTypeAny = field.kind === 'multi'
    ? z.array(z.enum(field.options as [string, ...string[]])).max(12)
    : z.string().trim().max(field.kind === 'textarea' ? 1500 : 255);
  if (field.kind === 'multi' && field.required) rule = (rule as z.ZodArray<z.ZodTypeAny>).min(1, 'Select at least one purpose.');
  if (field.kind !== 'multi' && field.required) rule = (rule as z.ZodString).min(1, `${field.label} is required.`);
  if (field.kind === 'email') rule = field.required ? z.string().trim().email('Enter a valid email.').max(255) : optionalEmail;
  if (field.kind === 'tel') rule = z.string().trim().min(7, 'Enter a valid phone.').max(30).regex(/^[+\d() .-]+$/, 'Enter a valid phone.');
  if (field.kind === 'url') rule = z.union([z.string().url('Include a valid https:// or http:// website.').max(255).refine(v => /^https?:\/\//.test(v), 'Use http:// or https://.'), z.literal('')]);
  if (field.kind === 'select') rule = field.required ? z.enum(field.options as [string, ...string[]]) : z.union([z.enum(field.options as [string, ...string[]]), z.literal('')]);
  if (field.key === 'einLastFour') rule = z.string().regex(/^(\d{4})?$/, 'Enter only four digits, not a full EIN.');
  fields[field.key] = field.required ? rule : rule.optional();
}
export const businessSchema = z.object({ ...fields, intakeType: z.literal('business_trust'), safeDataAcknowledged: z.literal(true), noEngagementAcknowledged: z.literal(true) });
export const guideSchema = z.object({ intakeType: z.literal('business_trust_guide'), fullName: z.string().trim().min(1, 'First name is required.').max(100), email: z.string().trim().email('Enter a valid email.').max(255) });
export const csvCell = (value: unknown) => {
  const text = typeof value === 'object' && value !== null ? JSON.stringify(value) : String(value ?? '');
  return `"${(/^[=+@\-\t\r]/.test(text) ? "'" : '') + text.replace(/"/g, '""')}"`;
};