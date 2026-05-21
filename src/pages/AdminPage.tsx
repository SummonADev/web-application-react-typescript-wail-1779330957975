import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, BarChart2, FileText, Trash2, Lock } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import { storage } from '@/lib/storage';

const ADMIN_PASSWORD = 'dapperdogadmin';

export default function AdminPage() {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState('');
  const [tab, setTab] = useState<'waitlist' | 'surveys' | 'events'>('waitlist');

  const waitlist = storage.getWaitlist();
  const surveys = storage.getSurveys();
  const events = storage.getEvents();

  function handleLogin() {
    if (pw === ADMIN_PASSWORD) {
      setAuthed(true);
      setPwError('');
    } else {
      setPwError('Incorrect password');
    }
  }

  function handleClearAll() {
    if (window.confirm('Clear ALL data? This cannot be undone.')) {
      storage.clearAll();
      navigate('/');
    }
  }

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Navbar />
        <Card style={{ maxWidth: 360, width: '100%', margin: '0 24px' } as React.CSSProperties}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Lock size={40} style={{ color: 'var(--color-accent)', marginBottom: 12 }} />
            <h1 style={{ fontWeight: 800, fontSize: 'var(--text-2xl)' }}>Admin Access</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>Enter the admin password to continue.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input label="Password" type="password" value={pw} onChange={e => setPw(e.target.value)} error={pwError} placeholder="••••••••" />
            <Button variant="accent" fullWidth onClick={handleLogin}>Unlock</Button>
            <Button variant="ghost" fullWidth onClick={() => navigate('/')}>Back to Home</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: 80 }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 4 }}>Admin Dashboard</h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>DapperDog internal data viewer</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleClearAll}>
            <Trash2 size={16} /> Clear All Data
          </Button>
        </div>

        {/* Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Users size={22} style={{ color: 'var(--color-accent)' }} />
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Waitlist</p>
                <p style={{ fontWeight: 800, fontSize: 'var(--text-2xl)' }}>{waitlist.length}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <FileText size={22} style={{ color: 'var(--color-accent)' }} />
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Surveys</p>
                <p style={{ fontWeight: 800, fontSize: 'var(--text-2xl)' }}>{surveys.length}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <BarChart2 size={22} style={{ color: 'var(--color-accent)' }} />
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Events</p>
                <p style={{ fontWeight: 800, fontSize: 'var(--text-2xl)' }}>{events.length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {(['waitlist', 'surveys', 'events'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '8px 20px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                cursor: 'pointer',
                background: tab === t ? 'var(--color-accent)' : 'var(--color-surface)',
                color: tab === t ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                transition: 'all var(--transition-fast)',
              }}
            >{t.charAt(0).toUpperCase() + t.slice(1)}</button>
          ))}
        </div>

        {tab === 'waitlist' && (
          <Card>
            {waitlist.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '24px 0' }}>No waitlist entries yet.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                      {['Name', 'Email', 'Dog', 'Breed', 'Interested In', 'Date'].map(h => (
                        <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 700, color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {waitlist.map(entry => (
                      <tr key={entry.id} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
                        <td style={{ padding: '10px 12px', fontWeight: 600 }}>{entry.name}</td>
                        <td style={{ padding: '10px 12px' }}>{entry.email}</td>
                        <td style={{ padding: '10px 12px' }}>{entry.dogName || '—'}</td>
                        <td style={{ padding: '10px 12px' }}>{entry.dogBreed || '—'}</td>
                        <td style={{ padding: '10px 12px' }}>
                          {entry.interestedIn ? <Badge variant="accent">{entry.interestedIn}</Badge> : '—'}
                        </td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                          {new Date(entry.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}

        {tab === 'surveys' && (
          <Card>
            {surveys.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '24px 0' }}>No survey responses yet.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                      {['User', 'Current Solution', 'Frustration', 'Willing to Pay', 'Heard From', 'Date'].map(h => (
                        <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 700, color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {surveys.map(s => (
                      <tr key={s.id} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
                        <td style={{ padding: '10px 12px' }}>{s.userId}</td>
                        <td style={{ padding: '10px 12px' }}>{s.currentSolution || '—'}</td>
                        <td style={{ padding: '10px 12px' }}>{s.biggestFrustration || '—'}</td>
                        <td style={{ padding: '10px 12px' }}>{s.willingToPay || '—'}</td>
                        <td style={{ padding: '10px 12px' }}>{s.hearAboutUs || '—'}</td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                          {new Date(s.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}

        {tab === 'events' && (
          <Card>
            {events.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: '24px 0' }}>No events tracked yet.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                      {['Event', 'Data', 'Time'].map(h => (
                        <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 700, color: 'var(--color-text-secondary)' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {events.slice().reverse().map((ev, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
                        <td style={{ padding: '10px 12px', fontWeight: 600 }}>{ev.name}</td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-secondary)' }}>
                          {ev.data ? JSON.stringify(ev.data) : '—'}
                        </td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                          {new Date(ev.timestamp).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
