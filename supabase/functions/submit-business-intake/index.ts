import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.25.76';
import { BUSINESS_SECTIONS } from '../_shared/business-trust-fields.ts';

const response = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
const fieldRules: Record<string, z.ZodTypeAny> = {};
for (const f of BUSINESS_SECTIONS.flatMap(s => s.fields)) {
  let rule: z.ZodTypeAny = f.kind === 'multi' ? z.array(z.enum(f.options as [string, ...string[]])).max(12) : z.string().trim().max(f.kind === 'textarea' ? 1500 : 255);
  if (f.required) rule = f.kind === 'multi' ? (rule as z.ZodArray<z.ZodTypeAny>).min(1) : (rule as z.ZodString).min(1);
  if (f.kind === 'email') rule = f.required ? z.string().trim().email().max(255) : z.union([z.string().trim().email().max(255), z.literal('')]);
  if (f.kind === 'tel') rule = z.string().trim().min(7).max(30).regex(/^[+\d() .-]+$/);
  if (f.kind === 'url') rule = z.union([z.string().url().max(255).refine(v => /^https?:\/\//.test(v)), z.literal('')]);
  if (f.kind === 'select') rule = f.required ? z.enum(f.options as [string, ...string[]]) : z.union([z.enum(f.options as [string, ...string[]]), z.literal('')]);
  if (f.key === 'einLastFour') rule = z.string().regex(/^(\d{4})?$/);
  fieldRules[f.key] = f.required ? rule : rule.optional();
}
const Business = z.object({ ...fieldRules, intakeType: z.literal('business_trust'), safeDataAcknowledged: z.literal(true), noEngagementAcknowledged: z.literal(true) }).strict();
const Guide = z.object({ intakeType: z.literal('business_trust_guide'), fullName: z.string().trim().min(1).max(100), email: z.string().trim().email().max(255) }).strict();
const Body = z.object({ submissionId: z.string().uuid(), answers: z.union([Business, Guide]) }).strict();

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return response({ error: 'POST required' }, 405);
  try {
    const parsed = Body.safeParse(await req.json());
    if (!parsed.success) return response({ error: 'Invalid intake answers', fields: parsed.error.flatten() }, 400);
    const { submissionId, answers } = parsed.data;
    const url = Deno.env.get('SUPABASE_URL'); const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return response({ error: 'Service unavailable' }, 503);
    const db = createClient(url, key);
    const a = answers as Record<string, unknown>;
    const string = (name: string) => typeof a[name] === 'string' && a[name] ? String(a[name]) : null;
    const { error } = await db.from('intake_submissions').insert({ id: submissionId, client_name: answers.fullName, client_email: answers.email, client_phone: string('phone'), client_state: string('stateOfResidence'), referring_advisor_name: string('referringAdvisorName'), referring_advisor_email: string('referringAdvisorEmail'), form_responses: answers });
    if (error?.code === '23505') return response({ saved: true, duplicate: true });
    if (error) return response({ error: 'Unable to save intake' }, 500);
    const warnings: string[] = [];
    const invoke = async (fn: string, body: Record<string, unknown>) => {
      try {
        const { data, error: invokeError } = await db.functions.invoke(fn, { body });
        if (invokeError || data?.skipped || data?.success === false) warnings.push(fn);
      } catch { warnings.push(fn); }
    };
    if (answers.intakeType === 'business_trust_guide') {
      await invoke('send-transactional-email', { templateName: 'business-trust-guide', submissionId, idempotencyKey: `guide-${submissionId}` });
    } else {
      await invoke('send-transactional-email', { templateName: 'intake-notification', submissionId, notificationTarget: 'primary', idempotencyKey: `business-primary-${submissionId}` });
      if (string('referringAdvisorEmail') && string('referringAdvisorEmail')?.toLowerCase() !== 'lavonne@b3xwiser.com') await invoke('send-transactional-email', { templateName: 'intake-notification', submissionId, notificationTarget: 'referral', idempotencyKey: `business-referral-${submissionId}` });
      await invoke('sync-notion-crm', { submissionId });
    }
    return response({ saved: true, warnings });
  } catch { return response({ error: 'Invalid request' }, 400); }
});