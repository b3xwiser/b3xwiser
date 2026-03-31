import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { CardCheckGroup } from './CardCheckGroup';
import { NavRow } from './NavRow';

export const Section11: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 11 — Entity Design" title="Entity & Titling Strategy" desc="The ownership structure determines tax treatment, liability exposure, and transfer mechanics.">
      <FieldGroup label="Entity structure preference for operating assets">
        <CardCheckGroup id="entityStructure" items={[
          { icon: '🏗️', name: 'Holding + Operating Split', desc: 'Holding LLC owns operating LLC — separates liability from value' },
          { icon: '🔗', name: 'Series LLC', desc: 'Single parent entity with segregated cells for multiple assets' },
          { icon: '👨‍👩‍👧', name: 'Family Limited Partnership', desc: 'Valuation discounts + gift strategy + retained GP control' },
          { icon: '🏦', name: 'Advise me', desc: 'I need a recommendation based on my full profile' },
        ]} multi={false} />
      </FieldGroup>
      <FieldGroup label="Asset retitling preference">
        <RadioPillGroup id="retitling" options={['Fully retitle all assets','High-risk assets only','Phased — over 12–24 months','Advise me']} />
      </FieldGroup>
      <FieldGroup label="Special / Non-Transferable Asset Considerations">
        <CheckboxGroup id="nonTransferable" items={[
          { label: 'Retirement accounts (IRA / 401k)', sublabel: 'Cannot be transferred — require beneficiary designation review' },
          { label: 'S-Corporation ownership', sublabel: 'Trust must qualify as S-Corp shareholder (QSST or ESBT)' },
          { label: 'Primary residence (homestead protection state)' },
          { label: 'Personally guaranteed loans or SBA debt' },
          { label: 'Licensed professional income (PLLC required)' },
          { label: 'Due-on-sale clause mortgage' },
          { label: 'None of the above' },
        ]} />
      </FieldGroup>
      <FieldGroup label="Preferred jurisdiction for new entity formation">
        <RadioPillGroup id="entityJurisdiction" options={['Delaware','Wyoming','Nevada','My Home State','Advise me']} />
      </FieldGroup>
      <NavRow onBack={() => goTo(10)} onNext={() => goTo(12)} />
    </SectionWrapper>
  );
};
