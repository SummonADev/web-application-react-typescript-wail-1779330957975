import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, PawPrint } from 'lucide-react';
import { storage } from '@/lib/storage';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import type { UserProfile, OnboardingStep } from '@/types';
import styles from './OnboardingPage.module.css';

const STEPS: OnboardingStep[] = ['goal', 'pain', 'profile', 'dog', 'email'];
const STEP_LABELS = ['Your Goal', 'Pain Point', 'About You', 'Your Dog', 'Get Started'];

const GOALS = [
  { id: 'holiday', emoji: '🎄', label: 'Holiday Photos', desc: 'Christmas, Easter, Valentine\'s — seasonal content' },
  { id: 'wedding', emoji: '💍', label: 'Wedding / Event', desc: 'Dog is part of the big day' },
  { id: 'instagram', emoji: '📸', label: 'Social Media', desc: 'Daily Instagram content & virality' },
  { id: 'occasion', emoji: '🎉', label: 'Special Occasions', desc: 'Birthdays, graduations, milestones' },
];

const PAIN_POINTS = [
  { id: 'fit', emoji: '😤', label: 'Nothing ever fits', desc: 'Too tight on the neck, too long in the body' },
  { id: 'price', emoji: '💸', label: 'Custom is too expensive', desc: 'Tailors charge $300+ for a pet outfit' },
  { id: 'quality', emoji: '🗑️', label: 'Amazon quality is awful', desc: 'Cheap fabric, falls apart after one wear' },
  { id: 'stress', emoji: '😰', label: 'Dog hates wearing it', desc: 'Freezes up, panics, or chews it off' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [goal, setGoal] = useState('');
  const [pain, setPain] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dogName, setDogName] = useState('');
  const [dogBreed, setDogBreed] = useState('');
  const [dogWeight, setDogWeight] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const stepKey = STEPS[currentStep];
  const progress = ((currentStep + 1) / STEPS.length) * 100;

  function validate(): boolean {
    const newErrors: Record<string, string> = {};
    if (stepKey === 'profile' && !name) newErrors.name = 'Please enter your name';
    if (stepKey === 'dog' && !dogName) newErrors.dogName = 'Please enter your dog\'s name';
    if (stepKey === 'email') {
      if (!email) newErrors.email = 'Email is required';
      else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) newErrors.email = 'Enter a valid email';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleNext() {
    if (!validate()) return;
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      handleComplete();
    }
  }

  function handleComplete() {
    setLoading(true);
    storage.trackEvent('signup_start');
    setTimeout(() => {
      const profile: UserProfile = {
        id: crypto.randomUUID(),
        email,
        name,
        dogName,
        dogBreed,
        dogWeight,
        goal,
        painPoint: pain,
        createdAt: new Date().toISOString(),
      };
      storage.setUser(profile);
      storage.setOnboarded();
      storage.trackEvent('signup_complete', { email, goal, pain });
      setLoading(false);
      navigate('/fit-quiz');
    }, 800);
  }

  function handleBack() {
    if (currentStep > 0) setCurrentStep(s => s - 1);
    else navigate('/');
  }

  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        <div className={styles.logo}><PawPrint size={20} /> DapperDog</div>
        <div className={styles.stepIndicator}>
          {STEP_LABELS.map((label, i) => (
            <div key={label} className={`${styles.stepDot} ${i === currentStep ? styles.stepDotActive : ''} ${i < currentStep ? styles.stepDotDone : ''}`}>
              <div className={styles.stepDotCircle}>{i < currentStep ? '✓' : i + 1}</div>
              <span className={styles.stepDotLabel}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      <div className={styles.content}>
        <div className={styles.card}>
          {/* GOAL STEP */}
          {stepKey === 'goal' && (
            <>
              <div className={styles.stepHeader}>
                <span className={styles.stepEmoji}>🎯</span>
                <h1 className={styles.stepTitle}>What\'s the occasion?</h1>
                <p className={styles.stepDesc}>Tell us why you want to dress up your dog. We\'ll personalize your experience.</p>
              </div>
              <div className={styles.optionsGrid}>
                {GOALS.map(g => (
                  <button
                    key={g.id}
                    className={`${styles.optionCard} ${goal === g.id ? styles.optionActive : ''}`}
                    onClick={() => setGoal(g.id)}
                  >
                    <span className={styles.optionEmoji}>{g.emoji}</span>
                    <span className={styles.optionLabel}>{g.label}</span>
                    <span className={styles.optionDesc}>{g.desc}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* PAIN STEP */}
          {stepKey === 'pain' && (
            <>
              <div className={styles.stepHeader}>
                <span className={styles.stepEmoji}>😤</span>
                <h1 className={styles.stepTitle}>What\'s been your biggest frustration?</h1>
                <p className={styles.stepDesc}>We built DapperDog specifically to solve this. Be honest — it helps us help you.</p>
              </div>
              <div className={styles.optionsGrid}>
                {PAIN_POINTS.map(p => (
                  <button
                    key={p.id}
                    className={`${styles.optionCard} ${pain === p.id ? styles.optionActive : ''}`}
                    onClick={() => setPain(p.id)}
                  >
                    <span className={styles.optionEmoji}>{p.emoji}</span>
                    <span className={styles.optionLabel}>{p.label}</span>
                    <span className={styles.optionDesc}>{p.desc}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* PROFILE STEP */}
          {stepKey === 'profile' && (
            <>
              <div className={styles.stepHeader}>
                <span className={styles.stepEmoji}>👤</span>
                <h1 className={styles.stepTitle}>Nice to meet you!</h1>
                <p className={styles.stepDesc}>We\'ll personalize your dashboard and recommendations.</p>
              </div>
              <div className={styles.formFields}>
                <Input
                  label="Your First Name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Jane"
                  required
                  error={errors.name}
                />
              </div>
            </>
          )}

          {/* DOG STEP */}
          {stepKey === 'dog' && (
            <>
              <div className={styles.stepHeader}>
                <span className={styles.stepEmoji}>🐕</span>
                <h1 className={styles.stepTitle}>Tell us about your dog</h1>
                <p className={styles.stepDesc}>This helps us get the breed sizing right before you start the quiz.</p>
              </div>
              <div className={styles.formFields}>
                <Input
                  label="Dog's Name"
                  value={dogName}
                  onChange={e => setDogName(e.target.value)}
                  placeholder="Biscuit"
                  required
                  error={errors.dogName}
                />
                <Input
                  label="Breed (optional)"
                  value={dogBreed}
                  onChange={e => setDogBreed(e.target.value)}
                  placeholder="Golden Retriever"
                />
                <Input
                  label="Weight in lbs (optional)"
                  value={dogWeight}
                  onChange={e => setDogWeight(e.target.value)}
                  placeholder="65"
                  type="number"
                />
              </div>
            </>
          )}

          {/* EMAIL STEP */}
          {stepKey === 'email' && (
            <>
              <div className={styles.stepHeader}>
                <span className={styles.stepEmoji}>✉️</span>
                <h1 className={styles.stepTitle}>Last step — save your results</h1>
                <p className={styles.stepDesc}>Enter your email to save {dogName || 'your dog'}\'s fit profile and get notified when your order is ready.</p>
              </div>
              <div className={styles.formFields}>
                <Input
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  required
                  error={errors.email}
                  hint="We'll never spam you. Unsubscribe any time."
                />
              </div>
              <div className={styles.profilePreview}>
                <div className={styles.previewRow}>
                  <span>👤 Name</span><strong>{name}</strong>
                </div>
                <div className={styles.previewRow}>
                  <span>🐕 Dog</span><strong>{dogName || '—'}{dogBreed ? ` (${dogBreed})` : ''}</strong>
                </div>
                <div className={styles.previewRow}>
                  <span>🎯 Goal</span><strong>{GOALS.find(g => g.id === goal)?.label || '—'}</strong>
                </div>
              </div>
            </>
          )}

          <div className={styles.actions}>
            <button className={styles.backBtn} onClick={handleBack}>
              <ChevronLeft size={16} /> Back
            </button>
            <Button
              variant="accent"
              onClick={handleNext}
              disabled={loading || (stepKey === 'goal' && !goal) || (stepKey === 'pain' && !pain)}
            >
              {loading ? 'Saving...' : currentStep === STEPS.length - 1 ? 'Start My Fit Quiz 🎩' : 'Continue'}
              {!loading && currentStep < STEPS.length - 1 && <ChevronRight size={16} />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
