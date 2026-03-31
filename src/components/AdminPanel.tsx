import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface UserWithRoles {
  id: string;
  email: string;
  created_at: string;
  roles: string[];
}

const AVAILABLE_ROLES = ['admin', 'advisor', 'user'] as const;

const AdminPanel: React.FC = () => {
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('manage-roles', {
        body: { action: 'list_users' },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setUsers(data.users || []);
    } catch (err: any) {
      toast.error('Failed to load users: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const assignRole = async (userId: string, role: string) => {
    setActionLoading(`${userId}-${role}`);
    try {
      const { data, error } = await supabase.functions.invoke('manage-roles', {
        body: { action: 'assign_role', user_id: userId, role },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      toast.success('Role assigned');
      await fetchUsers();
    } catch (err: any) {
      toast.error('Failed: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  const removeRole = async (userId: string, role: string) => {
    setActionLoading(`${userId}-${role}`);
    try {
      const { data, error } = await supabase.functions.invoke('manage-roles', {
        body: { action: 'remove_role', user_id: userId, role },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      toast.success('Role removed');
      await fetchUsers();
    } catch (err: any) {
      toast.error('Failed: ' + err.message);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-ink-muted text-sm">Loading users…</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-serif text-2xl text-primary-dark">User & Role Management</h2>
        <p className="text-ink-muted text-xs mt-1">{users.length} registered user{users.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="border border-border-strong overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-primary-dark text-primary-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Joined</th>
                <th className="text-left py-3 px-4">Current Roles</th>
                <th className="text-left py-3 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u.id} className={`border-t border-border text-[12px] text-ink ${i % 2 === 0 ? 'bg-card' : 'bg-background'}`}>
                  <td className="py-3 px-4 font-medium">{u.email}</td>
                  <td className="py-3 px-4 text-ink-muted">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      {u.roles.length === 0 && <span className="text-ink-muted text-[10px]">No roles</span>}
                      {u.roles.map(role => (
                        <span key={role} className="inline-flex items-center gap-1 bg-accent/15 text-accent text-[10px] font-semibold tracking-[0.08em] uppercase px-2.5 py-1">
                          {role}
                          <button
                            onClick={() => removeRole(u.id, role)}
                            disabled={actionLoading === `${u.id}-${role}`}
                            className="ml-1 text-accent hover:text-destructive transition-colors disabled:opacity-50"
                            title={`Remove ${role} role`}
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      {AVAILABLE_ROLES.filter(r => !u.roles.includes(r)).map(role => (
                        <button
                          key={role}
                          onClick={() => assignRole(u.id, role)}
                          disabled={actionLoading === `${u.id}-${role}`}
                          className="border border-border-strong text-[10px] font-semibold tracking-[0.08em] uppercase px-2.5 py-1 text-ink-muted hover:bg-accent/10 hover:text-accent hover:border-accent transition-all disabled:opacity-50"
                        >
                          + {role}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
