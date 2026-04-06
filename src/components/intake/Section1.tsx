import React from 'react';
import { useIntakeForm } from '@/context/IntakeFormContext';
import { SectionWrapper, FieldGroup } from './FormLayout';
import { FieldInput, FieldSelect } from './FieldInputs';
import { RadioPillGroup } from './RadioPillGroup';
import { CardCheckGroup } from './CardCheckGroup';
import { NavRow } from './NavRow';

const US_STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];

export const Section1: React.FC = () => {
  const { goTo } = useIntakeForm();
  return (
    <SectionWrapper tag="Section 01 — Identity" title="Client Profile" desc="Your profile informs every structural decision. Accuracy here determines the precision of your architecture.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Full Legal Name" required><FieldInput id="fullName" placeholder="As it appears on government ID" /></FieldGroup>
        <FieldGroup label="Preferred Name / Go-By"><FieldInput id="preferredName" placeholder="Name used in correspondence" /></FieldGroup>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Email Address" required><FieldInput id="email" type="email" placeholder="Primary contact email" /></FieldGroup>
        <FieldGroup label="Mobile Phone" required><FieldInput id="phone" type="tel" placeholder="+1 (000) 000-0000" /></FieldGroup>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Date of Birth"><FieldInput id="dob" placeholder="MM / DD / YYYY" /></FieldGroup>
        <FieldGroup label="State of Residence" required><FieldSelect id="stateOfResidence" options={US_STATES} placeholder="Select state..." /></FieldGroup>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Country of Citizenship"><FieldInput id="citizenship" placeholder="e.g., United States" /></FieldGroup>
        <FieldGroup label="Tax Filing Status"><FieldSelect id="taxFilingStatus" options={['Single','Married Filing Jointly','Married Filing Separately','Head of Household','Qualifying Widow(er)']} /></FieldGroup>
      </div>
      <FieldGroup label="Marital Status" required>
        <RadioPillGroup id="maritalStatus" options={['Single','Married','Domestic Partnership','Divorced','Widowed','Separated']} />
      </FieldGroup>
      <FieldGroup label="Primary Role(s) — Select all that apply">
        <CardCheckGroup id="primaryRoles" items={[
          { icon: '🏢', name: 'Business Owner', desc: 'Active operating business, LLC, or corporation' },
          { icon: '🏠', name: 'Real Estate Investor', desc: 'Residential, commercial, or development assets' },
          { icon: '💼', name: 'High-Income Earner', desc: 'W2 executive, 1099 professional, or contractor' },
          { icon: '🎤', name: 'Athlete / Entertainer', desc: 'Sports contracts, endorsements, creative income' },
          { icon: '📈', name: 'Fund Manager / Capital Raiser', desc: 'GP interests, carry, limited partnership income' },
          { icon: '⚖️', name: 'Licensed Professional', desc: 'Attorney, physician, CPA, architect' },
          { icon: '🌐', name: 'International / Expat', desc: 'Foreign assets, dual citizenship, FBAR exposure' },
          { icon: '🌱', name: 'Emerging / Early Wealth', desc: 'Building foundation; net worth under $2M' },
        ]} />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Estimated Net Worth" required><FieldSelect id="netWorth" options={['Under $500K','$500K – $2M','$2M – $5M','$5M – $15M','$15M – $50M','$50M+']} placeholder="Select range..." /></FieldGroup>
        <FieldGroup label="Annual Gross Income"><FieldSelect id="annualIncome" options={['Under $250K','$250K – $750K','$750K – $2M','$2M – $5M','$5M+']} placeholder="Select range..." /></FieldGroup>
      </div>
      <FieldGroup label="Do you have foreign financial accounts or assets?">
        <RadioPillGroup id="foreignAssets" options={['Yes','No','Not sure']} />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <FieldGroup label="Referring Advisor Name"><FieldInput id="referringAdvisorName" placeholder="Name of the advisor who referred you" /></FieldGroup>
        <FieldGroup label="Referring Advisor Email"><FieldInput id="referringAdvisorEmail" type="email" placeholder="advisor@example.com" /></FieldGroup>
      </div>
      <NavRow onNext={() => goTo(2)} />
    </SectionWrapper>
  );
};
