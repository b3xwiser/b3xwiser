import React, { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import AdminPanel from '@/components/AdminPanel';

interface Submission {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  client_state: string | null;
  client_marital_status: string | null;
  client_net_worth_range: string | null;
  referring_advisor_name: string | null;
  referring_advisor_email: string | null;
  status: string;
  submitted_at: string;
}

const Dashboard: React.FC = () => {
  const { user, isAdvisor, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'submissions' | 'admin'>('submissions');

  // Check if user has admin role
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    if (!user) return;
    const checkAdmin = async () => {
      const { data } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', user.id);
      setIsAdmin((data || []).some((r: any) => r.role === 'admin'));
    };
    checkAdmin();
  }, [user]);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user || !isAdvisor) return;
    const fetchSubmissions = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('intake_submissions')
        .select('id, client_name, client_email, client_phone, client_state, client_marital_status, client_net_worth_range, referring_advisor_name, referring_advisor_email, status, submitted_at')
        .order('submitted_at', { ascending: false });
      if (error) {
        toast.error('Failed to load submissions');
        console.error(error);
      } else {
        setSubmissions(data || []);
      }
      setLoading(false);
    };
    fetchSubmissions();
  }, [user, isAdvisor]);

  if (authLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center text-ink-muted text-sm">Loading…</div>;
  }

  if (!isAdvisor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-ink-muted text-sm">You do not have advisor access.</p>
          <button onClick={signOut} className="text-accent text-xs underline">Sign out</button>
        </div>
      </div>
    );
  }

  const filtered = submissions.filter(s =>
    s.client_name.toLowerCase().includes(search.toLowerCase()) ||
    s.client_email.toLowerCase().includes(search.toLowerCase()) ||
    (s.client_state || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="intake-header-bg py-6 px-8">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 border-2 border-accent flex items-center justify-center font-serif text-sm font-semibold text-accent">B³</div>
            <div>
              <div className="text-primary-foreground/90 text-[11px] font-semibold tracking-[0.18em] uppercase">B3xWiser Inc.</div>
              <div className="text-accent text-[10px] tracking-[0.12em]">Advisor Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-primary-foreground/50 text-[11px]">{user?.email}</span>
            <button onClick={signOut} className="text-accent text-[10px] tracking-[0.12em] uppercase font-semibold hover:text-accent/80 transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-[1200px] mx-auto px-8 pt-6">
        <div className="flex gap-0 border-b border-border">
          <button
            onClick={() => setTab('submissions')}
            className={`px-6 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors border-b-2 -mb-px ${
              tab === 'submissions'
                ? 'border-accent text-accent'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            Client Submissions
          </button>
          {isAdmin && (
            <button
              onClick={() => setTab('admin')}
              className={`px-6 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors border-b-2 -mb-px ${
                tab === 'admin'
                  ? 'border-accent text-accent'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              User Management
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-8 py-8">
        {tab === 'admin' && isAdmin ? (
          <AdminPanel />
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="font-serif text-2xl text-primary-dark">Client Submissions</h1>
                <p className="text-ink-muted text-xs mt-1">{submissions.length} total intake{submissions.length !== 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const headers = ['Name','Email','Phone','State','Net Worth','Referring Advisor','Referring Advisor Email','Status','Submitted'];
                    const rows = filtered.map(s => [
                      s.client_name, s.client_email, s.client_phone || '', s.client_state || '',
                      s.client_net_worth_range || '', s.referring_advisor_name || '', s.referring_advisor_email || '',
                      s.status, new Date(s.submitted_at).toLocaleDateString(),
                    ]);
                    const csv = [headers, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
                    const blob = new Blob([csv], { type: 'text/csv' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `b3xwiser-submissions-${new Date().toISOString().slice(0,10)}.csv`;
                    a.click();
                    URL.revokeObjectURL(url);
                    toast.success('CSV exported');
                  }}
                  className="border border-border-strong text-[10px] font-semibold tracking-[0.12em] uppercase px-4 py-2.5 text-ink-muted hover:bg-accent/10 hover:text-accent hover:border-accent transition-all"
                >
                  Export CSV
                </button>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by name, email, or state…"
                  className="bg-card border border-border-strong py-2.5 px-4 text-[12px] text-ink outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10 w-72"
                />
              </div>
            </div>

            {loading ? (
              <div className="text-center py-20 text-ink-muted text-sm">Loading submissions…</div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 text-ink-muted text-sm">No submissions found.</div>
            ) : (
              <div className="border border-border-strong overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-primary-dark text-primary-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                        <th className="text-left py-3 px-4">Client Name</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Phone</th>
                        <th className="text-left py-3 px-4">State</th>
                        <th className="text-left py-3 px-4">Net Worth</th>
                        <th className="text-left py-3 px-4">Ref. Advisor</th>
                        <th className="text-left py-3 px-4">Status</th>
                        <th className="text-left py-3 px-4">Submitted</th>
                        <th className="text-left py-3 px-4">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((s, i) => (
                        <tr key={s.id} className={`border-t border-border text-[12px] text-ink ${i % 2 === 0 ? 'bg-card' : 'bg-background'} hover:bg-accent/5 transition-colors`}>
                          <td className="py-3 px-4 font-medium">{s.client_name}</td>
                          <td className="py-3 px-4 text-ink-muted">{s.client_email}</td>
                          <td className="py-3 px-4 text-ink-muted">{s.client_phone || '—'}</td>
                          <td className="py-3 px-4">{s.client_state || '—'}</td>
                          <td className="py-3 px-4">{s.client_net_worth_range || '—'}</td>
                          <td className="py-3 px-4 text-ink-muted">{s.referring_advisor_name || '—'}</td>
                          <td className="py-3 px-4">
                            <span className="inline-block bg-accent/15 text-accent text-[10px] font-semibold tracking-[0.08em] uppercase px-2.5 py-1">
                              {s.status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-ink-muted">{new Date(s.submitted_at).toLocaleDateString()}</td>
                          <td className="py-3 px-4">
                            <Link
                              to={`/proposal?id=${s.id}`}
                              className="text-accent text-[11px] font-semibold hover:underline"
                            >
                              View →
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
