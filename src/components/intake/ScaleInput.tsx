import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { cn } from '@/lib/utils';

interface ScaleItem {
  value: number;
  label: string;
}

interface ScaleInputProps {
  id: string;
  items: ScaleItem[];
}

export const ScaleInput: React.FC<ScaleInputProps> = ({ id, items }) => {
  const { data, setField } = useIntakeForm();
  const selected = data[id] as number | undefined;

  return (
    <div className="flex gap-0 w-full">
      {items.map((item, i) => (
        <button
          key={item.value}
          type="button"
          onClick={() => setField(id, item.value)}
          className={cn(
            "flex-1 py-3 px-2 text-center border-[1.5px] border-border-strong bg-card text-[11px] font-semibold text-ink-muted cursor-pointer transition-all",
            i > 0 && "border-l-0",
            selected === item.value && "bg-primary text-primary-foreground border-primary"
          )}
        >
          {item.value}
          <span className="block text-[9.5px] font-normal mt-0.5 opacity-80">{item.label}</span>
        </button>
      ))}
    </div>
  );
};
