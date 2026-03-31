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
import { toast } from 'sonner';

const IntakeFormContent: React.FC = () => {
  const { currentSection, goTo, data } = useIntakeForm();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // For now, log data. Will wire to database once Cloud is enabled.
    console.log('Form submitted:', data);
    toast.success('Intake submitted successfully!');
    setSubmitted(true);
    goTo(14);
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
