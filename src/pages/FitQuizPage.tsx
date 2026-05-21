import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import ProgressBar from '@/components/ui/ProgressBar';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { storage } from '@/lib/storage';
import { BREEDS } from '@/lib/breeds';
import type { FitResult } from '@/types';

type Step = 'measurements' | 'style' | 'occasion' | 'results';

const styleOptions = [
  { value: 'tuxedo', label: 'Tuxedo Vest' },
  { value: 'bow-tie', label: 'Bow Tie Only' },
  { value: 'full-set', label: 'Full Formal Set' },
  { value: 'collar', label: 'Formal Collar' },
];

const occasionOptions = [
  { value: 'wedding', label: 'Wedding' },
  { value: 'party', label: 'Party / Celebration' },
  { value: 'photoshoot', label: 'Photo Shoot' },
  { value: 'holiday', label: 'Holiday' },
  { value: 'everyday', label: 'Everyday Dapper' },
];

const breedOptions = BREEDS.map(b => ({ value: b, label: b }));

export default function FitQuizPage() {
  const navigate = useNavigate();
  const user = storage.getUser();

  const [step, setStep] = useState<Step>('measurements');
  const [measurements, setMeasurements] = useState({
    neck: '',
    chest: '',
    back: '',
    weight: '',
    breed: user?.dogBreed || '',
  });
  const [style, setStyle] = useState('');
  const [occasion, setOccasion] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<FitResult | null>(null);

  const steps: Step[] = ['measurements', 'style', 'occasion', 'results'];
  const stepIndex = steps.indexOf(step);

  function validateMeasurements() {
    const e: Record<string, string> = {};
    if (!measurements.neck) e.neck = 'Neck measurement required';
    if (!measurements.chest) e.chest = 'Chest measurement required';
    if (!measurements.back) e.back = 'Back length required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleMeasurementsNext() {
    if (!validateMeasurements()) return;
    setStep('style');
  }

  function handleStyleNext() {
    if (!style) { setErrors({ style: 'Please select a style' }); return; }
    setErrors({});
    setStep('occasion');
  }

  function handleOccasionNext() {
    if (!occasion) { setErrors({ occasion: 'Please select an occasion' }); return; }
    setErrors({});
    // Generate fit result
    const neck = parseFloat(measurements.neck);
    const chest = parseFloat(measurements.chest);
    let size = 'M';
    if (chest < 14) size = 'XS';
    else if (chest < 17) size = 'S';
    else if (chest < 21) size = 'M';
    else if (chest < 26) size = 'L';
    else size = 'XL';

    const fitResult: FitResult = {
      id: crypto.randomUUID(),
      userId: user?.id || 'guest',
      size,
      neckIn: neck,
      chestIn: chest,
      backIn: parseFloat(measurements.back),
      weightLbs: parseFloat(measurements.weight) || 0,
      breed: measurements.breed,
      recommendedStyle: style,
      occasion,
      fitScore: 92,
      createdAt: new Date().toISOString(),
    };
    storage.addFitResult(fitResult);
    storage.trackEvent('fit_quiz_complete', { size, style, occasion });
    setResult(fitResult);
    setStep('results');
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: 80 }}>
      <Navbar />
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ marginBottom: 32 }}>
          <ProgressBar value={stepIndex + 1} max={steps.length} label={`Step ${stepIndex + 1}`} />
        </div>

        {step === 'measurements' && (
          <Card>
            <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 8 }}>Measure Your Pup 📏</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>All measurements in inches. Use a soft tape measure.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Select label="Breed" options={breedOptions} value={measurements.breed} onChange={e => setMeasurements(m => ({...m, breed: e.target.value}))} placeholder="Select breed" />
              <Input label="Neck Circumference (inches)" type="number" value={measurements.neck} onChange={e => setMeasurements(m => ({...m, neck: e.target.value}))} required error={errors.neck} placeholder="e.g. 14" />
              <Input label="Chest Circumference (inches)" type="number" value={measurements.chest} onChange={e => setMeasurements(m => ({...m, chest: e.target.value}))} required error={errors.chest} placeholder="e.g. 20" />
              <Input label="Back Length (inches)" type="number" value={measurements.back} onChange={e => setMeasurements(m => ({...m, back: e.target.value}))} required error={errors.back} placeholder="e.g. 18" />
              <Input label="Weight (lbs) — optional" type="number" value={measurements.weight} onChange={e => setMeasurements(m => ({...m, weight: e.target.value}))} placeholder="e.g. 45" />
              <Button variant="accent" fullWidth onClick={handleMeasurementsNext}>Next: Choose Style →</Button>
            </div>
          </Card>
        )}

        {step === 'style' && (
          <Card>
            <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 8 }}>Pick a Style 🎩</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>What are you dressing for?</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              {styleOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setStyle(opt.value); setErrors({}); }}
                  style={{
                    padding: '16px 20px',
                    border: `2px solid ${style === opt.value ? 'var(--color-accent)' : 'var(--color-border)'}`,
                    borderRadius: 'var(--radius-md)',
                    background: style === opt.value ? 'var(--color-accent-subtle)' : 'var(--color-surface)',
                    fontWeight: 600,
                    fontSize: 'var(--text-base)',
                    color: style === opt.value ? '#8b6914' : 'var(--color-text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all var(--transition-fast)',
                  }}
                >{opt.label}</button>
              ))}
            </div>
            {errors.style && <p style={{ color: 'var(--color-error)', fontSize: 'var(--text-sm)', marginBottom: 12 }}>{errors.style}</p>}
            <div style={{ display: 'flex', gap: 12 }}>
              <Button variant="ghost" onClick={() => setStep('measurements')}>Back</Button>
              <Button variant="accent" fullWidth onClick={handleStyleNext}>Next: Occasion →</Button>
            </div>
          </Card>
        )}

        {step === 'occasion' && (
          <Card>
            <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 8 }}>What's the Occasion? 🎉</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>We'll tailor recommendations to the event.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              {occasionOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setOccasion(opt.value); setErrors({}); }}
                  style={{
                    padding: '16px 20px',
                    border: `2px solid ${occasion === opt.value ? 'var(--color-accent)' : 'var(--color-border)'}`,
                    borderRadius: 'var(--radius-md)',
                    background: occasion === opt.value ? 'var(--color-accent-subtle)' : 'var(--color-surface)',
                    fontWeight: 600,
                    fontSize: 'var(--text-base)',
                    color: occasion === opt.value ? '#8b6914' : 'var(--color-text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all var(--transition-fast)',
                  }}
                >{opt.label}</button>
              ))}
            </div>
            {errors.occasion && <p style={{ color: 'var(--color-error)', fontSize: 'var(--text-sm)', marginBottom: 12 }}>{errors.occasion}</p>}
            <div style={{ display: 'flex', gap: 12 }}>
              <Button variant="ghost" onClick={() => setStep('style')}>Back</Button>
              <Button variant="accent" fullWidth onClick={handleOccasionNext}>Get My Fit →</Button>
            </div>
          </Card>
        )}

        {step === 'results' && result && (
          <Card>
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🎩</div>
              <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 8 }}>Your Fit: Size {result.size}</h1>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Fit score: <strong>{result.fitScore}%</strong> match</p>
              <div style={{ background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: 24, textAlign: 'left' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Size</span><p style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>{result.size}</p></div>
                  <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Style</span><p style={{ fontWeight: 700 }}>{result.recommendedStyle}</p></div>
                  <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Neck</span><p style={{ fontWeight: 700 }}>{result.neckIn}"</p></div>
                  <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Chest</span><p style={{ fontWeight: 700 }}>{result.chestIn}"</p></div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Button variant="accent" fullWidth onClick={() => navigate('/dashboard')}>View Dashboard →</Button>
                <Button variant="ghost" onClick={() => { setStep('measurements'); setResult(null); }}>Retake Quiz</Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
