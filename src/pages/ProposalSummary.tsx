import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useSearchParams, Navigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface Submission {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  client_dob: string | null;
  client_state: string | null;
  client_citizenship: string | null;
  client_tax_filing_status: string | null;
  client_marital_status: string | null;
  client_net_worth_range: string | null;
  client_annual_income_range: string | null;
  form_responses: Record<string, any>;
  status: string;
  submitted_at: string;
}

const SECTION_MAP: Record<string, { title: string; fields: { key: string; label: string }[] }> = {
  profile: {
    title: 'Client Profile',
    fields: [
      { key: 'fullName', label: 'Full Legal Name' },
      { key: 'preferredName', label: 'Preferred Name' },
      { key: 'email', label: 'Email' },
      { key: 'phone', label: 'Phone' },
      { key: 'dob', label: 'Date of Birth' },
      { key: 'stateOfResidence', label: 'State of Residence' },
      { key: 'citizenship', label: 'Citizenship' },
      { key: 'taxFilingStatus', label: 'Tax Filing Status' },
      { key: 'maritalStatus', label: 'Marital Status' },
      { key: 'primaryRoles', label: 'Primary Roles' },
      { key: 'netWorth', label: 'Estimated Net Worth' },
      { key: 'annualIncome', label: 'Annual Gross Income' },
      { key: 'foreignAssets', label: 'Foreign Accounts/Assets' },
    ],
  },
  family: {
    title: 'Household & Family',
    fields: [
      { key: 'spouseName', label: 'Spouse/Partner Name' },
      { key: 'spouseDob', label: 'Spouse/Partner DOB' },
      { key: 'spouseCitizenship', label: 'Spouse Citizenship' },
      { key: 'prenup', label: 'Prenup/Postnup' },
      { key: 'childrenMinor', label: 'Minor Children' },
      { key: 'childrenYoungAdult', label: 'Adult Children (18-25)' },
      { key: 'childrenAdult', label: 'Adult Children (25+)' },
      { key: 'specialNeeds', label: 'Special Needs Beneficiaries' },
      { key: 'priorObligations', label: 'Prior Obligations' },
      { key: 'agingParents', label: 'Supporting Aging Parents' },
      { key: 'familyInBusiness', label: 'Family in Business' },
    ],
  },
  objectives: {
    title: 'Strategic Objectives',
    fields: [
      { key: 'priorities', label: 'Top Priorities' },
      { key: 'primaryGoal', label: 'Primary Goal' },
      { key: 'engagementDrivers', label: 'Engagement Drivers' },
      { key: 'successIn12Mo', label: 'Success in 12 Months' },
    ],
  },
  structure: {
    title: 'Current Legal Structure',
    fields: [
      { key: 'currentEntities', label: 'Current Entities' },
      { key: 'personalAssets', label: 'Assets in Personal Name' },
      { key: 'docStatus', label: 'Document Status' },
      { key: 'legalDocs', label: 'Legal Documents' },
      { key: 'advisorAttorney', label: 'Attorney' },
      { key: 'advisorCPA', label: 'CPA' },
      { key: 'advisorRIA', label: 'Financial Advisor' },
      { key: 'advisorInsurance', label: 'Insurance Advisor' },
    ],
  },
  assets: {
    title: 'Asset Profile',
    fields: [
      { key: 'ownsRE', label: 'Owns Real Estate' },
      { key: 're1Address', label: 'Property Address' },
      { key: 're1Type', label: 'Property Type' },
      { key: 're1Value', label: 'Property Value' },
      { key: 're1Mortgage', label: 'Mortgage Balance' },
      { key: 'ownsBiz', label: 'Owns Business' },
      { key: 'biz1Name', label: 'Business Name' },
      { key: 'biz1Entity', label: 'Entity Type' },
      { key: 'biz1Value', label: 'Business Value' },
      { key: 'assetCash', label: 'Cash/Savings' },
      { key: 'assetBrokerage', label: 'Brokerage' },
      { key: 'assetRetirement', label: 'Retirement' },
      { key: 'assetCrypto', label: 'Crypto/Digital' },
      { key: 'assetAlts', label: 'Alternative Investments' },
      { key: 'otherAssets', label: 'Other Assets' },
    ],
  },
  liability: {
    title: 'Liability & Risk',
    fields: [
      { key: 'riskLevel', label: 'Risk Level' },
      { key: 'liabilitySources', label: 'Liability Sources' },
      { key: 'debtMortgage', label: 'Mortgage Debt' },
      { key: 'debtBusiness', label: 'Business Debt' },
      { key: 'debtPersonal', label: 'Personal Debt' },
      { key: 'legalMatter', label: 'Pending Legal Matters' },
    ],
  },
  taxStrategy: {
    title: 'Tax & Estate Strategy',
    fields: [
      { key: 'estateExposure', label: 'Estate Tax Exposure' },
      { key: 'assetGrowthType', label: 'Asset Growth Type' },
      { key: 'liquidityEvent', label: 'Liquidity Events' },
      { key: 'liquiditySize', label: 'Liquidity Event Size' },
      { key: 'liquidityTimeline', label: 'Liquidity Timeline' },
      { key: 'spousalPlanning', label: 'Spousal Planning' },
      { key: 'controlPreference', label: 'Control Preference' },
    ],
  },
  trustDesign: {
    title: 'Trust Design',
    fields: [
      { key: 'wantsRevoc', label: 'Revocable Trust' },
      { key: 'primaryTrustee', label: 'Primary Trustee' },
      { key: 'successorTrustee', label: 'Successor Trustee' },
      { key: 'irrevocableTypes', label: 'Irrevocable Trust Types' },
      { key: 'trustSitus', label: 'Trust Situs' },
      { key: 'beneficiaries', label: 'Beneficiaries' },
      { key: 'futureGen', label: 'Future Generations' },
    ],
  },
  provisions: {
    title: 'Trust Provisions',
    fields: [
      { key: 'distributionStandard', label: 'Distribution Standard' },
      { key: 'distributionTerms', label: 'Distribution Terms' },
      { key: 'trusteePowers', label: 'Trustee Powers' },
      { key: 'protectiveClauses', label: 'Protective Clauses' },
      { key: 'taxElection', label: 'Tax Election' },
      { key: 'trustProtector', label: 'Trust Protector' },
      { key: 'trustProtectorName', label: 'Trust Protector Name' },
    ],
  },
  insurance: {
    title: 'Insurance & Charitable',
    fields: [
      { key: 'hasInsurance', label: 'Has Life Insurance' },
      { key: 'policyType', label: 'Policy Type' },
      { key: 'deathBenefit', label: 'Death Benefit' },
      { key: 'cashValue', label: 'Cash Value' },
      { key: 'insBeneficiary', label: 'Beneficiary' },
      { key: 'hasCharity', label: 'Charitable Intent' },
      { key: 'charityVehicles', label: 'Charity Vehicles' },
    ],
  },
  entities: {
    title: 'Entity & Titling Strategy',
    fields: [
      { key: 'entityStructure', label: 'Entity Structure' },
      { key: 'retitling', label: 'Retitling Preference' },
      { key: 'nonTransferable', label: 'Non-Transferable Assets' },
      { key: 'entityJurisdiction', label: 'Entity Jurisdiction' },
    ],
  },
  engagement: {
    title: 'Implementation & Engagement',
    fields: [
      { key: 'structureIntent', label: 'Structure Intent' },
      { key: 'implStyle', label: 'Implementation Style' },
      { key: 'urgencyLevel', label: 'Urgency Level' },
      { key: 'budget', label: 'Budget Range' },
      { key: 'referralSource', label: 'Referral Source' },
    ],
  },
  final: {
    title: 'Final Concerns',
    fields: [
      { key: 'topConcerns', label: 'Top Concerns' },
      { key: 'unusualSituation', label: 'Unusual Situations' },
      { key: 'success12Mo', label: 'Success in 12 Months' },
      { key: 'involvedParties', label: 'Involved Parties' },
    ],
  },
};

