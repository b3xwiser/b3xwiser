import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { cn } from '@/lib/utils';

interface CardCheckItem {
  icon: string;
  name: string;
  desc: string;
}

interface CardCheckGroupProps {
  id: string;
  items: CardCheckItem[];
  multi?: boolean;
}

export const CardCheckGroup: React.FC<CardCheckGroupProps> = ({ id, items, multi = true }) => {
  const { data, setField, toggleArrayField } = useIntakeForm();

  const selectedArr = (data[id] as string[]) || [];
  const selectedSingle = data[id] as string | undefined;

  const handleClick = (name: string) => {
    if (multi) {
      toggleArrayField(id, name);
    } else {
      setField(id, name);
    }
  };

  const isSelected = (name: string) => multi ? selectedArr.includes(name) : selectedSingle === name;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {items.map(item => (
        <button
          key={item.name}
          type="button"
          onClick={() => handleClick(item.name)}
          className={cn(
            "border-[1.5px] border-border-strong bg-card p-4 cursor-pointer transition-all text-left hover:border-accent",
            isSelected(item.name) && "border-primary bg-primary/5"
          )}
        >
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="text-lg">{item.icon}</span>
            <span className={cn("text-[13px] font-semibold text-ink", isSelected(item.name) && "text-primary")}>{item.name}</span>
          </div>
          <div className="text-[11px] text-ink-muted leading-relaxed">{item.desc}</div>
        </button>
      ))}
    </div>
  );
};
