import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Footer from '../../components/Footer';
import SmoothScroll from '../../components/SmoothScroll';
import SpeakUpTracker from './SpeakUpTracker';
import { buildSpeakUpWhatsAppHref } from './tracking';
import './speakup.css';

export const metadata: Metadata = {
  title: 'SpeakUP — Communication Readiness Program | TeraRobots India',
  description:
    'Speak Confidently. Grow Further. Build the communication, confidence and interview skills you need for college, placements and the workplace. Free introductory session on Saturdays at 11:00 AM, Kakkanad.',
};

const WHATSAPP_URL = buildSpeakUpWhatsAppHref();

const benefits = [
  {
    icon: MessageSquare,
    title: 'Improve Spoken English',
    line: 'Speak clearly and naturally.',
  },
  {
    icon: ShieldCheck,
    title: 'Build Confidence',
    line: 'Express yourself without hesitation.',
  },
  {
    icon: Users,
    title: 'Enhance Group Discussion Skills',
    line: 'Share ideas and respond effectively.',
  },
  {
    icon: Briefcase,
    title: 'Prepare for Interviews',
    line: 'Present your knowledge professionally.',
  },
];

const howItWorksSteps = ['LEARN', 'PRACTISE', 'PERFORM', 'EVALUATE', 'IMPROVE'];

const measuredSteps = [
  'Practice',
  'Performance',
  'Evaluation',
  'Feedback',
  'Improvement',
];

const audience = [
  'Undergraduate Students',
  'Final-Year Students',
  'Students Preparing for Internships & Placements',
];

