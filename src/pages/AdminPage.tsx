import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '@/lib/storage';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const ADMIN_PASS = 'dapper2024';

export default function AdminPage() {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState('');
  const [passError, setPassError] = useState('');
  const [tab, setTab] = useState<'waitlist' | 'fit' | 'surveys' | 'events'>('waitlist');

  function handleLogin() {
    if (pass === ADMIN_PASS) {
      setAuthed(true);
      storage.trackEvent('admin_login');
    } else {
      setPassError('Incorrect password');
    }
  }

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--color-background)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Card style={{ maxWidth: 360, width: '100%', margin: '0 24px' } as React.CSSProperties}>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800, marginBottom: 24 }}>Admin Login</h2>
          <input
            type="password"
            placeholder="Password"
            value={pass}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            style={{ width: '100%', padding: '10px 14px', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', marginBottom: 8, fontSize: 'var(--text-base)' }}
          />
          {passError && <p style={{ color: 'var(--color-error)', fontSize: 'var(--text-sm)', marginBottom: 8 }}>{passError}</p>}
          <Button variant="accent" fullWidth onClick={handleLogin}>Login</Button>
        </Card>
      </div>
    );
  }

  const waitlist = storage.getWaitlist();
  const fitResults = storage.getFitResults();
  const surveys = storage.getSurveys();
  const events = storage.getEvents();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 24px 48px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 900 }}>Admin Dashboard</h1>
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>← Back to Site</Button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { label: 'Waitlist Signups', value: waitlist.length },
            { label: 'Fit Quizzes', value: fitResults.length },
            { label: 'Surveys', value: surveys.length },
            { label: 'Events Tracked', value: events.length },
          ].map(s => (
            <Card key={s.label}>
              <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 900, color: 'var(--color-accent)' }}>{s.value}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{s.label}</div>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
          {(['waitlist', 'fit', 'surveys', 'events'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '8px 18px',
                borderRadius: 'var(--radius-md)',
                fontWeight: 600,
                fontSize: 'var(--text-sm)',
                background: tab === t ? 'var(--color-accent)' : 'var(--color-surface-alt)',
                color: tab === t ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                border: 'none',
                cursor: 'pointer',
              }}
            >{t.charAt(0).toUpperCase() + t.slice(1)}</button>
          ))}
        </div>

        {/* Waitlist */}
        {tab === 'waitlist' && (
          <Card elevated>
            <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Waitlist ({waitlist.length})</h2>
            {waitlist.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)' }}>No signups yet.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border-subtle)' }}>
                      {['Name', 'Email', 'Dog', 'Breed', 'Interested In', 'Date'].map(h => (
                        <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: 'var(--color-text-muted)', fontWeight: 600 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {waitlist.map(e => (
                      <tr key={e.id} style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
                        <td style={{ padding: '10px 12px', fontWeight: 600 }}>{e.name}</td>
                        <td style={{ padding: '10px 12px' }}>{e.email}</td>
                        <td style={{ padding: '10px 12px' }}>{e.dogName}</td>
                        <td style={{ padding: '10px 12px' }}>{e.dogBreed}</td>
                        <td style={{ padding: '10px 12px' }}>{e.interestedIn && <Badge variant="accent">{e.interestedIn}</Badge>}</td>
                        <td style={{ padding: '10px 12px', color: 'var(--color-text-muted)' }}>{new Date(e.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        )}

        {/* Fit Results */}
        {tab === 'fit' && (
          <Card elevated>
            <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Fit Quiz Results ({fitResults.length})</h2>
            {fitResults.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)' }}>No fit quiz results yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {fitResults.map(r => (
                  <div key={r.id} style={{ background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-md)', padding: '12px 16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, flexWrap: 'wrap', gap: 8 }}>
                      <span style={{ fontWeight: 700 }}>{r.dogName} ({r.breed})</span>
                      <Badge variant="success">Size {r.recommendedSize}</Badge>
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                      {Object.entries(r.measurements).map(([k, v]) => `${k}: ${v}"`).join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Surveys */}
        {tab === 'surveys' && (
          <Card elevated>
            <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Survey Responses ({surveys.length})</h2>
            {surveys.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)' }}>No survey responses yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {surveys.map(s => (
                  <div key={s.id} style={{ background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-md)', padding: '12px 16px' }}>
                    <div style={{ fontWeight: 700, marginBottom: 8 }}>{s.userId}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8, fontSize: 'var(--text-sm)' }}>
                      {s.currentSolution && <div><span style={{ color: 'var(--color-text-muted)' }}>Current: </span>{s.currentSolution}</div>}
                      {s.biggestFrustration && <div><span style={{ color: 'var(--color-text-muted)' }}>Frustration: </span>{s.biggestFrustration}</div>}
                      {s.willingToPay && <div><span style={{ color: 'var(--color-text-muted)' }}>Budget: </span>{s.willingToPay}</div>}
                      {s.hearAboutUs && <div><span style={{ color: 'var(--color-text-muted)' }}>Source: </span>{s.hearAboutUs}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        {/* Events */}
        {tab === 'events' && (
          <Card elevated>
            <h2 style={{ fontWeight: 700, marginBottom: 16 }}>Event Log ({events.length})</h2>
            {events.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)' }}>No events tracked yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[...events].reverse().map((ev, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', borderBottom: '1px solid var(--color-border-subtle)', paddingBottom: 8 }}>
                    <Badge variant="default">{ev.name}</Badge>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{new Date(ev.ts).toLocaleString()}</span>
                    {ev.data && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>{JSON.stringify(ev.data)}</span>}
                  </div>
                ))}
              </div>
            )}
          </Card>
        )}

        <div style={{ marginTop: 32, textAlign: 'center' }}>
          <Button variant="ghost" size="sm" onClick={() => { storage.clearAll(); window.location.reload(); }}>🗑️ Clear All Data</Button>
        </div>
      </div>
    </div>
  );
}
