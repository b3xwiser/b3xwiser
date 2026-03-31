import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldTextarea } from './FieldInputs';
import { CardCheckGroup } from './CardCheckGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { NavRow } from './NavRow';

export const Section3: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 03 — Intent" title="Strategic Objectives" desc="Your goals determine the structure. Be specific — vague objectives produce generic outcomes.">
      <FieldGroup label="Select your top priorities — up to 4">
        <CardCheckGroup id="priorities" items={[
          { icon: '🛡️', name: 'Asset Protection', desc: 'Shield wealth from creditors, judgments, and lawsuits' },
          { icon: '🔒', name: 'Privacy & Anonymity', desc: 'Remove your name from public ownership records' },
          { icon: '📉', name: 'Tax Reduction', desc: 'Income tax, capital gains, and estate tax minimization' },
          { icon: '📜', name: 'Estate Planning', desc: 'Directives, powers of attorney, and orderly succession' },
          { icon: '🏛️', name: 'Multi-Gen Legacy', desc: 'Dynasty trusts, family governance, generational transfers' },
          { icon: '💹', name: 'Capital Raising', desc: 'Fund formation, deal structuring, investor agreements' },
          { icon: '❤️', name: 'Charitable Planning', desc: 'DAF, CRT, CLT, private foundation strategy' },
          { icon: '🏗️', name: 'Business Succession', desc: 'Buy-sell agreements, exit planning, ownership transfer' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Primary Goal — in your own words" required>
        <FieldTextarea id="primaryGoal" placeholder="What is the single most important outcome you need this structure to achieve?" />
      </FieldGroup>
      <FieldGroup label="What is driving this engagement right now?">
        <CheckboxGroup id="engagementDrivers" items={[
          { label: 'Pending business sale or exit' },
          { label: 'Major real estate transaction' },
          { label: 'New lawsuit or legal threat' },
          { label: 'Recent marriage, divorce, or death in family' },
          { label: 'Approaching estate tax thresholds' },
          { label: 'Proactive planning — no immediate trigger' },
          { label: 'Prior structure failed or needs overhaul' },
        ]} />
      </FieldGroup>
      <FieldGroup label="What would success look like in 12 months?">
        <FieldTextarea id="successIn12Mo" placeholder="Describe the outcome — structural, financial, or personal" />
      </FieldGroup>
      <NavRow onBack={() => goTo(2)} onNext={() => goTo(4)} />
    </SectionWrapper>
  );
};
