import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PawPrint, Ruler, ShoppingBag, BarChart2, LogOut } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { storage } from '@/lib/storage';
import { PRODUCTS } from '@/lib/products';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user] = useState(() => storage.getUser());
  const [fitResults] = useState(() => storage.getFitResults());

  if (!user) {
    navigate('/');
    return null;
  }

  const latestFit = fitResults[fitResults.length - 1] || null;
  const recommendedProducts = PRODUCTS.filter(p =>
    !latestFit || p.sizes.includes(latestFit.size)
  ).slice(0, 3);

  function handleLogout() {
    storage.clearUser();
    navigate('/');
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: 80 }}>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 4 }}>
              Welcome back, {user.name}! 🐾
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>Here's {user.dogName || 'your pup'}'s style dashboard.</p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <Button variant="secondary" size="sm" onClick={() => navigate('/fit-quiz')}>
              <Ruler size={16} /> Retake Fit Quiz
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut size={16} /> Sign Out
            </Button>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--color-accent-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <PawPrint size={22} />
              </div>
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Dog</p>
                <p style={{ fontWeight: 700 }}>{user.dogName || '—'}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--color-accent-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <Ruler size={22} />
              </div>
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Current Size</p>
                <p style={{ fontWeight: 700 }}>{latestFit ? latestFit.size : 'Not measured'}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--color-accent-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <BarChart2 size={22} />
              </div>
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Fit Score</p>
                <p style={{ fontWeight: 700 }}>{latestFit ? `${latestFit.fitScore}%` : '—'}</p>
              </div>
            </div>
          </Card>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: 'var(--color-accent-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <ShoppingBag size={22} />
              </div>
              <div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Quizzes Taken</p>
                <p style={{ fontWeight: 700 }}>{fitResults.length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Fit Results */}
        {latestFit && (
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 16 }}>Latest Fit Result</h2>
            <Card>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 20 }}>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Size</p>
                  <p style={{ fontWeight: 800, fontSize: 'var(--text-2xl)', color: 'var(--color-accent)' }}>{latestFit.size}</p>
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Neck</p>
                  <p style={{ fontWeight: 700 }}>{latestFit.neckIn}"</p>
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Chest</p>
                  <p style={{ fontWeight: 700 }}>{latestFit.chestIn}"</p>
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Back</p>
                  <p style={{ fontWeight: 700 }}>{latestFit.backIn}"</p>
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Style</p>
                  <p style={{ fontWeight: 700 }}>{latestFit.recommendedStyle}</p>
                </div>
                <div>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Fit Score</p>
                  <ProgressBar value={latestFit.fitScore} />
                </div>
              </div>
            </Card>
          </div>
        )}

        {!latestFit && (
          <Card style={{ marginBottom: 32, textAlign: 'center', padding: '48px 24px' } as React.CSSProperties}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📏</div>
            <h2 style={{ fontWeight: 700, marginBottom: 8 }}>No Fit on File Yet</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 20 }}>Take the Fit Quiz to get your perfect size recommendation.</p>
            <Button variant="accent" onClick={() => navigate('/fit-quiz')}>Take the Fit Quiz →</Button>
          </Card>
        )}

        {/* Recommended Products */}
        <div>
          <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 16 }}>Recommended for {user.dogName || 'Your Pup'}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {recommendedProducts.map(product => (
              <Card key={product.id} elevated>
                <div style={{ fontSize: 48, textAlign: 'center', marginBottom: 12 }}>{product.emoji}</div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
                  <h3 style={{ fontWeight: 700 }}>{product.name}</h3>
                  <Badge variant="accent">${product.price}</Badge>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 12 }}>{product.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {product.sizes.map(s => (
                    <span key={s} style={{
                      padding: '2px 8px',
                      background: latestFit?.size === s ? 'var(--color-accent-subtle)' : 'var(--color-border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      color: latestFit?.size === s ? '#8b6914' : 'var(--color-text-secondary)',
                    }}>{s}</span>
                  ))}
                </div>
                <Button variant="primary" fullWidth size="sm">Add to Cart</Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
