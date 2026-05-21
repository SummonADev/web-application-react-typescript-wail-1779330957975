import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, Ruler, CheckCircle } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Select from '@/components/ui/Select';
import Input from '@/components/ui/Input';
import ProgressBar from '@/components/ui/ProgressBar';
import { storage } from '@/lib/storage';
import { BREEDS } from '@/lib/breeds';
import type { FitResult } from '@/types';

type Measurements = {
  breed: string;
  neckCm: string;
  chestCm: string;
  backCm: string;
  weightKg: string;
};

function computeFit(m: Measurements): FitResult {
  const neck = parseFloat(m.neckCm) || 0;
  const chest = parseFloat(m.chestCm) || 0;
  const back = parseFloat(m.backCm) || 0;
  const weight = parseFloat(m.weightKg) || 0;

  let recommendedSize = 'M';
  if (chest < 35 || weight < 5) recommendedSize = 'XS';
  else if (chest < 45 || weight < 10) recommendedSize = 'S';
  else if (chest < 55 || weight < 20) recommendedSize = 'M';
  else if (chest < 65 || weight < 35) recommendedSize = 'L';
  else recommendedSize = 'XL';

  let style = 'Classic Tuxedo';
  if (weight > 30) style = 'Grand Formal';
  else if (weight < 8) style = 'Mini Dapper';

  const score = Math.min(100, Math.round(60 + (neck > 0 ? 10 : 0) + (chest > 0 ? 10 : 0) + (back > 0 ? 10 : 0) + (weight > 0 ? 10 : 0)));

  return {
    id: crypto.randomUUID(),
    userId: storage.getUser()?.id ?? 'guest',
    breed: m.breed,
    neckCm: neck,
    chestCm: chest,
    backCm: back,
    weightKg: weight,
    recommendedSize,
    recommendedStyle: style,
    matchScore: score,
    createdAt: new Date().toISOString(),
  };
}

const STEPS = ['Breed', 'Measurements', 'Result'];

export default function FitQuizPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [measurements, setMeasurements] = useState<Measurements>({
    breed: '',
    neckCm: '',
    chestCm: '',
    backCm: '',
    weightKg: '',
  });
  const [result, setResult] = useState<FitResult | null>(null);

  const breedOptions = BREEDS.map(b => ({ value: b, label: b }));

  function handleNext() {
    if (step === 1) {
      const r = computeFit(measurements);
      storage.addFitResult(r);
      storage.trackEvent('fit_quiz_complete', { size: r.recommendedSize });
      setResult(r);
    }
    setStep(s => s + 1);
  }

  function handleBack() {
    setStep(s => Math.max(0, s - 1));
  }

  const canProceed = step === 0
    ? measurements.breed !== ''
    : measurements.neckCm !== '' && measurements.chestCm !== '';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
      <Navbar />
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '96px var(--space-6) var(--space-12)' }}>
        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: i < STEPS.length - 1 ? 1 : undefined }}>
              <div style={{
                width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 'var(--text-xs)', fontWeight: 700,
                background: i <= step ? 'var(--gradient-accent)' : 'var(--color-border-subtle)',
                color: i <= step ? 'var(--color-primary)' : 'var(--color-text-muted)',
              }}>{i + 1}</div>
              <span style={{ fontSize: 'var(--text-sm)', color: i === step ? 'var(--color-text-primary)' : 'var(--color-text-muted)', fontWeight: i === step ? 700 : 400 }}>{s}</span>
              {i < STEPS.length - 1 && <div style={{ flex: 1, height: 1, background: 'var(--color-border-subtle)' }} />}
            </div>
          ))}
        </div>

        {/* Step 0: Breed */}
        {step === 0 && (
          <Card elevated>
            <div style={{ marginBottom: 24 }}>
              <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 8 }}>What breed is your dog?</h2>
              <p style={{ color: 'var(--color-text-secondary)' }}>We use breed-specific cut patterns for the best fit.</p>
            </div>
            <Select
              label="Breed"
              options={breedOptions}
              value={measurements.breed}
              onChange={e => setMeasurements(m => ({...m, breed: e.target.value}))}
              placeholder="Select breed"
            />
            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="accent" onClick={handleNext} disabled={!canProceed}>
                Next <ChevronRight size={16} />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 1: Measurements */}
        {step === 1 && (
          <Card elevated>
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <Ruler size={20} color="var(--color-accent)" />
                <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>Measure Your Dog</h2>
              </div>
              <p style={{ color: 'var(--color-text-secondary)' }}>Measure in centimetres for best accuracy.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Input label="Neck circumference (cm)" type="number" value={measurements.neckCm} onChange={e => setMeasurements(m => ({...m, neckCm: e.target.value}))} placeholder="e.g. 32" required />
              <Input label="Chest circumference (cm)" type="number" value={measurements.chestCm} onChange={e => setMeasurements(m => ({...m, chestCm: e.target.value}))} placeholder="e.g. 52" required />
              <Input label="Back length (cm)" type="number" value={measurements.backCm} onChange={e => setMeasurements(m => ({...m, backCm: e.target.value}))} placeholder="e.g. 40" />
              <Input label="Weight (kg)" type="number" value={measurements.weightKg} onChange={e => setMeasurements(m => ({...m, weightKg: e.target.value}))} placeholder="e.g. 12" />
            </div>
            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between' }}>
              <Button variant="ghost" onClick={handleBack}>
                <ChevronLeft size={16} /> Back
              </Button>
              <Button variant="accent" onClick={handleNext} disabled={!canProceed}>
                Get My Fit <ChevronRight size={16} />
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Result */}
        {step === 2 && result && (
          <Card elevated>
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <CheckCircle size={48} color="var(--color-success)" style={{ marginBottom: 12 }} />
              <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 8 }}>Your Fit: Size {result.recommendedSize}</h1>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 24 }}>Fit score: <strong>{result.matchScore}%</strong> match</p>
              <ProgressBar value={result.matchScore} label="Match" color="accent" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
              <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Size</span><p style={{ fontWeight: 700, fontSize: 'var(--text-xl)' }}>{result.recommendedSize}</p></div>
              <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Style</span><p style={{ fontWeight: 700 }}>{result.recommendedStyle}</p></div>
              <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Neck</span><p style={{ fontWeight: 700 }}>{result.neckCm} cm</p></div>
              <div><span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Chest</span><p style={{ fontWeight: 700 }}>{result.chestCm} cm</p></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Button variant="accent" fullWidth onClick={() => navigate('/dashboard')}>
                View My Dashboard <ChevronRight size={16} />
              </Button>
              <Button variant="ghost" fullWidth onClick={() => { setStep(0); setResult(null); setMeasurements({ breed: '', neckCm: '', chestCm: '', backCm: '', weightKg: '' }); }}>
                Retake Quiz
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
