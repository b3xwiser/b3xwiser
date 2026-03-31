import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { cn } from '@/lib/utils';

interface CheckItem {
  label: string;
  sublabel?: string;
}

interface CheckboxGroupProps {
  id: string;
  items: CheckItem[];
}

export const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ id, items }) => {
  const { data, toggleArrayField } = useIntakeForm();
  const selected = (data[id] as string[]) || [];

  return (
    <div className="flex flex-col gap-2.5">
      {items.map(item => {
        const checked = selected.includes(item.label);
        return (
          <button
            key={item.label}
            type="button"
            onClick={() => toggleArrayField(id, item.label)}
            className={cn("flex items-start gap-3 cursor-pointer text-left")}
          >
            <div className={cn(
              "w-[18px] h-[18px] border-[1.5px] border-border-strong bg-card flex-shrink-0 flex items-center justify-center mt-0.5 transition-all",
              checked && "bg-primary border-primary"
            )}>
              {checked && <span className="text-primary-foreground text-[11px]">✓</span>}
            </div>
            <div>
              <div className="text-[13px] text-ink-soft leading-relaxed" dangerouslySetInnerHTML={{ __html: item.label }} />
              {item.sublabel && <div className="text-[11px] text-ink-muted mt-0.5">{item.sublabel}</div>}
            </div>
          </button>
        );
      })}
    </div>
  );
};
