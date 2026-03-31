import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldSelect } from './FieldInputs';
import { CardCheckGroup } from './CardCheckGroup';
import { ScaleInput } from './ScaleInput';
import { NavRow } from './NavRow';

export const Section12: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 12 — Execution" title="Implementation & Engagement" desc="Your preferred pace and involvement level determines how we deploy your structure.">
      <FieldGroup label="Overall Structure Intent">
        <CardCheckGroup id="structureIntent" items={[
          { icon: '🛡️', name: 'Protect Existing Assets', desc: 'Secure and title what I have — no new activity planned' },
          { icon: '📈', name: 'Protect & Grow', desc: 'Structure for protection while actively deploying capital' },
          { icon: '🏛️', name: 'Full Family Office System', desc: 'Build complete architecture — entities, trusts, governance, legacy' },
        ]} multi={false} />
      </FieldGroup>
      <FieldGroup label="Implementation Style Preference">
        <CardCheckGroup id="implStyle" items={[
          { icon: '✅', name: 'Fully Done-For-You', desc: 'Prepare everything — I review and sign' },
          { icon: '🤝', name: 'Guided & Collaborative', desc: 'Walk me through decisions, I stay closely involved' },
          { icon: '📚', name: 'Education First', desc: 'I want to fully understand before committing to any structure' },
        ]} multi={false} />
      </FieldGroup>
      <FieldGroup label="Urgency Level">
        <ScaleInput id="urgencyLevel" items={[
          { value: 1, label: 'No Rush' },{ value: 2, label: 'Within 6 mo' },{ value: 3, label: 'Within 90 days' },{ value: 4, label: 'Within 30 days' },{ value: 5, label: 'Urgent' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Budget Range for Initial Engagement">
        <FieldSelect id="budget" options={['Under $5,000','$5,000 – $15,000','$15,000 – $35,000','$35,000 – $75,000','$75,000+','Flexible based on scope']} placeholder="Select range..." />
      </FieldGroup>
      <FieldGroup label="How did you hear about B3xWiser?">
        <FieldSelect id="referralSource" options={['Referral from existing client','LinkedIn','Instagram / Social Media','Google Search','Podcast or Media','Professional Referral (Attorney / CPA)','Event or Conference','Other']} />
      </FieldGroup>
      <NavRow onBack={() => goTo(11)} onNext={() => goTo(13)} />
    </SectionWrapper>
  );
};
