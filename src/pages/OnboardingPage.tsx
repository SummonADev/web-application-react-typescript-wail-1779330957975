import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { storage } from '@/lib/storage';
import { BREEDS } from '@/lib/breeds';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import ProgressBar from '@/components/ui/ProgressBar';
import type { UserProfile, OnboardingStep } from '@/types';
import styles from './OnboardingPage.module.css';

const STEPS: OnboardingStep[] = ['welcome', 'dog-info', 'owner-info', 'complete'];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<OnboardingStep>('welcome');
  const [dogInfo, setDogInfo] = useState({ name: '', breed: '', weight: '', size: '' });
  const [ownerInfo, setOwnerInfo] = useState({ name: '', email: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const stepIndex = STEPS.indexOf(step);
  const progress = (stepIndex / (STEPS.length - 1)) * 100;

  function validateDogInfo(): boolean {
    const e: Record<string, string> = {};
    if (!dogInfo.name) e.dogName = 'Dog name is required';
    if (!dogInfo.breed) e.breed = 'Please select a breed';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateOwnerInfo(): boolean {
    const e: Record<string, string> = {};
    if (!ownerInfo.name) e.name = 'Your name is required';
    if (!ownerInfo.email) e.email = 'Email is required';
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(ownerInfo.email)) e.email = 'Enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleDogInfoNext() {
    if (!validateDogInfo()) return;
    setStep('owner-info');
  }

  function handleOwnerInfoNext() {
    if (!validateOwnerInfo()) return;
    const profile: UserProfile = {
      id: crypto.randomUUID(),
      name: ownerInfo.name,
      email: ownerInfo.email,
      dogName: dogInfo.name,
      dogBreed: dogInfo.breed,
      onboarded: true,
      createdAt: new Date().toISOString(),
    };
    storage.setUser(profile);
    storage.setOnboarded();
    storage.trackEvent('onboarding_complete', { email: ownerInfo.email });
    setStep('complete');
  }

  const breedOptions = BREEDS.map(b => ({ value: b.id, label: b.name }));
  const sizeOptions = [
    { value: 'xs', label: 'XS — Under 10 lbs' },
    { value: 'sm', label: 'S — 10–25 lbs' },
    { value: 'md', label: 'M — 25–50 lbs' },
    { value: 'lg', label: 'L — 50–90 lbs' },
    { value: 'xl', label: 'XL — Over 90 lbs' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {step !== 'welcome' && step !== 'complete' && (
          <div className={styles.progress}>
            <div className={styles.progressLabel}>Step {stepIndex} of {STEPS.length - 2}</div>
            <ProgressBar value={progress} max={100} />
          </div>
        )}

        {step === 'welcome' && (
          <>
            <div className={styles.header}>
              <div className={styles.emoji}>🐾</div>
              <h1 className={styles.title}>Welcome to DapperDog</h1>
              <p className={styles.subtitle}>Let's set up your dog's profile so we can find the perfect fit. Takes about 2 minutes.</p>
            </div>
            <div className={`${styles.actions} ${styles.actionsSingle}`}>
              <Button variant="accent" onClick={() => setStep('dog-info')}>Let's Get Started →</Button>
            </div>
          </>
        )}

        {step === 'dog-info' && (
          <>
            <div className={styles.header}>
              <div className={styles.emoji}>🐶</div>
              <h2 className={styles.title}>Tell Us About Your Dog</h2>
              <p className={styles.subtitle}>We'll use this to find the best fit and recommendations.</p>
            </div>
            <div className={styles.form}>
              <Input label="Dog's Name" value={dogInfo.name} onChange={e => setDogInfo(d => ({...d, name: e.target.value}))} required error={errors.dogName} placeholder="Biscuit" />
              <Select label="Breed" options={breedOptions} value={dogInfo.breed} onChange={e => setDogInfo(d => ({...d, breed: e.target.value}))} required error={errors.breed} placeholder="Select breed" />
              <Input label="Weight (lbs)" type="number" value={dogInfo.weight} onChange={e => setDogInfo(d => ({...d, weight: e.target.value}))} placeholder="e.g. 45" />
              <div>
                <label style={{ fontSize: 'var(--text-sm)', fontWeight: 600, display: 'block', marginBottom: 8, color: 'var(--color-text-primary)' }}>Approximate Size</label>
                <div className={styles.sizeGrid}>
                  {(['xs','sm','md','lg','xl'] as const).map(s => (
                    <button
                      key={s}
                      type="button"
                      className={`${styles.sizeBtn} ${dogInfo.size === s ? styles.sizeBtnActive : ''}`}
                      onClick={() => setDogInfo(d => ({...d, size: s}))}
                    >{s.toUpperCase()}</button>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.actions}>
              <Button variant="ghost" onClick={() => setStep('welcome')}>Back</Button>
              <Button variant="accent" onClick={handleDogInfoNext}>Continue →</Button>
            </div>
          </>
        )}

        {step === 'owner-info' && (
          <>
            <div className={styles.header}>
              <div className={styles.emoji}>👤</div>
              <h2 className={styles.title}>Almost Done!</h2>
              <p className={styles.subtitle}>Just need a few details about you to complete the profile.</p>
            </div>
            <div className={styles.form}>
              <Input label="Your Name" value={ownerInfo.name} onChange={e => setOwnerInfo(o => ({...o, name: e.target.value}))} required error={errors.name} placeholder="Jane Smith" />
              <Input label="Email Address" type="email" value={ownerInfo.email} onChange={e => setOwnerInfo(o => ({...o, email: e.target.value}))} required error={errors.email} placeholder="jane@example.com" />
            </div>
            <div className={styles.actions}>
              <Button variant="ghost" onClick={() => setStep('dog-info')}>Back</Button>
              <Button variant="accent" onClick={handleOwnerInfoNext}>Complete Profile →</Button>
            </div>
          </>
        )}

        {step === 'complete' && (
          <div className={styles.completeSection}>
            <div className={styles.successIcon}><Check size={36} color="#1a1a2e" /></div>
            <h2 className={styles.title}>Profile Created! 🎉</h2>
            <p className={styles.subtitle}>We've set up {dogInfo.name}'s profile. Ready to find their perfect fit?</p>
            <div className={styles.dogSummary}>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Dog's Name</span>
                <span className={styles.summaryValue}>{dogInfo.name}</span>
              </div>
              <div className={styles.summaryRow}>
                <span className={styles.summaryLabel}>Breed</span>
                <span className={styles.summaryValue}>{BREEDS.find(b => b.id === dogInfo.breed)?.name || dogInfo.breed}</span>
              </div>
              {dogInfo.weight && (
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Weight</span>
                  <span className={styles.summaryValue}>{dogInfo.weight} lbs</span>
                </div>
              )}
            </div>
            <Button variant="accent" fullWidth onClick={() => navigate('/fit-quiz')}>Take the Fit Quiz →</Button>
            <Button variant="ghost" onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
          </div>
        )}
      </div>
    </div>
  );
}
