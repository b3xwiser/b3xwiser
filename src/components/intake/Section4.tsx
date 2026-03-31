import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldInput } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { NavRow } from './NavRow';

export const Section4: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 04 — Existing Architecture" title="Current Legal Structure" desc="We build on what exists — or restructure it entirely. Accuracy here prevents duplication and legal conflicts.">
      <FieldGroup label="Which entities do you currently have?">
        <CheckboxGroup id="currentEntities" items={[
          { label: 'Revocable Living Trust', sublabel: 'Primary probate avoidance vehicle' },
          { label: 'Irrevocable Trust', sublabel: 'SLAT, ILIT, GRAT, QPRT, SNT, or other' },
          { label: 'LLC(s)', sublabel: 'Single-member, multi-member, series' },
          { label: 'Corporation (C or S)', sublabel: 'Including holding companies' },
          { label: 'Family Limited Partnership (FLP)' },
          { label: 'Foundation or DAF', sublabel: 'Private foundation or donor-advised fund' },
          { label: 'Land Trust(s)', sublabel: 'Title-holding trusts for real property' },
          { label: 'None yet' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Are assets currently held in your personal name?">
        <RadioPillGroup id="personalAssets" options={['Yes — significant assets in my name','Partially','No — mostly in entities','Not sure']} />
      </FieldGroup>
      <FieldGroup label="Are existing documents current and properly funded?">
        <RadioPillGroup id="docStatus" options={['Yes — reviewed within 2 years','Partially — some outdated','No — documents are stale','Not sure','No documents yet']} />
      </FieldGroup>
      <FieldGroup label="Do you have a current Will or Advance Directive?">
        <CheckboxGroup id="legalDocs" items={[
          { label: 'Last Will & Testament' },
          { label: 'Healthcare Directive / Living Will' },
          { label: 'Durable Power of Attorney (Financial)' },
          { label: 'Healthcare Power of Attorney' },
          { label: 'None of the above' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Describe your current advisor team">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">Attorney Name & Firm</div>
            <FieldInput id="advisorAttorney" placeholder="Name / Firm" />
          </div>
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">CPA / Tax Advisor</div>
            <FieldInput id="advisorCPA" placeholder="Name / Firm" />
          </div>
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">Financial Advisor / RIA</div>
            <FieldInput id="advisorRIA" placeholder="Name / Firm" />
          </div>
          <div>
            <div className="text-[11px] text-ink-muted mb-1.5">Insurance Advisor</div>
            <FieldInput id="advisorInsurance" placeholder="Name / Firm" />
          </div>
        </div>
      </FieldGroup>
      <NavRow onBack={() => goTo(3)} onNext={() => goTo(5)} />
    </SectionWrapper>
  );
};
