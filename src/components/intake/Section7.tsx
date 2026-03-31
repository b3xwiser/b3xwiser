import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldInput, FieldSelect } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { CardCheckGroup } from './CardCheckGroup';
import { NavRow } from './NavRow';

export const Section7: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 07 — Advanced Planning" title="Tax & Estate Strategy Inputs" desc="These answers determine which advanced structures — GRATs, SLATs, QPRTs, IDGTs, CLTs, CRTs — are appropriate.">
      <FieldGroup label="Could your estate exceed the federal estate tax exemption?">
        <RadioPillGroup id="estateExposure" options={['Yes — already above threshold','Likely with growth','Possible but uncertain','No','Not sure']} />
      </FieldGroup>
      <FieldGroup label="Primary asset growth type">
        <CheckboxGroup id="assetGrowthType" items={[
          { label: 'High-growth appreciating assets', sublabel: 'Startup equity, development deals, early-stage businesses — ideal for GRATs, IDGTs' },
          { label: 'Moderate growth', sublabel: 'Stabilized real estate, diversified portfolio' },
          { label: 'Stable / income-producing', sublabel: 'Cash flow assets — ideal for CLTs, NIM-CRUTs' },
          { label: 'Mixed — varies by asset class' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Are you expecting a major liquidity event?">
        <CheckboxGroup id="liquidityEvent" items={[
          { label: 'Business sale or recapitalization' },
          { label: 'Real estate sale (1031 exchange or cash out)' },
          { label: 'Stock option exercise or vesting event' },
          { label: 'Inheritance or life insurance payout expected' },
          { label: 'No event anticipated' },
        ]} />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Estimated size of liquidity event"><FieldInput id="liquiditySize" isMoney placeholder="0" /></FieldGroup>
        <FieldGroup label="Anticipated timeline"><FieldSelect id="liquidityTimeline" options={['0–12 months','1–3 years','3–5 years','5+ years','N/A']} /></FieldGroup>
      </div>
      <FieldGroup label="Spousal planning preference">
        <CheckboxGroup id="spousalPlanning" items={[
          { label: 'Provide for spouse while removing assets from my taxable estate (SLAT)' },
          { label: 'Qualified personal residence trust (QPRT) to transfer home' },
          { label: 'Independent planning — separate structures' },
          { label: 'Not married / Not applicable' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Control vs. Protection preference">
        <CardCheckGroup id="controlPreference" items={[
          { icon: '🎯', name: 'Maximum Control', desc: 'Revocable structures — retain full authority, accept estate inclusion' },
          { icon: '⚖️', name: 'Balanced Approach', desc: 'Maintain operational control, shift equity to protection layer' },
          { icon: '🏦', name: 'Maximum Protection', desc: 'Irrevocable structures — transfer assets, accept reduced direct control' },
          { icon: '🔄', name: 'Maximum Flexibility', desc: 'Preserve ability to modify — sacrifice some protection for adaptability' },
        ]} multi={false} />
      </FieldGroup>
      <NavRow onBack={() => goTo(6)} onNext={() => goTo(8)} />
    </SectionWrapper>
  );
};
