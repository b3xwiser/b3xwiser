import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup, InfoBox } from './FormLayout';
import { FieldInput } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { ScaleInput } from './ScaleInput';
import { NavRow } from './NavRow';

export const Section6: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 06 — Exposure" title="Liability & Risk Profile" desc="Structuring without understanding exposure is building on sand. Full disclosure here is essential.">
      <FieldGroup label="Overall Liability Risk Level">
        <ScaleInput id="riskLevel" items={[
          { value: 1, label: 'Minimal' },{ value: 2, label: 'Low' },{ value: 3, label: 'Moderate' },{ value: 4, label: 'Elevated' },{ value: 5, label: 'High' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Sources of liability exposure — select all that apply">
        <CheckboxGroup id="liabilitySources" items={[
          { label: 'Active business operations', sublabel: 'General liability, employee claims, contract disputes' },
          { label: 'Real estate ownership', sublabel: 'Tenant injuries, environmental, premises liability' },
          { label: 'Professional liability', sublabel: 'Malpractice, errors & omissions, fiduciary duty' },
          { label: 'Securities / investment activity', sublabel: 'Reg D, placement agent, fund manager exposure' },
          { label: 'Public profile / high visibility' },
          { label: 'Personally guaranteed loans' },
          { label: 'Active or threatened litigation' },
          { label: 'Low — minimal current exposure' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Total Outstanding Debt (approximate)">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div><div className="text-[11px] text-ink-muted mb-1.5">Mortgage / Real Estate</div><FieldInput id="debtMortgage" isMoney placeholder="0" /></div>
          <div><div className="text-[11px] text-ink-muted mb-1.5">Business / Commercial</div><FieldInput id="debtBusiness" isMoney placeholder="0" /></div>
          <div><div className="text-[11px] text-ink-muted mb-1.5">Personal / Other</div><FieldInput id="debtPersonal" isMoney placeholder="0" /></div>
        </div>
      </FieldGroup>
      <FieldGroup label="Do you have any pending or active legal matters?">
        <RadioPillGroup id="legalMatter" options={['Yes','No','Resolved recently']} />
      </FieldGroup>
      <InfoBox><strong className="text-primary">Note:</strong> Asset protection structures implemented after a claim arises may be deemed fraudulent transfers. Full disclosure here is critical to designing a defensible architecture.</InfoBox>
      <NavRow onBack={() => goTo(5)} onNext={() => goTo(7)} />
    </SectionWrapper>
  );
};
