import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      toast.error(error.message);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="intake-header-bg p-8 mb-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 border-2 border-accent flex items-center justify-center font-serif text-base font-semibold text-accent">B³</div>
            <div>
              <div className="text-primary-foreground/90 text-[11px] font-semibold tracking-[0.18em] uppercase">B3xWiser Inc.</div>
              <div className="text-accent text-[10px] tracking-[0.12em]">Advisor Portal</div>
            </div>
          </div>
          <h1 className="font-serif text-2xl text-primary-foreground font-light">Sign In</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-card border border-border-strong p-8 space-y-5">
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.15em] uppercase text-ink-muted mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full bg-card border border-border-strong py-3 px-4 text-[13px] text-ink outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
              placeholder="advisor@b3xwiser.com"
            />
          </div>
          <div>
            <label className="block text-[10px] font-semibold tracking-[0.15em] uppercase text-ink-muted mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full bg-card border border-border-strong py-3 px-4 text-[13px] text-ink outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-3 text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
