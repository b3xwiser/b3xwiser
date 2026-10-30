import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BusinessHeader, BusinessFooter } from '@/components/BusinessChrome';
import structureImage from '@/assets/structure-still-life.jpg';

export default function BusinessLanding() {
  return <div className="min-h-screen bg-background"><BusinessHeader /><main>
    <section className="relative isolate bg-primary-dark text-primary-foreground overflow-hidden">
      <img src={structureImage} width={1536} height={1024} alt="A brass architectural framework on an emerald desk" className="absolute inset-0 h-full w-full object-cover object-right opacity-35 sm:opacity-65" />
      <div className="relative max-w-6xl mx-auto px-6 py-16 sm:py-20 lg:py-24">
        <p className="text-xs uppercase tracking-[0.18em] text-accent mb-5">B3xWiser · Business Trust Readiness</p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-xl">Documents do not create structure. <em className="text-accent">Decisions do.</em></h1>
        <p className="mt-6 text-sm sm:text-base leading-relaxed max-w-lg text-primary-foreground/90">Settle who controls what, what the trust owns, how value moves, and what happens next.</p>
        <div className="flex flex-col sm:flex-row gap-3 mt-8 items-start"><Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent-light"><Link to="/business-trust">Begin the intake <ArrowRight /></Link></Button><Button asChild size="lg" variant="outline" className="bg-primary-dark/70 border-primary-foreground/40 text-primary-foreground"><Link to="/guide">Get the 12-decision guide <ArrowUpRight /></Link></Button></div>
        <Link to="/wealth-structure" className="inline-block mt-7 text-xs underline underline-offset-4 text-primary-foreground/80">Looking for the comprehensive wealth intake?</Link>
      </div>
    </section>
    <section className="max-w-6xl mx-auto px-6 py-12 sm:py-16"><div className="flex flex-col sm:flex-row gap-5 justify-between border-b border-border pb-7"><p className="text-xs uppercase tracking-wider text-primary font-semibold">Before drafting</p><h2 className="font-serif text-3xl text-primary-dark max-w-xl">Begin with the decisions that hold the structure together.</h2></div><div className="grid sm:grid-cols-3 gap-8 mt-8">{[{n:'01',title:'Control',text:'Who makes decisions, who provides oversight, and who steps in next?'},{n:'02',title:'Ownership',text:'What might the trust own, and which agreements need coordination?'},{n:'03',title:'Continuity',text:'How should value move and what should happen when circumstances change?'}].map(item => <div key={item.n}><span className="font-serif text-accent text-2xl">{item.n}</span><h3 className="font-serif text-2xl mt-3 text-primary-dark">{item.title}</h3><p className="text-sm text-ink-muted leading-relaxed mt-2">{item.text}</p></div>)}</div></section>
  </main><BusinessFooter /></div>;
}