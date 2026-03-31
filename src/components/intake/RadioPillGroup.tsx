import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { cn } from '@/lib/utils';

interface RadioPillGroupProps {
  id: string;
  options: string[];
  className?: string;
}

export const RadioPillGroup: React.FC<RadioPillGroupProps> = ({ id, options, className }) => {
  const { data, setField } = useIntakeForm();
  const selected = data[id] as string | undefined;

  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => setField(id, opt)}
          className={cn(
            "px-4 py-2.5 border-[1.5px] border-border-strong bg-card text-xs font-medium text-ink-soft tracking-wide whitespace-nowrap transition-all cursor-pointer hover:border-accent hover:text-ink",
            selected === opt && "bg-primary border-primary text-primary-foreground"
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
};
