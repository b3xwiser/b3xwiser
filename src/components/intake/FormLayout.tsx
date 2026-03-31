import React from 'react';

interface FieldGroupProps {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

export const FieldGroup: React.FC<FieldGroupProps> = ({ label, required, hint, children }) => (
  <div className="mb-9">
    <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-primary mb-3 flex items-center gap-2">
      {label}
      {required && <span className="text-accent text-sm leading-none">*</span>}
      {hint && <span className="text-ink-muted text-[11px] font-normal tracking-normal normal-case ml-1 italic">{hint}</span>}
    </div>
    {children}
  </div>
);

interface SectionWrapperProps {
  tag: string;
  title: string;
  desc: string;
  children: React.ReactNode;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ tag, title, desc, children }) => (
  <div className="animate-fade-in">
    <div className="pt-12 pb-8 border-b border-border mb-10">
      <div className="text-[10px] tracking-[0.25em] uppercase text-accent font-semibold mb-2.5">{tag}</div>
      <h2 className="font-serif text-[clamp(22px,3vw,34px)] font-normal text-primary-dark leading-tight mb-3">{title}</h2>
      <p className="text-[12.5px] text-ink-muted leading-relaxed max-w-[580px]">{desc}</p>
    </div>
    {children}
  </div>
);

export const DividerLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="text-center text-[10px] tracking-[0.2em] uppercase text-accent font-semibold my-7 relative">
    <span className="relative z-10 bg-background px-4">{children}</span>
    <div className="absolute top-1/2 left-0 right-0 h-px bg-border -z-0" />
  </div>
);

export const InfoBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-primary/5 border-l-[3px] border-primary py-3.5 px-4 my-5 text-xs text-ink-soft leading-relaxed">
    {children}
  </div>
);

export const GoldAccent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-accent/[0.07] border border-border-strong py-4 px-5 my-5 text-xs text-ink-soft leading-relaxed">
    {children}
  </div>
);