export default function SpeakUpPage() {
  return (
    <div className="speakup" id="top">
      <SmoothScroll />
      <SpeakUpTracker />
      <a className="skip" href="#speakup-main">
        Skip to content
      </a>

      <header className="su-header">
        <div className="su-brand-group">
          <Link
            href="/"
            className="su-home-btn"
            aria-label="Back to TeraRobots Home"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Home
          </Link>
          <Link
            href="/"
            className="su-logo-link"
            aria-label="TeraRobots India home"
          >
            <img
              src="/assets/images/logo.webp"
              alt="TeraRobots India"
              width={132}
              height={36}
            />
          </Link>
        </div>

        <a
          className="su-btn su-btn-primary su-btn-sm su-header-cta"
          href={WHATSAPP_URL}
          data-track-cta="whatsapp"
          data-track-location="header"
        >
          <MessageCircle size={15} aria-hidden="true" />
          <span className="su-cta-short">Free Session</span>
          <span className="su-cta-full">RESERVE YOUR FREE SESSION → WHATSAPP</span>
        </a>
      </header>

      <main id="speakup-main" tabIndex={-1}>
        {/* 1. HERO */}
        <section className="su-hero" aria-labelledby="speakup-title">
          <div className="su-hero-grid">
            <div>
              <h1 id="speakup-title">
                Speak<span className="su-up">UP</span>
                <span className="su-hero-sub">
                  Communication Readiness Program
                </span>
              </h1>
              <p className="su-tagline">Speak Confidently. Grow Further.</p>
              <p className="su-hero-lead">
                Build the communication, confidence and interview skills you
                need for college, placements and the workplace.
              </p>

              <div className="su-session-box">
                <div className="su-session-title">FREE INTRODUCTORY SESSION</div>
                <div className="su-session-row">
                  <Calendar size={17} aria-hidden="true" />
                  <span>Saturdays | 11:00 AM</span>
                </div>
                <div className="su-session-row">
                  <MapPin size={17} aria-hidden="true" />
                  <span>TERAROBOTS Experience Center, Kakkanad</span>
                </div>
              </div>

              <div className="su-hero-cta">
                <a
                  className="su-btn su-btn-primary"
                  href={WHATSAPP_URL}
                  data-track-cta="whatsapp"
                  data-track-location="hero"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  RESERVE YOUR FREE SESSION → WHATSAPP
                </a>
              </div>
            </div>

            <aside
              className="su-mentor-card"
              aria-label="Program mentor Dr. Hema Kumar"
            >
              <div className="su-mentor-photo">
                <img
                  src="/assets/images/dr-hema-kumar.png"
                  alt="Dr. Hema Kumar"
                  width={420}
                  height={452}
                />
              </div>
              <div className="su-mentor-ribbon">
                Learn from an Industry Leader
              </div>
              <div className="su-mentor-info">
                <h2>Dr. Hema Kumar</h2>
                <p className="su-mentor-role">
                  CEO TeraObjects &amp; TeraRobots India
                </p>
                <p className="su-mentor-creds">
                  IIM Ahmedabad (PhD) | NIT Warangal &amp; IIT Chennai | U.S.
                  Industry Experience
                </p>
              </div>
            </aside>
          </div>
        </section>

        {/* 2. THE PROBLEM */}
        <section className="su-band" aria-labelledby="problem-title">
          <div className="su-split">
            <div>
              <h2 id="problem-title" style={{ marginBottom: '0.75rem' }}>
                Good Grades &amp; Skills Aren’t Always Enough.
              </h2>
              <p className="su-problem-lead">
                You may know the answer. Can you explain it confidently in an
                interview?
              </p>
              <p>
                Communication can make the difference between knowing something
                and being able to demonstrate it.
              </p>
            </div>
            <figure className="su-photo-frame" style={{ margin: 0 }}>
              <img
                src="/assets/images/speakup-interview-prep.webp"
                alt="Final-year engineering student holding a resume folder outside an interview room"
                width={960}
                height={540}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* 3. WHAT YOU'LL DEVELOP */}
        <section
          className="su-band su-band-alt"
          id="benefits"
          aria-labelledby="benefits-title"
        >
          <h2 id="benefits-title">What You’ll Develop</h2>
          <div className="su-benefits-grid">
            {benefits.map(({ icon: Icon, title, line }) => (
              <article key={title} className="su-benefit-item">
                <div className="su-icon-box" aria-hidden="true">
                  <Icon size={20} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{line}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="su-band-cta">
            <a
              className="su-btn su-btn-primary"
              href={WHATSAPP_URL}
              data-track-cta="whatsapp"
              data-track-location="benefits"
            >
              <MessageCircle size={18} aria-hidden="true" />
              RESERVE YOUR FREE SESSION → WHATSAPP
            </a>
          </div>
        </section>

        {/* 4. HOW SPEAKUP WORKS */}
        <section className="su-band" aria-labelledby="how-title">
          <div className="su-split su-split-reverse">
            <div>
              <h2 id="how-title" style={{ marginBottom: '0.85rem' }}>
                How SpeakUP Works
              </h2>
              <div
                className="su-flow-strip"
                style={{ marginTop: 0 }}
                aria-label="SpeakUP method"
              >
                {howItWorksSteps.map((step, i) => (
                  <span
                    key={step}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                  >
                    <span className="su-flow-pill">{step}</span>
                    {i < howItWorksSteps.length - 1 ? (
                      <ArrowRight
                        size={15}
                        className="su-flow-arrow"
                        aria-hidden="true"
                      />
                    ) : null}
                  </span>
                ))}
              </div>
              <p>
                Students learn practical communication techniques, practise
                through speaking activities, presentations and group
                discussions, perform in realistic situations, receive structured
                evaluation and feedback, and work on their specific areas for
                improvement.
              </p>
            </div>
            <figure className="su-photo-frame" style={{ margin: 0 }}>
              <img
                src="/assets/images/speakup-group-practice.webp"
                alt="College students practicing group discussions and presentations together"
                width={960}
                height={540}
                loading="lazy"
              />
            </figure>
          </div>
        </section>

        {/* 5. PROGRESS IS MEASURED */}
        <section
          className="su-band su-band-dark"
          aria-labelledby="progress-title"
        >
          <div className="su-split">
            <h2 id="progress-title">Your Progress Is Measured</h2>
            <div>
              <div
                className="su-flow-strip"
                style={{ marginTop: 0 }}
                aria-label="Evaluation cycle"
              >
                {measuredSteps.map((step, i) => (
                  <span
                    key={step}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
                  >
                    <span className="su-flow-pill">{step}</span>
                    {i < measuredSteps.length - 1 ? (
                      <ArrowRight
                        size={15}
                        className="su-flow-arrow"
                        aria-hidden="true"
                      />
                    ) : null}
                  </span>
                ))}
              </div>
              <p>
                Students receive structured feedback on areas such as clarity,
                confidence, presentation, body language, eye contact, group
                discussion and interview communication.
              </p>
            </div>
          </div>
        </section>

        {/* 6. WHO IS IT FOR? */}
        <section className="su-band" aria-labelledby="who-title">
          <h2 id="who-title">Who Is SpeakUP For?</h2>
          <ul className="su-audience-list">
            {audience.map((item) => (
              <li key={item}>
                <CheckCircle2 size={19} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. LOCATION */}
        <section
          className="su-band su-band-alt"
          id="location"
          aria-labelledby="location-title"
        >
          <div className="su-location-card">
            <div className="su-venue-wrap">
              <img
                className="su-venue-thumb"
                src="/assets/images/0a5c0df038498d97f95bf72493177a3a-0a5c0df038498d97f95bf72493177a3a-images-4.webp"
                alt="Inside the TERAROBOTS Experience Center in Kakkanad"
                width={108}
                height={108}
                loading="lazy"
              />
              <div>
                <h2 id="location-title">TERAROBOTS Experience Center</h2>
                <div className="su-location-meta">
                  <span>
                    <MapPin size={18} aria-hidden="true" />
                    Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi.
                  </span>
                  <span>
                    <Clock size={18} aria-hidden="true" />
                    Saturdays | 11:00 AM
                  </span>
                </div>
              </div>
            </div>
            <div>
              <a
                className="su-btn su-btn-primary"
                href={WHATSAPP_URL}
                data-track-cta="whatsapp"
                data-track-location="location"
              >
                <MessageCircle size={18} aria-hidden="true" />
                RESERVE YOUR FREE SESSION → WHATSAPP
              </a>
            </div>
          </div>
        </section>

        {/* 8. FINAL CTA */}
        <section className="su-final-cta" aria-labelledby="final-cta-title">
          <h2 id="final-cta-title">Start With One Free Session.</h2>
          <p>
            Experience the SpeakUP approach before deciding whether to continue.
          </p>
          <div className="su-final-time">
            <Calendar size={17} aria-hidden="true" />
            <span>Saturdays | 11:00 AM</span>
          </div>
          <div className="su-final-actions">
            <a
              className="su-btn su-btn-accent"
              href={WHATSAPP_URL}
              data-track-cta="whatsapp"
              data-track-location="final_cta"
            >
              <MessageCircle size={18} aria-hidden="true" />
              RESERVE YOUR FREE SESSION → WHATSAPP
            </a>
            <div className="su-secondary-links">
              <Link href="/" data-track-cta="nav" data-track-location="footer_home">
                Back to TeraRobots Home
              </Link>
              <a
                href="tel:+918089637009"
                data-track-cta="phone"
                data-track-location="final_secondary"
              >
                Call +91 80896 37009
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
