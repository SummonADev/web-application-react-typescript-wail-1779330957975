import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, Star, Shield, Zap, Package, Check,
  Instagram, TrendingUp, Award, Users, ArrowRight
} from 'lucide-react';
import { storage } from '@/lib/storage';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Navbar from '@/components/layout/Navbar';
import WaitlistModal from '@/components/landing/WaitlistModal';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const navigate = useNavigate();
  const [waitlistOpen, setWaitlistOpen] = useState(false);

  function handleHeroCTA() {
    storage.trackEvent('landing_cta_click', { location: 'hero' });
    navigate('/onboarding');
  }

  function handleWaitlist(location: string) {
    storage.trackEvent('landing_cta_click', { location });
    setWaitlistOpen(true);
  }

  const stats = [
    { value: '50+', label: 'Fit Variations' },
    { value: '$5B', label: 'Market Size' },
    { value: '20+', label: 'Breeds Supported' },
    { value: '<$60', label: 'Guaranteed Price' },
  ];

  const reviews = [
    {
      name: 'Sarah M.',
      dog: 'Max (French Bulldog)',
      text: "I\'ve wasted $200 on Amazon tuxedos that never fit. DapperDog\'s quiz got it right on the first try. Max looked INCREDIBLE at my sister\'s wedding.",
      stars: 5,
      handle: '@sarah_and_max',
    },
    {
      name: 'James K.',
      dog: 'Biscuit (Golden Retriever)',
      text: 'Finally, formalwear that doesn\'t make Biscuit panic. The modular system is genius — I swapped the bow tie for a collar and it was perfect.',
      stars: 5,
      handle: '@jameskpets',
    },
    {
      name: 'Priya L.',
      dog: 'Coco (Chihuahua)',
      text: 'Coco got 3,000 likes on her holiday photo. The fit was so good she actually wanted to keep it on. 10/10 would recommend to every pet parent.',
      stars: 5,
      handle: '@priyaandcoco',
    },
  ];

  const howItWorks = [
    {
      step: '01',
      icon: '📏',
      title: 'Take the Fit Quiz',
      desc: 'Answer 5 questions about your dog\'s breed, weight, and build. Our AI cross-references 10,000+ sizing data points.',
    },
    {
      step: '02',
      icon: '🎩',
      title: 'Build Your Look',
      desc: 'Mix and match vests, collars, cuffs, and bow ties from 50+ modular combinations. See your outfit before you buy.',
    },
    {
      step: '03',
      icon: '📦',
      title: 'Guaranteed Fit, Delivered',
      desc: 'If it doesn\'t fit perfectly, we\'ll swap for free. No restocking fees. No hassle. That\'s our Goldilocks Promise.',
    },
  ];

  const pricingTiers = [
    {
      name: 'Essentials',
      price: 34,
      desc: 'One standout piece for your next photo session.',
      features: ['1 modular piece', 'Fit-guaranteed sizing', 'Free fit swap', '2 color options'],
      cta: 'Start with Essentials',
      popular: false,
    },
    {
      name: 'The Look',
      price: 58,
      desc: 'The complete formalwear set. All pieces. Perfect fit.',
      features: ['Vest + Collar + Bow Tie + Cuffs', 'Fit-guaranteed sizing', 'Free fit swap', '6 color combinations', 'Priority shipping', 'Social media shoot guide'],
      cta: 'Get The Full Look',
      popular: true,
    },
    {
      name: 'Brand Ambassador',
      price: 89,
      desc: 'For the pet parent whose dog IS the brand.',
      features: ['Everything in The Look', '2 seasonal outfit changes', 'Instagram caption templates', 'Featured on @DapperDog', 'Early access to new drops'],
      cta: 'Become an Ambassador',
      popular: false,
    },
  ];

  return (
    <div className={styles.page}>
      <Navbar />

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroTopBadge}>
            <Badge variant="accent">🐾 Now in Early Access — Limited Spots</Badge>
          </div>
          <h1 className={styles.heroTitle}>
            Formalwear That<br />
            <span className={styles.heroAccent}>Actually Fits</span><br />
            Your Dog.
          </h1>
          <p className={styles.heroSubtitle}>
            The first semi-custom pet formalwear brand. AI-driven sizing from 10,000+ breed data points.
            50+ modular combinations. Guaranteed fit for under <strong>$60</strong>.
          </p>
          <div className={styles.heroCTAs}>
            <Button variant="accent" size="lg" onClick={handleHeroCTA}>
              Get Your Dog\'s Perfect Fit <ChevronRight size={18} />
            </Button>
            <Button variant="ghost" size="lg" onClick={() => handleWaitlist('hero_secondary')}>
              Join 2,400+ on the Waitlist
            </Button>
          </div>
          <p className={styles.heroNote}>
            ✓ Free fit swap &nbsp;·&nbsp; ✓ Ships in 3–5 days &nbsp;·&nbsp; ✓ No subscription required
          </p>
        </div>

        {/* Hero visual */}
        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <div className={styles.heroCardEmoji}>🐕</div>
            <div className={styles.heroCardBadge}>
              <Zap size={12} /> Fit Score: 98%
            </div>
            <div className={styles.heroCardInfo}>
              <p className={styles.heroCardTitle}>Biscuit</p>
              <p className={styles.heroCardSub}>Golden Retriever · Size L</p>
              <p className={styles.heroCardProduct}>The Gatsby Tuxedo Set</p>
            </div>
            <div className={styles.heroCardTags}>
              <span className={styles.heroTag}>✓ Perfect Neck Fit</span>
              <span className={styles.heroTag}>✓ Full Mobility</span>
            </div>
          </div>
          <div className={styles.heroStatCards}>
            {stats.map(s => (
              <div key={s.label} className={styles.statCard}>
                <p className={styles.statValue}>{s.value}</p>
                <p className={styles.statLabel}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF STRIP */}
      <section className={styles.proofStrip}>
        <div className={styles.proofInner}>
          <div className={styles.proofItem}>
            <div className={styles.proofStars}>{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
            <span>4.9/5 from early testers</span>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofItem}>
            <Users size={16} />
            <span>2,400+ waitlist signups</span>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofItem}>
            <Instagram size={16} />
            <span>Trending #DapperDog</span>
          </div>
          <div className={styles.proofDivider} />
          <div className={styles.proofItem}>
            <Shield size={16} />
            <span>Goldilocks Fit Guarantee</span>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.section} id="how-it-works">
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <Badge variant="accent">How It Works</Badge>
            <h2 className={styles.sectionTitle}>From Quiz to Runway in 5 Minutes</h2>
            <p className={styles.sectionSub}>
              No measuring tape required. Our AI does the hard part.
            </p>
          </div>
          <div className={styles.stepsGrid}>
            {howItWorks.map(step => (
              <div key={step.step} className={styles.stepCard}>
                <div className={styles.stepNumber}>{step.step}</div>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.sectionCTA}>
            <Button variant="primary" size="lg" onClick={handleHeroCTA}>
              Start Your Fit Quiz <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <Badge variant="accent">The Collection</Badge>
            <h2 className={styles.sectionTitleLight}>Modular. Elegant. Affordable.</h2>
            <p className={styles.sectionSubLight}>
              Mix and match from our modular system — 50+ combinations, zero compromise on fit.
            </p>
          </div>
          <div className={styles.productsGrid}>
            {[
              { emoji: '🥻', name: 'Gatsby Tuxedo Vest', price: '$42', tag: 'Bestseller', desc: 'Breathable wool blend. 6 chest sizes.' },
              { emoji: '👔', name: 'Windsor Collar', price: '$18', tag: 'New', desc: 'Adjustable band. Never too tight.' },
              { emoji: '🎀', name: 'Ascot Bow Tie', price: '$14', tag: 'Trending', desc: 'Magnetic snap. On in 10 seconds.' },
              { emoji: '✨', name: 'Pearl Cuff Set', price: '$16', tag: 'Limited', desc: 'Velcro secure. Stays on for hours.' },
            ].map(p => (
              <div key={p.name} className={styles.productCard}>
                <div className={styles.productEmoji}>{p.emoji}</div>
                <div className={styles.productTag}>{p.tag}</div>
                <h3 className={styles.productName}>{p.name}</h3>
                <p className={styles.productDesc}>{p.desc}</p>
                <p className={styles.productPrice}>{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className={styles.section} id="social-proof">
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <Badge variant="accent">Customer Stories</Badge>
            <h2 className={styles.sectionTitle}>Dogs That Broke the Internet</h2>
          </div>
          <div className={styles.reviewsGrid}>
            {reviews.map(r => (
              <div key={r.name} className={styles.reviewCard}>
                <div className={styles.reviewStars}>
                  {[...Array(r.stars)].map((_, i) => <Star key={i} size={14} fill="#c9a84c" color="#c9a84c" />)}
                </div>
                <p className={styles.reviewText}>"{r.text}"</p>
                <div className={styles.reviewAuthor}>
                  <div className={styles.reviewAvatar}>{r.name[0]}</div>
                  <div>
                    <p className={styles.reviewName}>{r.name}</p>
                    <p className={styles.reviewDog}>{r.dog} · {r.handle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VIRALITY / INSTAGRAM SECTION */}
      <section className={styles.viralSection}>
        <div className={styles.sectionInner}>
          <div className={styles.viralContent}>
            <div className={styles.viralLeft}>
              <Badge variant="accent">Built for Social</Badge>
              <h2 className={styles.viralTitle}>Your Dog Deserves More Than 12 Likes</h2>
              <p className={styles.viralDesc}>
                Every DapperDog outfit comes with a social media shoot guide — lighting tips, poses,
                and captions that get your pup featured. Join the #DapperDog movement.
              </p>
              <div className={styles.viralStats}>
                <div className={styles.viralStat}>
                  <TrendingUp size={20} className={styles.viralStatIcon} />
                  <div>
                    <p className={styles.viralStatValue}>4.7x</p>
                    <p className={styles.viralStatLabel}>More engagement vs generic pet outfits</p>
                  </div>
                </div>
                <div className={styles.viralStat}>
                  <Instagram size={20} className={styles.viralStatIcon} />
                  <div>
                    <p className={styles.viralStatValue}>#DapperDog</p>
                    <p className={styles.viralStatLabel}>Growing community of styled pups</p>
                  </div>
                </div>
              </div>
              <Button variant="accent" size="lg" onClick={() => handleWaitlist('viral_section')}>
                Get Early Access <ChevronRight size={18} />
              </Button>
            </div>
            <div className={styles.viralRight}>
              <div className={styles.instagramGrid}>
                {['🐕', '🐩', '🐾', '🦮', '🐕‍🦺', '🐶'].map((emoji, i) => (
                  <div key={i} className={styles.instaCard}>
                    <div className={styles.instaEmoji}>{emoji}</div>
                    <div className={styles.instaLikes}>❤️ {(1200 + i * 847).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className={styles.section} id="pricing">
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <Badge variant="accent">Pricing</Badge>
            <h2 className={styles.sectionTitle}>Premium Quality. Not Premium Prices.</h2>
            <p className={styles.sectionSub}>1/5th the cost of custom tailoring. 5x the quality of Amazon.</p>
          </div>
          <div className={styles.pricingGrid}>
            {pricingTiers.map(tier => (
              <div key={tier.name} className={`${styles.pricingCard} ${tier.popular ? styles.pricingPopular : ''}`}>
                {tier.popular && <div className={styles.popularBadge}><Award size={12} /> Most Popular</div>}
                <h3 className={styles.pricingName}>{tier.name}</h3>
                <div className={styles.pricingPrice}>
                  <span className={styles.pricingDollar}>$</span>
                  <span className={styles.pricingAmount}>{tier.price}</span>
                </div>
                <p className={styles.pricingDesc}>{tier.desc}</p>
                <ul className={styles.pricingFeatures}>
                  {tier.features.map(f => (
                    <li key={f} className={styles.pricingFeature}>
                      <Check size={16} className={styles.checkIcon} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.popular ? 'accent' : 'secondary'}
                  fullWidth
                  onClick={() => handleWaitlist('pricing_' + tier.name)}
                >
                  {tier.cta}
                </Button>
              </div>
            ))}
          </div>
          <p className={styles.pricingNote}>
            🐾 All plans include our Goldilocks Fit Guarantee — free swap if the fit isn't perfect.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={styles.finalCTA}>
        <div className={styles.finalInner}>
          <h2 className={styles.finalTitle}>Ready to Make Your Dog Famous?</h2>
          <p className={styles.finalSub}>
            Join 2,400+ pet parents who\'ve already reserved their dog\'s perfect fit.
          </p>
          <div className={styles.finalButtons}>
            <Button variant="accent" size="lg" onClick={handleHeroCTA}>
              Take the Fit Quiz — Free <ChevronRight size={18} />
            </Button>
            <Button variant="secondary" size="lg" onClick={() => handleWaitlist('final_cta')}>
              Join the Waitlist
            </Button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLogo}>🐾 DapperDog</div>
          <p className={styles.footerTagline}>Premium pet formalwear. Perfected fit. Under $60.</p>
          <div className={styles.footerLinks}>
            <a href="#how-it-works">How It Works</a>
            <a href="#pricing">Pricing</a>
            <a href="/admin" onClick={() => storage.trackEvent('admin_view')}>Admin</a>
          </div>
          <p className={styles.footerCopy}>© 2025 DapperDog. All rights reserved.</p>
        </div>
      </footer>

      {waitlistOpen && <WaitlistModal onClose={() => setWaitlistOpen(false)} />}
    </div>
  );
}
