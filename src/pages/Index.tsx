import React, { useState } from 'react';
import { IntakeFormProvider, useIntakeForm } from '@/context/IntakeFormContext';
import { IntakeHeader, ProgressBar, IntakeFooter, ThankYou } from '@/components/intake/IntakeChrome';
import { Section1 } from '@/components/intake/Section1';
import { Section2 } from '@/components/intake/Section2';
import { Section3 } from '@/components/intake/Section3';
import { Section4 } from '@/components/intake/Section4';
import { Section5 } from '@/components/intake/Section5';
import { Section6 } from '@/components/intake/Section6';
import { Section7 } from '@/components/intake/Section7';
import { Section8 } from '@/components/intake/Section8';
import { Section9 } from '@/components/intake/Section9';
import { Section10 } from '@/components/intake/Section10';
import { Section11 } from '@/components/intake/Section11';
import { Section12 } from '@/components/intake/Section12';
import { Section13 } from '@/components/intake/Section13';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const IntakeFormContent: React.FC = () => {
  const { currentSection, goTo, data } = useIntakeForm();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting) return;
    
    // Validate required fields
    if (!data.fullName || !data.email || !data.phone || !data.maritalStatus || !data.stateOfResidence || !data.netWorth) {
      toast.error('Please complete all required fields before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const submissionId = crypto.randomUUID();
      const referringAdvisorEmail = (data.referringAdvisorEmail as string) || null;
      const submission = {
        id: submissionId,
        client_name: data.fullName as string,
        client_email: data.email as string,
        client_phone: (data.phone as string) || null,
        client_dob: (data.dob as string) || null,
        client_state: (data.stateOfResidence as string) || null,
        client_citizenship: (data.citizenship as string) || null,
        client_tax_filing_status: (data.taxFilingStatus as string) || null,
        client_marital_status: (data.maritalStatus as string) || null,
        client_net_worth_range: (data.netWorth as string) || null,
        client_annual_income_range: (data.annualIncome as string) || null,
        referring_advisor_name: (data.referringAdvisorName as string) || null,
        referring_advisor_email: referringAdvisorEmail,
        form_responses: JSON.parse(JSON.stringify(data)),
      };
      const { error } = await supabase.from('intake_submissions').insert(submission);

      if (error) throw error;
      
      // Send email notification to primary advisor
      const proposalUrl = `${window.location.origin}/proposal`;
      const emailData = {
        clientName: data.fullName,
        clientEmail: data.email,
        clientPhone: data.phone,
        netWorth: data.netWorth,
        stateOfResidence: data.stateOfResidence,
        referringAdvisorName: data.referringAdvisorName,
        proposalUrl,
      };

      await supabase.functions.invoke('send-transactional-email', {
        body: {
          templateName: 'intake-notification',
          recipientEmail: 'lavonne@b3xwiser.com',
          idempotencyKey: `intake-notify-${submissionId}`,
          templateData: emailData,
        },
      });

      // Send to referring advisor if provided
      if (referringAdvisorEmail) {
        await supabase.functions.invoke('send-transactional-email', {
          body: {
            templateName: 'intake-notification',
            recipientEmail: referringAdvisorEmail,
            idempotencyKey: `intake-notify-ref-${submissionId}`,
            templateData: emailData,
          },
        });
      }

      // Push to Notion CRM
      await supabase.functions.invoke('sync-notion-crm', {
        body: {
          submissionId,
          clientName: data.fullName,
          clientEmail: data.email,
          clientPhone: data.phone,
          stateOfResidence: data.stateOfResidence,
          netWorth: data.netWorth,
          maritalStatus: data.maritalStatus,
          referringAdvisorName: data.referringAdvisorName,
          referringAdvisorEmail,
        },
      }).catch(err => console.warn('Notion sync failed (non-blocking):', err));
      toast.success('Intake submitted successfully!');
      setSubmitted(true);
      goTo(14);
    } catch (err: any) {
      console.error('Submission error:', err);
      toast.error('Failed to submit intake. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted && currentSection === 14) {
    return <ThankYou />;
  }

  return (
    <>
      {currentSection === 1 && <Section1 />}
      {currentSection === 2 && <Section2 />}
      {currentSection === 3 && <Section3 />}
      {currentSection === 4 && <Section4 />}
      {currentSection === 5 && <Section5 />}
      {currentSection === 6 && <Section6 />}
      {currentSection === 7 && <Section7 />}
      {currentSection === 8 && <Section8 />}
      {currentSection === 9 && <Section9 />}
      {currentSection === 10 && <Section10 />}
      {currentSection === 11 && <Section11 />}
      {currentSection === 12 && <Section12 />}
      {currentSection === 13 && <Section13 onSubmit={handleSubmit} />}
    </>
  );
};

const Index = () => {
  return (
    <IntakeFormProvider>
      <div className="min-h-screen bg-background">
        <IntakeHeader />
        <ProgressBar />
        <div className="max-w-[900px] mx-auto px-10 pb-20">
          <IntakeFormContent />
        </div>
        <IntakeFooter />
      </div>
    </IntakeFormProvider>
  );
};

export default Index;
