import React, { createContext, useContext, useState, useCallback } from 'react';

export interface FormData {
  [key: string]: string | string[] | number | undefined;
}

interface IntakeFormContextType {
  data: FormData;
  setField: (key: string, value: string | string[] | number | undefined) => void;
  toggleArrayField: (key: string, value: string) => void;
  currentSection: number;
  goTo: (section: number) => void;
  totalSections: number;
}

const IntakeFormContext = createContext<IntakeFormContextType | null>(null);

export const useIntakeForm = () => {
  const ctx = useContext(IntakeFormContext);
  if (!ctx) throw new Error('useIntakeForm must be used within IntakeFormProvider');
  return ctx;
};

export const STEPS = [
  { n: 1, label: 'Client Profile' },
  { n: 2, label: 'Family' },
  { n: 3, label: 'Objectives' },
  { n: 4, label: 'Structure' },
  { n: 5, label: 'Assets' },
  { n: 6, label: 'Liability' },
  { n: 7, label: 'Tax Strategy' },
  { n: 8, label: 'Trust Design' },
  { n: 9, label: 'Provisions' },
  { n: 10, label: 'Insurance' },
  { n: 11, label: 'Entities' },
  { n: 12, label: 'Engagement' },
  { n: 13, label: 'Final' },
];

export const IntakeFormProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<FormData>({});
  const [currentSection, setCurrentSection] = useState(1);

  const setField = useCallback((key: string, value: string | string[] | number | undefined) => {
    setData(prev => ({ ...prev, [key]: value }));
  }, []);

  const toggleArrayField = useCallback((key: string, value: string) => {
    setData(prev => {
      const current = (prev[key] as string[]) || [];
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  }, []);

  const goTo = useCallback((section: number) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <IntakeFormContext.Provider value={{ data, setField, toggleArrayField, currentSection, goTo, totalSections: 13 }}>
      {children}
    </IntakeFormContext.Provider>
  );
};