const formatValue = (val: any): string => {
  if (val === undefined || val === null || val === '') return '—';
  if (Array.isArray(val)) return val.join(', ');
  return String(val);
};

const ProposalSummary: React.FC = () => {
  const { user, loading: authLoading, isAdvisor } = useAuth();
  const [searchParams] = useSearchParams();
  const submissionId = searchParams.get('id');
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const printRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (authLoading || !user || !isAdvisor) return;
    const fetchSubmission = async () => {
      if (!submissionId) {
        setError('No submission ID provided.');
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from('intake_submissions')
        .select('*')
        .eq('id', submissionId)
        .single();
      if (error) {
        setError('Unable to load submission. You may not have access.');
      } else {
        setSubmission(data as Submission);
      }
      setLoading(false);
    };
    fetchSubmission();
  }, [submissionId, authLoading, user, isAdvisor]);

  const handlePrint = () => window.print();

  const handleDownloadPDF = useCallback(async () => {
    if (!printRef.current || !submission) return;
    setGenerating(true);
    try {
      const element = printRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#f5f1eb',
        logging: false,
        windowWidth: 900,
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      const pdf = new jsPDF('p', 'mm', 'a4');

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(canvas.toDataURL('image/jpeg', 0.95), 'JPEG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const safeName = submission.client_name.replace(/[^a-zA-Z0-9]/g, '_');
      pdf.save(`WSD_Proposal_${safeName}.pdf`);
    } catch (err) {
      console.error('PDF generation failed:', err);
    } finally {
      setGenerating(false);
    }
  }, [submission]);

  // Auth guards (after all hooks)
  if (authLoading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-ink-muted text-sm tracking-wider uppercase">Verifying access...</div>
    </div>
  );

  if (!user || !isAdvisor) {
    return <Navigate to="/login" replace />;
  }

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-ink-muted text-sm tracking-wider uppercase">Loading proposal...</div>
    </div>
  );

  if (error || !submission) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="text-ink-muted text-sm mb-2">{error || 'Submission not found.'}</div>
      </div>
    </div>
  );

  const r = submission.form_responses;
  const riskLevel = r.riskLevel as number;
  const urgencyLevel = r.urgencyLevel as number;

  return (
    <div className="min-h-screen bg-background">
      {/* Print-friendly styles */}
      <style>{`@media print { .no-print { display: none !important; } body { background: white; } }`}</style>
      
      {/* Action bar */}
      <div className="no-print progress-bar-bg px-10 py-3 sticky top-0 z-50 flex justify-between items-center">
        <div className="text-primary-foreground/90 text-xs font-semibold tracking-wider uppercase">Wealth Structure Design™ — Client Proposal</div>
        <div className="flex gap-3">
          <button
            onClick={handleDownloadPDF}
            disabled={generating}
            className="px-6 py-2 bg-accent text-accent-foreground text-xs font-bold tracking-wider uppercase cursor-pointer hover:bg-accent-light transition-all disabled:opacity-60 disabled:cursor-wait"
          >
            {generating ? 'Generating…' : 'Download PDF'}
          </button>
          <button onClick={handlePrint} className="px-6 py-2 border border-primary-foreground/30 text-primary-foreground text-xs font-bold tracking-wider uppercase cursor-pointer hover:bg-primary-foreground/10 transition-all">
            Print
          </button>
        </div>
      </div>

      <div ref={printRef} className="max-w-[900px] mx-auto px-10 py-12">
        {/* Proposal Header */}
        <div className="intake-header-bg p-10 mb-10">
          <div className="flex items-center gap-3.5 mb-6">
            <div className="w-11 h-11 border-2 border-accent flex items-center justify-center font-serif text-lg font-semibold text-accent tracking-wide">B³</div>
            <div>
              <div className="text-primary-foreground/90 text-[11px] font-semibold tracking-[0.18em] uppercase">B3xWiser Inc.</div>
              <div className="text-accent text-[10px] tracking-[0.12em]">Emerald Global Capital LLC</div>
            </div>
          </div>
          <h1 className="font-serif text-4xl font-light text-primary-foreground mb-1">
            Wealth Structure <em className="text-accent italic">Design™</em>
          </h1>
          <div className="text-primary-foreground/50 text-[11px] tracking-wider uppercase mt-2">Client Intake Summary & Proposal Brief</div>
          <div className="gold-line my-4" />
          <div className="flex gap-10 text-primary-foreground/70 text-xs">
            <div><strong className="text-primary-foreground">{submission.client_name}</strong></div>
            <div>{submission.client_email}</div>
            <div>Submitted {new Date(submission.submitted_at).toLocaleDateString()}</div>
          </div>
        </div>

        {/* Executive snapshot */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Net Worth', value: submission.client_net_worth_range || '—' },
            { label: 'Annual Income', value: submission.client_annual_income_range || '—' },
            { label: 'Risk Level', value: riskLevel ? `${riskLevel}/5` : '—' },
            { label: 'Urgency', value: urgencyLevel ? `${urgencyLevel}/5` : '—' },
          ].map(item => (
            <div key={item.label} className="bg-card border border-border-strong p-4">
              <div className="text-[9px] tracking-[0.2em] uppercase text-accent font-semibold mb-1">{item.label}</div>
              <div className="text-lg font-serif text-primary-dark font-semibold">{item.value}</div>
            </div>
          ))}
        </div>

        {/* Visual: Priorities */}
        {r.priorities && (r.priorities as string[]).length > 0 && (
          <div className="mb-10">
            <div className="text-[10px] tracking-[0.25em] uppercase text-accent font-semibold mb-4">Strategic Priorities</div>
            <div className="flex flex-wrap gap-2">
              {(r.priorities as string[]).map((p: string) => (
                <span key={p} className="px-4 py-2 bg-primary text-primary-foreground text-xs font-semibold tracking-wide">{p}</span>
              ))}
            </div>
          </div>
        )}

        {/* Risk & Urgency visual bars */}
        <div className="grid grid-cols-2 gap-6 mb-10">
          <div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-accent font-semibold mb-2">Liability Risk Level</div>
            <div className="flex gap-0">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`flex-1 h-3 ${i <= (riskLevel || 0) ? 'bg-primary' : 'bg-border'}`} />
              ))}
            </div>
            <div className="flex justify-between text-[9px] text-ink-muted mt-1"><span>Minimal</span><span>High</span></div>
          </div>
          <div>
            <div className="text-[10px] tracking-[0.2em] uppercase text-accent font-semibold mb-2">Implementation Urgency</div>
            <div className="flex gap-0">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`flex-1 h-3 ${i <= (urgencyLevel || 0) ? 'bg-accent' : 'bg-border'}`} />
              ))}
            </div>
            <div className="flex justify-between text-[9px] text-ink-muted mt-1"><span>No Rush</span><span>Urgent</span></div>
          </div>
        </div>

        {/* Detailed sections */}
        {Object.entries(SECTION_MAP).map(([key, section]) => {
          const hasData = section.fields.some(f => {
            const v = r[f.key];
            return v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);
          });
          if (!hasData) return null;
          return (
            <div key={key} className="mb-8">
              <div className="text-[10px] tracking-[0.25em] uppercase text-accent font-semibold mb-1">{section.title}</div>
              <div className="border-t border-border pt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {section.fields.map(f => {
                    const val = r[f.key];
                    if (val === undefined || val === null || val === '' || (Array.isArray(val) && val.length === 0)) return null;
                    return (
                      <div key={f.key}>
                        <div className="text-[10px] text-ink-muted font-semibold tracking-wide uppercase">{f.label}</div>
                        <div className="text-[13px] text-ink-soft leading-relaxed mt-0.5">{formatValue(val)}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-border text-center">
          <div className="font-serif text-sm text-ink-muted tracking-wide">B³xWiser <span className="text-accent">×</span> Emerald Global Capital</div>
          <div className="text-[9px] text-ink-muted tracking-[0.15em] uppercase mt-1">Confidential · Attorney-Advisory Privilege · 848 Brickell Ave PH5 · Miami, FL 33131</div>
        </div>
      </div>
    </div>
  );
};

export default ProposalSummary;
