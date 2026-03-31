import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup, DividerLabel } from './FormLayout';
import { FieldInput, FieldSelect } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CheckboxGroup } from './CheckboxGroup';
import { NavRow } from './NavRow';

export const Section5: React.FC = () => {
  const { goTo, data } = useIntakeForm();
  const ownsRE = data.ownsRE === 'Yes';
  const ownsBiz = data.ownsBiz === 'Yes';

  return (
    <SectionWrapper tag="Section 05 — Inventory" title="Complete Asset Profile" desc="Every asset class requires a different structural treatment. List all — including what you may consider minor.">
      <DividerLabel>Real Estate</DividerLabel>
      <FieldGroup label="Do you own real estate?">
        <RadioPillGroup id="ownsRE" options={['Yes','No']} />
      </FieldGroup>
      {ownsRE && (
        <div className="bg-card border border-border-strong border-l-[3px] border-l-accent p-6 mb-4">
          <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-primary mb-4">Property #1</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FieldGroup label="Property Address"><FieldInput id="re1Address" placeholder="Full address" /></FieldGroup>
            <FieldGroup label="Property Type"><FieldSelect id="re1Type" options={['Single Family','Multi-Family','Commercial','Land / Lot','Mixed Use','Short-Term Rental','Primary Residence']} /></FieldGroup>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FieldGroup label="Estimated Value"><FieldInput id="re1Value" isMoney placeholder="0" /></FieldGroup>
            <FieldGroup label="Mortgage Balance"><FieldInput id="re1Mortgage" isMoney placeholder="0" /></FieldGroup>
            <FieldGroup label="Current Titling"><FieldSelect id="re1Titling" options={['Personal Name','LLC','Trust','Joint Tenancy','Other']} /></FieldGroup>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FieldGroup label="Annual Income (if rental)"><FieldInput id="re1Income" isMoney placeholder="0" /></FieldGroup>
            <FieldGroup label="Sale Planned (1–3 yrs)?"><RadioPillGroup id="re1Sale" options={['Yes','Maybe','No']} /></FieldGroup>
          </div>
        </div>
      )}

      <DividerLabel>Business Interests</DividerLabel>
      <FieldGroup label="Do you own a business interest?">
        <RadioPillGroup id="ownsBiz" options={['Yes','No']} />
      </FieldGroup>
      {ownsBiz && (
        <div className="bg-card border border-border-strong border-l-[3px] border-l-accent p-6 mb-4">
          <div className="text-[11px] font-bold tracking-[0.15em] uppercase text-primary mb-4">Business #1</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FieldGroup label="Business Name"><FieldInput id="biz1Name" placeholder="Legal name" /></FieldGroup>
            <FieldGroup label="Entity Type"><FieldSelect id="biz1Entity" options={['LLC','S-Corp','C-Corp','Partnership','Sole Proprietor','Professional Corp']} /></FieldGroup>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FieldGroup label="Your Ownership %"><FieldInput id="biz1Ownership" placeholder="e.g., 51%" /></FieldGroup>
            <FieldGroup label="Est. Business Value"><FieldInput id="biz1Value" isMoney placeholder="0" /></FieldGroup>
            <FieldGroup label="Annual Revenue"><FieldInput id="biz1Revenue" isMoney placeholder="0" /></FieldGroup>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FieldGroup label="Buy-Sell Agreement?"><RadioPillGroup id="biz1BuySell" options={['Yes','No','Needed']} /></FieldGroup>
            <FieldGroup label="Exit / Sale Planned?"><RadioPillGroup id="biz1Exit" options={['Yes','Maybe','No']} /></FieldGroup>
          </div>
          <FieldGroup label="Other Co-Owners / Partners"><FieldInput id="biz1Partners" placeholder="Names and ownership percentages" /></FieldGroup>
        </div>
      )}

      <DividerLabel>Financial Assets</DividerLabel>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Cash / Savings / Checking"><FieldInput id="assetCash" isMoney placeholder="Approximate total" /></FieldGroup>
        <FieldGroup label="Taxable Brokerage Accounts"><FieldInput id="assetBrokerage" isMoney placeholder="Approximate total" /></FieldGroup>
        <FieldGroup label="Retirement Accounts (IRA / 401k)"><FieldInput id="assetRetirement" isMoney placeholder="Approximate total" /></FieldGroup>
        <FieldGroup label="Self-Directed IRA (SDIRA)"><FieldInput id="assetSDIRA" isMoney placeholder="Approximate total" /></FieldGroup>
        <FieldGroup label="Crypto / Digital Assets"><FieldInput id="assetCrypto" isMoney placeholder="Approximate total" /></FieldGroup>
        <FieldGroup label="Alternative Investments (PE / Funds)"><FieldInput id="assetAlts" isMoney placeholder="Approximate total" /></FieldGroup>
      </div>

      <DividerLabel>Other Assets</DividerLabel>
      <CheckboxGroup id="otherAssets" items={[
        { label: 'Life insurance (cash value or death benefit to structure)' },
        { label: 'Intellectual property / royalties / licensing income' },
        { label: 'Vehicles (boats, aircraft, luxury vehicles)' },
        { label: 'Collectibles / art / jewelry / precious metals' },
        { label: 'Notes receivable / private loans outstanding' },
        { label: 'Foreign property or international holdings' },
      ]} />
      <NavRow onBack={() => goTo(4)} onNext={() => goTo(6)} />
    </SectionWrapper>
  );
};
