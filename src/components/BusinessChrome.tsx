import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function BusinessHeader() {
  return <header className="bg-primary-dark text-primary-foreground border-b border-accent/30"><div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-5"><Link to="/" className="flex items-center gap-3"><span className="border border-accent text-accent font-serif text-2xl w-12 h-12 flex items-center justify-center">B³</span><span><span className="block font-serif text-xl">B3xWiser</span><span className="block text-[10px] text-accent tracking-wider">A 1st Class Group Company</span></span></Link><Button asChild variant="ghost" className="text-primary-foreground text-xs"><Link to="/business-trust">Begin the intake <ArrowUpRight /></Link></Button></div></header>;
}
export function BusinessFooter() {
  return <footer className="border-t border-border px-6 py-8"><div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-5 justify-between"><div><div className="font-serif text-xl text-primary-dark">B3xWiser</div><p className="text-xs text-ink-muted mt-1">A 1st Class Group Company</p><p className="text-xs text-ink-muted mt-4 max-w-2xl leading-relaxed">Submitting information does not create a legal, tax, investment or advisory engagement. Any services require a separate written agreement.</p></div><Button asChild variant="link" className="self-start"><Link to="/login">Advisor Login <ArrowUpRight /></Link></Button></div></footer>;
}