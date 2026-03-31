import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup, DividerLabel, InfoBox } from './FormLayout';
import { FieldInput, FieldSelect } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { NavRow } from './NavRow';

export const Section10: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 10 — Insurance & Giving" title="Insurance Planning & Charitable Intent" desc="Insurance structures the death benefit. Charitable vehicles create tax-advantaged legacy impact.">
      <DividerLabel>Life Insurance</DividerLabel>
      <FieldGroup label="Do you currently own life insurance?">
        <RadioPillGroup id="hasInsurance" options={['Yes','No','Reviewing / shopping']} />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FieldGroup label="Policy Type"><FieldSelect id="policyType" options={['Term','Whole Life','Universal Life','IUL','VUL','Key Person Policy']} /></FieldGroup>
        <FieldGroup label="Death Benefit"><FieldInput id="deathBenefit" isMoney placeholder="0" /></FieldGroup>
        <FieldGroup label="Cash Value (if applicable)"><FieldInput id="cashValue" isMoney placeholder="0" /></FieldGroup>
      </div>
      <FieldGroup label="Current Beneficiary of Policy">
        <RadioPillGroup id="insBeneficiary" options={['Spouse','Children','Trust (ILIT)','Estate','Business / Buy-Sell','Not yet assigned']} />
      </FieldGroup>
      <InfoBox><strong className="text-primary">ILIT Planning:</strong> If your policy is owned personally, the death benefit may be included in your taxable estate. An Irrevocable Life Insurance Trust (ILIT) removes it — potentially saving 40% in estate taxes.</InfoBox>
      <DividerLabel>Charitable Strategy</DividerLabel>
      <FieldGroup label="Do you have charitable giving intentions?">
        <RadioPillGroup id="hasCharity" options={['Yes — active donor','Planning to formalize','Interested — want guidance','No']} />
      </FieldGroup>
      <FieldGroup label="Charitable vehicles of interest">
        <CheckboxGroup id="charityVehicles" items={[
          { label: 'Donor-Advised Fund (DAF)', sublabel: 'Immediate deduction, grant on your timeline' },
          { label: 'Charitable Remainder Trust (CRT)', sublabel: 'Income stream + estate tax deduction + charitable gift' },
          { label: 'Charitable Lead Trust (CLT)', sublabel: 'Income to charity first, then assets to heirs' },
          { label: 'Private Foundation', sublabel: 'Full control, family governance, legacy naming' },
          { label: 'Qualified Opportunity Zone (QOZ) investment with charitable component' },
        ]} />
      </FieldGroup>
      <NavRow onBack={() => goTo(9)} onNext={() => goTo(11)} />
    </SectionWrapper>
  );
};
