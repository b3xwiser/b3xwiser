import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { cn } from '@/lib/utils';

interface NavRowProps {
  onNext?: () => void;
  onBack?: () => void;
  isLast?: boolean;
  onSubmit?: () => void;
}

export const NavRow: React.FC<NavRowProps> = ({ onNext, onBack, isLast, onSubmit }) => {
  const { currentSection, totalSections } = useIntakeForm();

  return (
    <div className="flex items-center justify-between mt-14 pt-7 border-t border-border">
      {onBack ? (
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 py-3 px-6 border-[1.5px] border-border-strong bg-transparent font-sans text-[11.5px] font-semibold tracking-[0.1em] uppercase text-ink-muted cursor-pointer transition-all hover:border-ink-muted hover:text-ink">
          ← Back
        </button>
      ) : <div />}
      <span className="text-[10.5px] text-ink-muted tracking-wider">
        <strong className="text-primary">{currentSection}</strong> of {totalSections}
      </span>
      {isLast ? (
        <button type="button" onClick={onSubmit} className="inline-flex items-center gap-2.5 py-3.5 px-10 bg-accent border-none font-sans text-xs font-bold tracking-[0.16em] uppercase text-accent-foreground cursor-pointer transition-all hover:bg-accent-light">
          Submit Intake ✦
        </button>
      ) : (
        <button type="button" onClick={onNext} className="inline-flex items-center gap-2.5 py-3.5 px-9 bg-primary border-none font-sans text-xs font-bold tracking-[0.16em] uppercase text-primary-foreground cursor-pointer transition-all hover:bg-primary-light">
          Continue <span className="text-base">→</span>
        </button>
      )}
    </div>
  );
};
