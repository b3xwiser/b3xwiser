import React from 'react';
import { useIntakeForm, STEPS } from '@/context/IntakeFormContext';
import { cn } from '@/lib/utils';

/** Fixed scheduler link: never append client data. */
export const THURSDAY_REVIEW_URL = 'https://hi.b3xwiser.com/schedule/6b1037fb7c322919a7f877e4';

export const IntakeHeader: React.FC = () => (
  <div className="intake-header-bg py-12 px-10 relative overflow-hidden">
    <div className="relative z-10 max-w-[900px] mx-auto">
      <div className="flex items-center gap-3.5 mb-7">
        <div className="w-11 h-11 border-2 border-accent flex items-center justify-center font-serif text-lg font-semibold text-accent tracking-wide flex-shrink-0">
          B³
        </div>
        <div>
          <div className="text-primary-foreground/90 text-[11px] font-semibold tracking-[0.18em] uppercase leading-relaxed">B3xWiser Inc.</div>
          <div className="text-accent text-[10px] font-normal tracking-[0.12em]">A 1st Class Group Company</div>
        </div>
      </div>
      <div className="text-primary-foreground/55 text-[11px] tracking-[0.2em] uppercase mb-5">Confidential Client Intake</div>
      <h1 className="font-serif text-[clamp(28px,4vw,46px)] font-light text-primary-foreground tracking-wide leading-tight mb-1.5">
        The Wealth Structure <em className="text-accent italic">Design™</em>
      </h1>
      <div className="h-4" />
      <div className="inline-block border-l-2 border-accent py-2.5 px-4 bg-accent/[0.08] text-[11.5px] text-primary-foreground/75 leading-relaxed italic max-w-[640px]">
        This is not a standard intake. Your answers are the blueprint. Every question here determines the architecture of your legal, tax, and financial structure — designed to protect, compound, and transfer your wealth across generations.
      </div>
    </div>
  </div>
);

export const ProgressBar: React.FC = () => {
  const { currentSection, goTo } = useIntakeForm();
  return (
    <div className="progress-bar-bg px-10 sticky top-0 z-50 shadow-lg">
      <div className="max-w-[900px] mx-auto flex items-center gap-0 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {STEPS.map((step, i) => (
          <React.Fragment key={step.n}>
            <button
              type="button"
              onClick={() => goTo(step.n)}
              className={cn(
                "flex-shrink-0 flex items-center gap-2 py-3.5 pr-4 cursor-pointer transition-opacity text-[10px] font-semibold tracking-[0.12em] uppercase text-primary-foreground/85 whitespace-nowrap",
                step.n === currentSection ? "opacity-100" : step.n < currentSection ? "opacity-70" : "opacity-45"
              )}
            >
              <div className={cn(
                "w-[22px] h-[22px] border-[1.5px] border-accent/40 rounded-full flex items-center justify-center text-[10px] text-primary-foreground/70 flex-shrink-0",
                step.n === currentSection && "bg-accent border-accent text-accent-foreground font-bold",
                step.n < currentSection && "bg-accent/30 border-accent text-accent"
              )}>
                {step.n}
              </div>
              {step.label}
            </button>
            {i < STEPS.length - 1 && <div className="w-5 h-px bg-accent/20 flex-shrink-0" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export const IntakeFooter: React.FC = () => (
  <div className="max-w-[900px] mx-auto px-10 pb-10 flex items-center justify-between border-t border-border pt-6">
    <div className="font-serif text-[13px] text-ink-muted tracking-wide">B³xWiser <span className="text-accent">×</span> 1st Class Group</div>
    <div className="flex items-center gap-4">
      <div className="text-[10px] text-ink-muted tracking-[0.1em] uppercase">Confidential · No engagement created by submission</div>
      <a href="/login" className="text-[10px] text-accent tracking-[0.1em] uppercase font-semibold hover:text-accent/80 transition-colors">
        Advisor Login
      </a>
    </div>
  </div>
);

export const ThankYou: React.FC = () => (
  <div className="animate-fade-in">
    <div className="pt-12 pb-8 border-b border-border mb-10">
      <div className="text-[10px] tracking-[0.25em] uppercase text-accent font-semibold mb-2.5">Intake Complete</div>
      <h2 className="font-serif text-[clamp(22px,3vw,34px)] font-normal text-primary-dark leading-tight">Your Architecture Is Being Designed</h2>
    </div>
    <div className="bg-primary-dark text-primary-foreground p-10 mt-10">
      <h2 className="font-serif text-[28px] font-light mb-1.5">Thank You for Your Trust</h2>
      <div className="gold-line my-4" />
      <p className="text-xs text-primary-foreground/60 leading-relaxed">Your Wealth Structure Design™ intake has been received. A member of the B3xWiser team will review your submissions and reach out within 2–3 business days to schedule your Design Session.</p>
      <a href={THURSDAY_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 py-3.5 px-8 bg-accent font-sans text-xs font-bold tracking-[0.16em] uppercase text-accent-foreground transition-all hover:bg-accent-light">
        Book your Thursday intake review →
      </a>
      <br /><br />
      <p className="text-primary-foreground/45 text-[11px] tracking-[0.1em] uppercase">B3xWiser Inc. · 848 Brickell Ave PH5 · Miami, FL 33131</p>
    </div>
    <div className="mt-8">
      <h3 className="font-serif text-[22px] text-primary-dark mb-3">Choose your intake review time</h3>
      <div className="relative w-full border border-border bg-card" style={{ height: 'min(900px, 85vh)', minHeight: 640 }}>
        <iframe
          src={THURSDAY_REVIEW_URL}
          title="B3xWiser Intake Review scheduler"
          className="absolute inset-0 w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>
      <p className="text-xs text-ink-muted mt-3">Scheduler not loading? <a href={THURSDAY_REVIEW_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline">Open it in a new tab</a>.</p>
    </div>
    <div className="py-10">
      <p className="text-xs text-ink-muted leading-relaxed">Questions? Contact your advisor directly or email <strong className="text-primary">concierge@b3xwiser.com</strong></p>
    </div>
  </div>
);
