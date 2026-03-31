import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldInput, FieldTextarea } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { CardCheckGroup } from './CardCheckGroup';
import { NavRow } from './NavRow';

export const Section9: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 09 — Provisions" title="Trust Governance & Distribution Terms" desc="These provisions govern how the trust operates, who controls it, and when and how beneficiaries receive assets.">
      <FieldGroup label="Distribution Standard">
        <CardCheckGroup id="distributionStandard" items={[
          { icon: '🎲', name: 'Fully Discretionary', desc: 'Trustee decides — maximum protection from creditors and behavioral issues' },
          { icon: '📋', name: 'HEMS Standard', desc: 'Health, Education, Maintenance, Support — IRS-recognized ascertainable standard' },
          { icon: '📅', name: 'Fixed / Age-Based', desc: 'Distributions tied to specific ages or milestones' },
          { icon: '🏆', name: 'Incentive-Based', desc: 'Distributions tied to education, employment, or achievement benchmarks' },
        ]} multi={false} />
      </FieldGroup>
      <FieldGroup label="If age-based or incentive distributions — describe terms">
        <FieldTextarea id="distributionTerms" placeholder="e.g., '25% at age 25, 50% at age 30, remainder at age 35' or 'match earned income dollar for dollar'" rows={3} />
      </FieldGroup>
      <FieldGroup label="Trustee Powers — select all desired">
        <CheckboxGroup id="trusteePowers" items={[
          { label: 'Make loans to beneficiaries (with terms)' },
          { label: 'Invest in private placements, real estate, and alternative assets' },
          { label: 'Delay or withhold distributions at trustee discretion' },
          { label: 'Remove and replace trustees (trust protector power)' },
          { label: 'Modify distribution terms under changed circumstances' },
          { label: 'Decant trust into new trust with updated terms' },
          { label: 'Hold and manage business interests' },
          { label: 'Purchase life insurance on grantor or beneficiary' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Special Protective Clauses">
        <CheckboxGroup id="protectiveClauses" items={[
          { label: 'Spendthrift Provision — blocks creditors from attaching trust assets before distribution' },
          { label: 'Divorce Protection — distributions excluded from marital estate upon beneficiary\'s divorce' },
          { label: 'Substance Abuse Restriction — automatic withholding upon documented substance use' },
          { label: 'Business Ownership Controls — voting rights, succession, buy-sell provisions within trust' },
          { label: 'No Contest Clause — beneficiaries who contest forfeit interest' },
          { label: 'Dynasty / Perpetuities Waiver — hold assets in trust across generations' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Tax Election Preference">
        <RadioPillGroup id="taxElection" options={['Grantor Trust (taxable to grantor)','Non-Grantor Trust (separate taxpayer)','Depends on structure — advise me']} />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Trust Protector?"><RadioPillGroup id="trustProtector" options={['Yes','No']} /></FieldGroup>
        <FieldGroup label="Trust Protector Name (if known)"><FieldInput id="trustProtectorName" placeholder="Name" /></FieldGroup>
      </div>
      <NavRow onBack={() => goTo(8)} onNext={() => goTo(10)} />
    </SectionWrapper>
  );
};
