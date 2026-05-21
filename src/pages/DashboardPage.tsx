import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrint, Ruler, Package, Star, ChevronRight, LogOut } from 'lucide-react';
import { storage } from '@/lib/storage';
import { PRODUCTS } from '@/lib/products';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => storage.getUser());
  const fitResults = storage.getFitResults();

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
        <Navbar />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
          <Card style={{ maxWidth: 400, width: '100%', margin: '0 24px', textAlign: 'center', padding: '48px 24px' } as React.CSSProperties}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🐾</div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 8 }}>No Profile Found</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Create your dog's profile to get started.</p>
            <Button variant="accent" onClick={() => navigate('/onboarding')}>Create Profile →</Button>
          </Card>
        </div>
      </div>
    );
  }

  const latestFit = fitResults[fitResults.length - 1];
  const recommendedProducts = PRODUCTS.slice(0, 3);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-background)' }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '96px 24px 48px' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 4 }}>Welcome back</div>
            <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 900, letterSpacing: '-0.025em' }}>{user.name}'s Dashboard</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: 4 }}>Managing {user.dogName}'s wardrobe ✨</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => { storage.clearUser(); setUser(null); }}
          >
            <LogOut size={16} /> Sign Out
          </Button>
        </div>

        {/* Dog Profile Card */}
        <Card elevated style={{ marginBottom: 32 } as React.CSSProperties}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--gradient-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 }}>🐶</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4, flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 800 }}>{user.dogName}</h2>
                <Badge variant="accent">{user.dogBreed}</Badge>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>Owner: {user.name} · {user.email}</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/fit-quiz')}>
              <Ruler size={16} /> Take Fit Quiz
            </Button>
          </div>
        </Card>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
          {[
            { icon: <Ruler size={20} />, label: 'Fit Quizzes Taken', value: fitResults.length },
            { icon: <Package size={20} />, label: 'Products Saved', value: 0 },
            { icon: <Star size={20} />, label: 'Style Score', value: latestFit ? '98%' : 'N/A' },
          ].map(stat => (
            <Card key={stat.label}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, color: 'var(--color-accent)' }}>{stat.icon}</div>
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, letterSpacing: '-0.02em' }}>{stat.value}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Fit Result */}
        {latestFit ? (
          <Card elevated style={{ marginBottom: 32 } as React.CSSProperties}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>Latest Fit Result</h3>
              <Badge variant="success">Size {latestFit.recommendedSize}</Badge>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
              {Object.entries(latestFit.measurements).map(([key, val]) => (
                <div key={key} style={{ background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-md)', padding: '12px 16px' }}>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'capitalize', marginBottom: 4 }}>{key.replace(/([A-Z])/g, ' $1')}</div>
                  <div style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>{val}"</div>
                </div>
              ))}
            </div>
          </Card>
        ) : (
          <Card style={{ marginBottom: 32, textAlign: 'center', padding: '48px 24px' } as React.CSSProperties}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📏</div>
            <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 8 }}>No Fit Results Yet</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Take the fit quiz to get personalized size recommendations.</p>
            <Button variant="accent" onClick={() => navigate('/fit-quiz')}>Start Fit Quiz →</Button>
          </Card>
        )}

        {/* Recommended Products */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>Recommended For {user.dogName}</h3>
            <Button variant="ghost" size="sm">View All <ChevronRight size={16} /></Button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
            {recommendedProducts.map(product => (
              <Card key={product.id} elevated onClick={() => {}}>
                <div style={{ fontSize: 48, textAlign: 'center', padding: '24px 0 16px' }}>{product.imageEmoji}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                  <h4 style={{ fontWeight: 700 }}>{product.name}</h4>
                  {product.badge && <Badge variant="accent">{product.badge}</Badge>}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 12 }}>{product.description}</p>
                <div style={{ fontWeight: 800, color: 'var(--color-accent)', fontSize: 'var(--text-lg)' }}>${(product.price / 100).toFixed(2)}</div>
              </Card>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
