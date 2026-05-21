import { useState } from 'react';
import { X, Check } from 'lucide-react';
import { storage } from '@/lib/storage';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import type { WaitlistEntry } from '@/types';
import styles from './WaitlistModal.module.css';

type WaitlistModalProps = {
  onClose: () => void;
};

export default function WaitlistModal({ onClose }: WaitlistModalProps) {
  const [step, setStep] = useState<'form' | 'survey' | 'done'>('form');
  const [form, setForm] = useState({ email: '', name: '', dogName: '', dogBreed: '', interestedIn: '' });
  const [survey, setSurvey] = useState({ currentSolution: '', biggestFrustration: '', willingToPay: '', hearAboutUs: '' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateForm(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.email) newErrors.email = 'Email is required';
    else if (!/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) newErrors.email = 'Enter a valid email';
    if (!form.name) newErrors.name = 'Your name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleFormSubmit() {
    if (!validateForm()) return;
    setLoading(true);
    setTimeout(() => {
      const entry: WaitlistEntry = {
        id: crypto.randomUUID(),
        email: form.email,
        name: form.name,
        dogName: form.dogName,
        dogBreed: form.dogBreed,
        interestedIn: form.interestedIn,
        createdAt: new Date().toISOString(),
      };
      storage.addWaitlistEntry(entry);
      storage.trackEvent('waitlist_signup', { email: form.email });
      setLoading(false);
      setStep('survey');
    }, 800);
  }

  function handleSurveySubmit() {
    setLoading(true);
    setTimeout(() => {
      storage.addSurvey({
        id: crypto.randomUUID(),
        userId: form.email,
        ...survey,
        createdAt: new Date().toISOString(),
      });
      storage.trackEvent('survey_complete', { email: form.email });
      setLoading(false);
      setStep('done');
    }, 600);
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose}><X size={20} /></button>

        {step === 'form' && (
          <>
            <div className={styles.header}>
              <div className={styles.headerEmoji}>🐾</div>
              <h2 className={styles.title}>Join the Waitlist</h2>
              <p className={styles.subtitle}>2,400+ pet parents already waiting. Get early access + 20% off your first order.</p>
            </div>
            <div className={styles.form}>
              <Input label="Your Name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} required error={errors.name} placeholder="Jane" />
              <Input label="Email Address" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} required error={errors.email} placeholder="jane@example.com" />
              <Input label="Your Dog's Name" value={form.dogName} onChange={e => setForm(f => ({...f, dogName: e.target.value}))} placeholder="Biscuit" />
              <Input label="Breed" value={form.dogBreed} onChange={e => setForm(f => ({...f, dogBreed: e.target.value}))} placeholder="Golden Retriever" />
              <div className={styles.interestGroup}>
                <label className={styles.fieldLabel}>Most interested in</label>
                <div className={styles.chips}>
                  {['Tuxedo Vest', 'Bow Ties', 'Full Set', 'Collars', 'Holiday Bundle'].map(opt => (
                    <button
                      key={opt}
                      type="button"
                      className={`${styles.chip} ${form.interestedIn === opt ? styles.chipActive : ''}`}
                      onClick={() => setForm(f => ({...f, interestedIn: opt}))}
                    >{opt}</button>
                  ))}
                </div>
              </div>
              <Button variant="accent" fullWidth onClick={handleFormSubmit} disabled={loading}>
                {loading ? 'Saving...' : 'Reserve My Spot →'}
              </Button>
            </div>
          </>
        )}

        {step === 'survey' && (
          <>
            <div className={styles.header}>
              <div className={styles.headerEmoji}>🎯</div>
              <h2 className={styles.title}>Quick Survey</h2>
              <p className={styles.subtitle}>Help us build the perfect product. 4 quick questions.</p>
            </div>
            <div className={styles.form}>
              <div className={styles.surveyQ}>
                <label className={styles.fieldLabel}>What do you currently use for pet formalwear?</label>
                <div className={styles.chips}>
                  {['Amazon/Generic', 'Custom Tailor', 'DIY / Nothing', 'Other pet brands'].map(opt => (
                    <button key={opt} type="button" className={`${styles.chip} ${survey.currentSolution === opt ? styles.chipActive : ''}`} onClick={() => setSurvey(s => ({...s, currentSolution: opt}))}>{opt}</button>
                  ))}
                </div>
              </div>
              <div className={styles.surveyQ}>
                <label className={styles.fieldLabel}>Biggest frustration with pet formalwear?</label>
                <div className={styles.chips}>
                  {['Poor fit', 'Too expensive', 'Dog hates wearing it', 'Looks cheap', 'Sizing confusion'].map(opt => (
                    <button key={opt} type="button" className={`${styles.chip} ${survey.biggestFrustration === opt ? styles.chipActive : ''}`} onClick={() => setSurvey(s => ({...s, biggestFrustration: opt}))}>{opt}</button>
                  ))}
                </div>
              </div>
              <div className={styles.surveyQ}>
                <label className={styles.fieldLabel}>What would you pay for a guaranteed-fit formal set?</label>
                <div className={styles.chips}>
                  {['Under $30', '$30–$60', '$60–$100', 'Over $100 if perfect'].map(opt => (
                    <button key={opt} type="button" className={`${styles.chip} ${survey.willingToPay === opt ? styles.chipActive : ''}`} onClick={() => setSurvey(s => ({...s, willingToPay: opt}))}>{opt}</button>
                  ))}
                </div>
              </div>
              <div className={styles.surveyQ}>
                <label className={styles.fieldLabel}>How did you hear about DapperDog?</label>
                <div className={styles.chips}>
                  {['Instagram', 'TikTok', 'Friend / Word of mouth', 'Google', 'Reddit / Facebook'].map(opt => (
                    <button key={opt} type="button" className={`${styles.chip} ${survey.hearAboutUs === opt ? styles.chipActive : ''}`} onClick={() => setSurvey(s => ({...s, hearAboutUs: opt}))}>{opt}</button>
                  ))}
                </div>
              </div>
              <div className={styles.surveyActions}>
                <Button variant="ghost" onClick={() => setStep('done')}>Skip</Button>
                <Button variant="accent" onClick={handleSurveySubmit} disabled={loading}>
                  {loading ? 'Saving...' : 'Submit Survey →'}
                </Button>
              </div>
            </div>
          </>
        )}

        {step === 'done' && (
          <div className={styles.done}>
            <div className={styles.doneIcon}><Check size={32} /></div>
            <h2 className={styles.title}>You\'re on the list! 🎉</h2>
            <p className={styles.subtitle}>
              We\'ll email <strong>{form.email}</strong> when your exclusive early access opens.
              Expect 20% off and first pick of our launch collection.
            </p>
            <div className={styles.doneNote}>
              🐾 Share #DapperDog to move up the waitlist
            </div>
            <Button variant="primary" onClick={onClose}>Back to DapperDog</Button>
          </div>
        )}
      </div>
    </div>
  );
}
