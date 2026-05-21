import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { PawPrint, Menu, X, ChevronRight } from 'lucide-react';
import { storage } from '@/lib/storage';
import Button from '@/components/ui/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const user = storage.getUser();

  function handleCTA() {
    storage.trackEvent('landing_cta_click');
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/onboarding');
    }
  }

  return (
    <nav className={`${styles.nav} ${isLanding ? styles.navDark : styles.navLight}`}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <PawPrint size={22} />
          <span>DapperDog</span>
        </Link>

        <div className={styles.desktopLinks}>
          {!isLanding && user && (
            <>
              <Link to="/dashboard" className={styles.navLink}>Dashboard</Link>
              <Link to="/fit-quiz" className={styles.navLink}>Fit Quiz</Link>
            </>
          )}
          {isLanding && (
            <>
              <a href="#how-it-works" className={styles.navLink}>How It Works</a>
              <a href="#pricing" className={styles.navLink}>Pricing</a>
              <a href="#social-proof" className={styles.navLink}>Reviews</a>
            </>
          )}
        </div>

        <div className={styles.actions}>
          {user ? (
            <Button variant="accent" size="sm" onClick={() => navigate('/dashboard')}>
              My Dashboard
            </Button>
          ) : (
            <Button variant="accent" size="sm" onClick={handleCTA}>
              Get Your Fit <ChevronRight size={16} />
            </Button>
          )}
          <button className={styles.mobileToggle} onClick={() => setMobileOpen(v => !v)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          {isLanding && (
            <>
              <a href="#how-it-works" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>How It Works</a>
              <a href="#pricing" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Pricing</a>
              <a href="#social-proof" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Reviews</a>
            </>
          )}
          {!isLanding && user && (
            <>
              <Link to="/dashboard" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Dashboard</Link>
              <Link to="/fit-quiz" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Fit Quiz</Link>
            </>
          )}
          <div style={{ padding: '12px 0' }}>
            <Button variant="accent" onClick={handleCTA} fullWidth>
              Get Your Fit <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
