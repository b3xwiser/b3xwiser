import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldInput, FieldTextarea } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { NavRow } from './NavRow';

export const Section2: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 02 — Family" title="Household & Family Structure" desc="Beneficiary design, trust provisions, and legacy planning are built from your family picture.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Spouse / Partner Legal Name"><FieldInput id="spouseName" placeholder="If applicable" /></FieldGroup>
        <FieldGroup label="Spouse / Partner Date of Birth"><FieldInput id="spouseDob" placeholder="MM / DD / YYYY" /></FieldGroup>
      </div>
      <FieldGroup label="Spouse / Partner Citizenship & Residency"><FieldInput id="spouseCitizenship" placeholder="e.g., US Citizen, Florida resident" /></FieldGroup>
      <FieldGroup label="Do you have a prenuptial or postnuptial agreement?">
        <RadioPillGroup id="prenup" options={['Yes','No','In Progress','N/A']} />
      </FieldGroup>
      <hr className="border-t border-border my-8" />
      <FieldGroup label="Number of Children / Dependents">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">Minor (under 18)</div>
            <FieldInput id="childrenMinor" type="number" placeholder="0" />
          </div>
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">Adult (18–25)</div>
            <FieldInput id="childrenYoungAdult" type="number" placeholder="0" />
          </div>
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">Adult (25+)</div>
            <FieldInput id="childrenAdult" type="number" placeholder="0" />
          </div>
        </div>
      </FieldGroup>
      <FieldGroup label="Are any beneficiaries special needs or medically dependent?">
        <RadioPillGroup id="specialNeeds" options={['Yes','No']} />
      </FieldGroup>
      <FieldGroup label="Do you have obligations from a prior marriage or relationship?">
        <CheckboxGroup id="priorObligations" items={[
          { label: 'Child support or alimony obligations' },
          { label: 'Children from a prior relationship who should inherit' },
          { label: 'Property settlement or QDRO outstanding' },
          { label: 'None of the above' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Are you supporting aging parents or other family members?">
        <RadioPillGroup id="agingParents" options={['Yes','No','Anticipated in future']} />
      </FieldGroup>
      <FieldGroup label="Are there any family members involved in your business or investments?">
        <FieldTextarea id="familyInBusiness" placeholder="Name, role, and relationship — e.g., 'Keith Idlette, Head of Credit, spouse'" />
      </FieldGroup>
      <NavRow onBack={() => goTo(1)} onNext={() => goTo(3)} />
    </SectionWrapper>
  );
};
