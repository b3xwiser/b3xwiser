export interface BusinessField {
  key: string;
  label: string;
  kind?: 'email' | 'tel' | 'url' | 'select' | 'textarea' | 'multi' | 'date';
  required?: boolean;
  options?: string[];
  hint?: string;
}
export const BUSINESS_SECTIONS: { title: string; fields: BusinessField[] }[] = [
  { title: 'Contact & referral', fields: [
    { key: 'fullName', label: 'Full name', required: true },
    { key: 'email', label: 'Email', kind: 'email', required: true },
    { key: 'phone', label: 'Phone', kind: 'tel', required: true },
    { key: 'stateOfResidence', label: 'State of residence', required: true },
    { key: 'referralSource', label: 'How did you find us?', kind: 'select', options: ['Advisor referral', 'Professional referral', 'Personal referral', 'Online', 'Other'] },
    { key: 'referringAdvisorName', label: 'Referring advisor name' },
    { key: 'referringAdvisorEmail', label: 'Referring advisor email', kind: 'email' },
  ] },
  { title: 'Business identity', fields: [
    { key: 'businessName', label: 'Business legal name', required: true },
    { key: 'dba', label: 'DBA / trade name' },
    { key: 'entityType', label: 'Entity type', kind: 'select', required: true, options: ['LLC', 'Corporation', 'Partnership', 'Sole proprietorship', 'Other', 'Not yet formed'] },
    { key: 'formationState', label: 'Formation state / jurisdiction' },
    { key: 'formationDate', label: 'Formation date', kind: 'date' },
    { key: 'einLastFour', label: 'EIN last four only', hint: 'Optional. Never enter a full EIN.' },
    { key: 'industry', label: 'Industry' },
    { key: 'operatingStatus', label: 'Operating status', kind: 'select', options: ['Operating', 'Pre-launch', 'Holding assets', 'Dormant', 'Wind-down'] },
    { key: 'website', label: 'Business website', kind: 'url', hint: 'Include https://' },
    { key: 'teamSize', label: 'Number of employees / contractors' },
    { key: 'regulatedActivity', label: 'Licenses or regulated activity', kind: 'textarea', hint: 'High-level categories only.' },
  ] },
  { title: 'Current ownership', fields: [
    { key: 'owners', label: 'Current owners and ownership percentages', kind: 'textarea', hint: 'Names and approximate percentages only.' },
    { key: 'maritalInterests', label: 'Community property or marital interests', kind: 'textarea' },
    { key: 'ownershipRestrictions', label: 'Investor / lender restrictions', kind: 'textarea' },
    { key: 'agreementLimits', label: 'Governing agreement limits', kind: 'textarea' },
    { key: 'pendingTransfers', label: 'Pending ownership transfers', kind: 'textarea' },
  ] },
  { title: 'Purpose', fields: [
    { key: 'purposes', label: 'What decisions are you considering?', kind: 'multi', required: true, options: ['Privacy', 'Continuity', 'Succession', 'Asset segregation', 'Governance', 'Estate coordination', 'Capital planning', 'Beneficiary planning'] },
    { key: 'purposeSummary', label: 'Why are you considering a business trust?', kind: 'textarea', required: true, hint: 'A brief, non-confidential summary.' },
  ] },
  { title: 'Control & governance', fields: [
    { key: 'settlor', label: 'Proposed settlor / grantor' },
    { key: 'trustees', label: 'Proposed trustee(s)' },
    { key: 'successorTrustee', label: 'Successor trustee' },
    { key: 'oversight', label: 'Trust protector / oversight role' },
    { key: 'managers', label: 'Managers / officers' },
    { key: 'votingRights', label: 'Voting rights and reserved powers', kind: 'textarea' },
    { key: 'replacementRules', label: 'Removal / replacement rules', kind: 'textarea' },
    { key: 'deadlock', label: 'Deadlock process', kind: 'textarea' },
    { key: 'recordkeeping', label: 'Recordkeeping responsibility', kind: 'textarea' },
  ] },
  { title: 'Assets & economics', fields: [
    { key: 'trustAssets', label: 'What might the trust own?', kind: 'multi', options: ['Operating company interests', 'Holding companies', 'Real estate', 'Intellectual property', 'Notes', 'Investments', 'Undecided'] },
    { key: 'assetSummary', label: 'Assets being considered', kind: 'textarea', hint: 'Categories and approximate values, not identifying account details.' },
    { key: 'financialRelationships', label: 'Bank / brokerage relationships', hint: 'Institution names only. No account numbers.' },
    { key: 'consentContracts', label: 'Contracts requiring consent', kind: 'textarea' },
    { key: 'liabilities', label: 'Liabilities and guarantees', kind: 'textarea' },
    { key: 'distributions', label: 'Distribution expectations', kind: 'textarea' },
    { key: 'compensation', label: 'Compensation arrangements', kind: 'textarea' },
    { key: 'capitalContributions', label: 'Capital contributions', kind: 'textarea' },
  ] },
  { title: 'Beneficiaries & continuity', fields: [
    { key: 'beneficiaries', label: 'Current / future beneficiaries and eligibility', kind: 'textarea' },
    { key: 'specialCircumstances', label: 'Minors or special circumstances', kind: 'textarea', hint: 'Broad planning needs only. No medical or privileged details.' },
    { key: 'incapacityPlan', label: 'Death, disability or incapacity plan', kind: 'textarea' },
    { key: 'successionPlan', label: 'Succession expectations', kind: 'textarea' },
    { key: 'exitPlan', label: 'Sale / wind-down expectations', kind: 'textarea' },
    { key: 'disputes', label: 'Dispute resolution preferences', kind: 'textarea' },
  ] },
  { title: 'Coordination & timing', fields: [
    { key: 'existingStructures', label: 'Existing trusts, entities and estate plan', kind: 'textarea' },
    { key: 'professionalTeam', label: 'Tax advisors, accountants and counsel', kind: 'textarea', hint: 'Names / roles only.' },
    { key: 'insurance', label: 'Insurance coordination', kind: 'textarea' },
    { key: 'jurisdictions', label: 'Relevant jurisdictions' },
    { key: 'deadlines', label: 'Known deadlines' },
    { key: 'legalConcerns', label: 'Litigation / regulatory concerns', kind: 'select', options: ['None known', 'Needs private discussion', 'Unsure'], hint: 'Do not provide privileged narratives.' },
    { key: 'desiredOutcome', label: 'Desired outcome', kind: 'textarea' },
    { key: 'budget', label: 'Planning budget range', kind: 'select', required: true, options: ['Under $5,000', '$5,000 to $15,000', '$15,000 to $30,000', '$30,000+', 'To be discussed'] },
    { key: 'timing', label: 'Preferred timing', kind: 'select', required: true, options: ['Within 30 days', '1 to 3 months', '3 to 6 months', 'Exploring options'] },
  ] },
];
export const SCHEDULER_URL = 'https://www.honeybook.com/widget/b3x_wiser_260932/cf_id/6ae4fd4e55bbf0123a86ba04';
export const GUIDE_PATH = '/business-trust-12-decision-guide.pdf';
export const intakeLabel = (type: unknown) => type === 'business_trust' ? 'Business Trust' : type === 'business_trust_guide' ? 'Guide Request' : 'Wealth Structure';