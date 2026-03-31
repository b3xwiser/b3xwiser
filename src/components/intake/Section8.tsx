import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup, DividerLabel } from './FormLayout';
import { FieldInput, FieldTextarea } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { NavRow } from './NavRow';

export const Section8: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 08 — Trust Architecture" title="Trust Design Specifications" desc="Trust design is where legal precision meets family intention. Every provision here becomes enforceable language.">
      <DividerLabel>Revocable Trust (Control Layer)</DividerLabel>
      <FieldGroup label="Include Revocable Living Trust?">
        <RadioPillGroup id="wantsRevoc" options={['Yes','No','Already have one','Needs amendment']} />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Primary Trustee"><FieldInput id="primaryTrustee" placeholder="Name" /></FieldGroup>
        <FieldGroup label="Successor Trustee"><FieldInput id="successorTrustee" placeholder="Name" /></FieldGroup>
      </div>
      <DividerLabel>Irrevocable Trust (Protection Layer)</DividerLabel>
      <FieldGroup label="Irrevocable Trust Type(s) Needed">
        <CheckboxGroup id="irrevocableTypes" items={[
          { label: 'SLAT — Spousal Lifetime Access Trust' },
          { label: 'ILIT — Irrevocable Life Insurance Trust' },
          { label: 'IDGT — Intentionally Defective Grantor Trust' },
          { label: 'GRAT — Grantor Retained Annuity Trust' },
          { label: 'QPRT — Qualified Personal Residence Trust' },
          { label: 'Asset Protection Trust (APT / DAPT)' },
          { label: 'Special Needs Trust (SNT)' },
          { label: 'Charitable Remainder Trust (CRT)' },
          { label: 'Charitable Lead Trust (CLT)' },
          { label: 'Dynasty Trust — multi-generational perpetual trust' },
          { label: 'Not sure — advise me' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Preferred Trust Situs (State)">
        <RadioPillGroup id="trustSitus" options={['Nevada','South Dakota','Delaware','Wyoming','My Home State','Advise me']} />
      </FieldGroup>
      <FieldGroup label="Beneficiaries (list all)">
        <FieldTextarea id="beneficiaries" placeholder="Full names, relationship, and any notes — e.g., 'Emma Idlette, daughter, age 16'" />
      </FieldGroup>
      <FieldGroup label="Include future / unborn generations?">
        <RadioPillGroup id="futureGen" options={['Yes','No','Not sure']} />
      </FieldGroup>
      <NavRow onBack={() => goTo(7)} onNext={() => goTo(9)} />
    </SectionWrapper>
  );
};
