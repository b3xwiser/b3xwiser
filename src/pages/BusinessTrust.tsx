import { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BusinessHeader, BusinessFooter } from '@/components/BusinessChrome';
import { BUSINESS_SECTIONS, businessSchema, SCHEDULER_URL, type BusinessField } from '@/lib/business-trust';
import { supabase } from '@/integrations/supabase/client';

export default function BusinessTrust() {
  const referral = useLocation().pathname === '/referral';
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[] | boolean>>({ intakeType: 'business_trust', ...(referral ? { referralSource: 'Advisor referral' } : {}) });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [notice, setNotice] = useState('');
  const requestId = useRef(crypto.randomUUID());
  const lock = useRef(false);
  const set = (key: string, value: string | string[] | boolean) => setAnswers(prev => ({ ...prev, [key]: value }));
  const validate = (final = false) => {
    const parsed = businessSchema.safeParse(answers);
    const visible = final ? null : new Set(BUSINESS_SECTIONS[step]?.fields.map(f => f.key) ?? []);
    const next: Record<string, string> = {};
    if (!parsed.success) for (const issue of parsed.error.issues) { const key = String(issue.path[0]); if (!visible || visible.has(key)) next[key] = issue.message; }
    setErrors(next);
    if (final && Object.keys(next).length) { const invalidStep = BUSINESS_SECTIONS.findIndex(s => s.fields.some(f => next[f.key])); if (invalidStep >= 0) setStep(invalidStep); }
    return !Object.keys(next).length;
  };
  const submit = async () => {
    if (lock.current || !validate(true)) return;
    lock.current = true; setBusy(true); setNotice('');
    try {
      const { data, error } = await supabase.functions.invoke('submit-business-intake', { body: { submissionId: requestId.current, answers } });
      if (error || !data?.saved) throw new Error('Unable to save your answers. Please try again.');
      setDone(true);
      if (data.warnings?.length) setNotice('Your answers are saved. Some follow-up notifications need attention from the B3xWiser team.');
      window.scrollTo({ top: 0 });
    } catch { setNotice('Unable to save your answers. Please try again.'); } finally { lock.current = false; setBusy(false); }
  };
  const renderField = (f: BusinessField) => {
    const value = answers[f.key];
    const cls = 'w-full border border-border-strong bg-card px-3 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-ring';
    return <div key={f.key} className={f.kind === 'textarea' || f.kind === 'multi' ? 'sm:col-span-2' : ''}>
      <label htmlFor={f.key} className="block text-sm font-medium mb-2">{f.label}{f.required && <span className="text-primary"> *</span>}</label>
      {f.kind === 'multi' ? <div role="group" aria-label={f.label} className="flex flex-wrap gap-2">{f.options?.map(opt => <label key={opt} className="flex items-center gap-2 border border-border px-3 py-2 bg-card text-sm"><input type="checkbox" checked={Array.isArray(value) && value.includes(opt)} onChange={e => set(f.key, e.target.checked ? [...(Array.isArray(value) ? value : []), opt] : (Array.isArray(value) ? value : []).filter(v => v !== opt))} />{opt}</label>)}</div>
      : f.kind === 'select' ? <select id={f.key} className={cls} value={typeof value === 'string' ? value : ''} onChange={e => set(f.key, e.target.value)} aria-invalid={!!errors[f.key]}><option value="">Select...</option>{f.options?.map(opt => <option key={opt}>{opt}</option>)}</select>
      : f.kind === 'textarea' ? <textarea id={f.key} className={cls} rows={3} maxLength={1500} value={typeof value === 'string' ? value : ''} onChange={e => set(f.key, e.target.value)} aria-invalid={!!errors[f.key]} />
      : <input id={f.key} type={f.kind || 'text'} className={cls} maxLength={f.key === 'einLastFour' ? 4 : 255} inputMode={f.key === 'einLastFour' ? 'numeric' : undefined} value={typeof value === 'string' ? value : ''} onChange={e => set(f.key, e.target.value)} aria-invalid={!!errors[f.key]} />}
      {f.hint && <p className="text-xs text-ink-muted mt-2">{f.hint}</p>}{errors[f.key] && <p role="alert" className="text-sm text-destructive mt-2">{errors[f.key]}</p>}
    </div>;
  };
  return <div className="min-h-screen bg-background"><BusinessHeader /><main className="max-w-3xl mx-auto px-6 py-10 sm:py-14">
    {done ? <div className="py-8"><Check className="text-primary w-10 h-10 mb-6" /><p className="text-xs uppercase tracking-wider text-primary">Intake received</p><h1 className="text-4xl font-serif mt-3">Your answers are received.</h1><p className="text-ink-muted text-sm leading-relaxed mt-5">Your answers have been received in the B3xWiser dashboard. You can now choose a time for a structure call.</p><Button asChild size="lg" className="mt-7"><a href={SCHEDULER_URL} target="_blank" rel="noopener noreferrer">Book the structure call <ExternalLink /></a></Button><p className="text-xs text-ink-muted mt-4">HoneyBook is used for inquiry and scheduling, not storage of your full intake.</p>{notice && <p role="status" className="text-sm mt-5 text-ink-muted">{notice}</p>}</div> : <>
      <p className="text-xs uppercase tracking-wider text-primary font-semibold">{referral ? 'Referral fast lane' : 'Business Trust Readiness'} · About 10 to 12 minutes</p><h1 className="font-serif text-4xl mt-3 text-primary-dark">Business-trust intake</h1><p className="text-xs leading-relaxed text-ink-muted mt-4">Do not include SSNs, full EINs, account numbers, passwords, identity documents or privileged narratives. No confidential uploads.</p>
      <div className="flex gap-1 mt-8" aria-label={`Step ${step + 1} of 9`}>{Array.from({length:9}, (_, i) => <div key={i} className={`h-1 flex-1 ${i <= step ? 'bg-primary' : 'bg-border'}`} />)}</div>
      <form noValidate onSubmit={e => {e.preventDefault(); if (step === 8) void submit(); else if (validate()) {setStep(step + 1); window.scrollTo({top:0});}}}>
        <div className="border-b border-border py-6 mb-6"><p className="text-xs text-ink-muted">Step {step + 1} / 9</p><h2 className="font-serif text-3xl text-primary-dark mt-1">{BUSINESS_SECTIONS[step]?.title || 'Review & acknowledgment'}</h2></div>
        {step < 8 ? <div className="grid sm:grid-cols-2 gap-6">{BUSINESS_SECTIONS[step].fields.map(renderField)}</div> : <div className="space-y-6"><div className="border-y border-border py-5"><p className="font-medium">{String(answers.fullName || '')}</p><p className="text-sm text-ink-muted">{String(answers.businessName || '')} · {String(answers.email || '')}</p><p className="text-sm mt-3">{String(answers.purposeSummary || '')}</p></div><label className="flex items-start gap-3 text-sm leading-relaxed"><input type="checkbox" className="mt-1" checked={answers.safeDataAcknowledged === true} onChange={e => set('safeDataAcknowledged', e.target.checked)} />I have not included SSNs, full EINs, account numbers, passwords, identity documents, confidential uploads or privileged narratives.</label><label className="flex items-start gap-3 text-sm leading-relaxed"><input type="checkbox" className="mt-1" checked={answers.noEngagementAcknowledged === true} onChange={e => set('noEngagementAcknowledged', e.target.checked)} />I understand that submission does not create a legal, tax, investment or advisory engagement. Services require a separate written agreement.</label>{Object.entries(errors).map(([key, value]) => <p role="alert" key={key} className="text-destructive text-sm">{value}</p>)}</div>}
        {notice && <p role="alert" className="text-sm mt-5 text-destructive">{notice}</p>}<div className="flex justify-between border-t border-border mt-8 pt-6"><Button type="button" variant="ghost" disabled={step === 0 || busy} onClick={() => {setStep(step - 1); setErrors({});}}><ArrowLeft /> Back</Button><Button type="submit" disabled={busy}>{busy ? 'Saving...' : step === 8 ? 'Submit intake' : 'Continue'}<ArrowRight /></Button></div>
      </form></>}
  </main><BusinessFooter /></div>;
}