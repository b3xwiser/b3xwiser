import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup, GoldAccent } from './FormLayout';
import { FieldTextarea } from './FieldInputs';
import { NavRow } from './NavRow';

interface Section13Props {
  onSubmit: () => void;
}

export const Section13: React.FC<Section13Props> = ({ onSubmit }) => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 13 — Final Clarity" title="Concerns, Context & Closing" desc="The final layer. Anything not captured above that affects your structure — this is where it lives.">
      <FieldGroup label="What concerns you most right now?" required>
        <FieldTextarea id="topConcerns" placeholder="Be direct. Lawsuits, estate tax, business partner risk, family dynamics, privacy, tax bill — whatever keeps you up at night." rows={5} />
      </FieldGroup>
      <FieldGroup label="Is there anything about your situation that is unusual, complex, or sensitive?">
        <FieldTextarea id="unusualSituation" placeholder="Pending litigation, prior bankruptcies, foreign accounts, family conflict, special needs beneficiaries, regulatory exposure — note anything advisors should know." />
      </FieldGroup>
      <FieldGroup label="What does success look like in 12 months?">
        <FieldTextarea id="success12Mo" placeholder="Describe the outcome — structural, financial, personal, or legacy-related." />
      </FieldGroup>
      <FieldGroup label="Are there family members, business partners, or advisors who should be involved in the design process?">
        <FieldTextarea id="involvedParties" placeholder="Names, roles, and how they should be looped in." rows={3} />
      </FieldGroup>
      <GoldAccent>
        <strong className="text-primary">Confidentiality Notice</strong><br />
        All information provided in this intake is strictly confidential and protected under attorney-client and advisory privilege. Your data is used exclusively to design your personalized wealth architecture through B3xWiser Inc. and its affiliated entities.
      </GoldAccent>
      <NavRow onBack={() => goTo(12)} isLast onSubmit={onSubmit} />
    </SectionWrapper>
  );
};
