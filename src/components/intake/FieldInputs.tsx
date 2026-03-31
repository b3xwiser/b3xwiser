import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';

interface FieldInputProps {
  id: string;
  type?: 'text' | 'email' | 'tel' | 'number';
  placeholder?: string;
  isMoney?: boolean;
}

export const FieldInput: React.FC<FieldInputProps> = ({ id, type = 'text', placeholder, isMoney }) => {
  const { data, setField } = useIntakeForm();
  const value = (data[id] as string) || '';

  return (
    <div className={isMoney ? "relative" : undefined}>
      {isMoney && (
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] text-ink-muted font-semibold pointer-events-none">$</span>
      )}
      <input
        type={type}
        value={value}
        onChange={e => setField(id, e.target.value)}
        placeholder={placeholder}
        className="w-full bg-card border border-border-strong py-3 px-4 font-sans text-[13px] text-ink outline-none transition-all focus:border-accent focus:ring-[3px] focus:ring-accent/10"
        style={isMoney ? { paddingLeft: '28px' } : undefined}
      />
    </div>
  );
};

interface FieldSelectProps {
  id: string;
  options: string[];
  placeholder?: string;
}

export const FieldSelect: React.FC<FieldSelectProps> = ({ id, options, placeholder }) => {
  const { data, setField } = useIntakeForm();
  const value = (data[id] as string) || '';

  return (
    <select
      value={value}
      onChange={e => setField(id, e.target.value)}
      className="w-full bg-card border border-border-strong py-3 px-4 pr-9 font-sans text-[13px] text-ink outline-none transition-all focus:border-accent focus:ring-[3px] focus:ring-accent/10 cursor-pointer appearance-none"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23006039' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 14px center',
      }}
    >
      <option value="">{placeholder || 'Select...'}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  );
};

interface FieldTextareaProps {
  id: string;
  placeholder?: string;
  rows?: number;
}

export const FieldTextarea: React.FC<FieldTextareaProps> = ({ id, placeholder, rows = 4 }) => {
  const { data, setField } = useIntakeForm();
  const value = (data[id] as string) || '';

  return (
    <textarea
      value={value}
      onChange={e => setField(id, e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full bg-card border border-border-strong py-3 px-4 font-sans text-[13px] text-ink outline-none transition-all focus:border-accent focus:ring-[3px] focus:ring-accent/10 resize-y min-h-[100px] leading-relaxed"
    />
  );
};
