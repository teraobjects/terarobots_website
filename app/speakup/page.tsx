import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import Footer, { enquiry } from '../../components/Footer';
import SmoothScroll from '../../components/SmoothScroll';
import './speakup.css';

export const metadata: Metadata = {
  title: 'SpeakUP — Free Communication Readiness Program | TeraRobots India',
  description:
    'Speak Confidently. Grow Further. Join our free weekend Communication Readiness Program by Dr. Hema Kumar & Assim Hussain at the TeraRobots Experience Center, Kakkanad — 11:00 AM on all Saturdays & Sundays.',
};

const highlights = [
  {
    icon: MessageSquare,
    title: 'Improve Spoken English',
    description:
      'Build everyday fluency, clear sentence framing, and natural pronunciation through guided speaking drills instead of passive grammar lectures.',
  },
  {
    icon: ShieldCheck,
    title: 'Build Confidence',
    description:
      'Overcome hesitation and stage fear with structured speaking turns, vocal projection practice, and supportive peer-group feedback.',
  },
  {
    icon: TrendingUp,
    title: 'Enhance Group Discussion Skills',
    description:
      'Learn how to enter discussions smoothly, structure sharp arguments under time pressure, listen actively, and summarize key points.',
  },
  {
    icon: Briefcase,
    title: 'Prepare for Interviews',
    description:
      'Practice HR and technical-round communication, crisp self-introductions, project storytelling, and composed Q&A handling.',
  },
];

const modules = [
  {
    title: 'Spoken Fluency & Clarity Labs',
    summary:
      'Turn hesitant thoughts into clear, structured speech during everyday conversations and classroom presentations.',
    points: [
      '60-second impromptu speaking and thought structuring',
      'Eliminating filler words and improving pace and tone',
      'Practical vocabulary for academic and workplace settings',
    ],
    enquirySubject: 'SpeakUP Spoken Fluency module (Weekend batch)',
  },
  {
    title: 'Confidence & Stage Presence',
    summary:
      'Develop calm body language, eye contact, and vocal authority so you can speak up in seminars, labs, and team meetings.',
    points: [
      'Posture, gesture control, and audience engagement',
      'Managing nervousness before presentations',
      'Constructive live feedback after every speaking turn',
    ],
    enquirySubject: 'SpeakUP Confidence Building module (Weekend batch)',
  },
  {
    title: 'Group Discussion Simulations',
    summary:
      'Step into moderated GD rounds modeled on real campus placement drives and leadership assessments.',
    points: [
      'Opening strong, adding value, and handling interruptions',
      'Structuring pros, cons, and balanced conclusions',
      'Collaborative communication rather than talking over peers',
    ],
    enquirySubject: 'SpeakUP Group Discussion training (Weekend batch)',
  },
  {
    title: 'Interview & Workplace Readiness',
    summary:
      'Translate your technical projects and academic background into confident answers recruiters remember.',
    points: [
      'Mock HR and technical-communication interviews',
      'Explaining projects clearly to non-specialist panels',
      'Professional etiquette for internships and first jobs',
    ],
    enquirySubject: 'SpeakUP Interview Preparation (Weekend batch)',
  },
];

const whatYouLearn = [
  'How to communicate confidently in interviews and workplaces',
  'Present your skills and knowledge effectively',
  'Build a professional personality',
  "Stand out in today's competitive job market",
];

const credentials = [
  'IIM Ahmedabad (PhD)',
  'NIT Warangal (MTech)',
  'NIT Warangal',
  'Colorado Technical University',
  'CEO, Terarobots and Teraobjects India Pvt Ltd',
];

const idealFor = [
  {
    title: 'Undergraduate Students',
    detail:
      'Build strong spoken English and classroom presentation habits early in your degree.',
  },
  {
    title: 'Final-Year Students',
    detail:
      'Sharpen group discussion and interview readiness right before campus placement drives.',
  },
  {
    title: 'Placement Readiness Programs',
    detail:
      'Structured weekend cohorts designed to boost student shortlisting and interview conversion.',
  },
  {
    title: 'Induction & Skill Development Initiatives',
    detail:
      'Practical communication foundations for incoming college batches and institutional skill clubs.',
  },
];

const faqs = [
  {
    q: 'When are SpeakUP sessions conducted?',
    a: 'SpeakUP runs on all Saturdays and Sundays at 11:00 AM at the TERAROBOTS Experience Center in Kakkanad. Message us on WhatsApp to confirm your preferred weekend batch.',
  },
  {
    q: 'Is there a registration fee for the Communication Readiness Program?',
    a: 'Join our Free Communication Readiness Program to analyse and improve your communication skills for better job opportunities. Reserve your weekend seat directly via WhatsApp.',
  },
  {
    q: 'Who should enroll in the SpeakUP program?',
    a: 'The program is ideal for undergraduate students, final-year students preparing for placements, and college groups organizing placement readiness or induction and skill development initiatives.',
  },
  {
    q: 'How is SpeakUP different from an online video course?',
    a: 'SpeakUP is a structured, practical, in-person program led by Dr. Hema Kumar (CEO, TeraRobots) and Assim Hussain (Professional Trainer). Instead of watching recorded slides, you practice live spoken English, group discussions, and mock interviews with direct feedback.',
  },
  {
    q: 'How do I enroll or book a college cohort?',
    a: 'Click any Enquire on WhatsApp button on this page, or call +91 96330 60604 / +91 80896 37009, with your name, college or year of study, and whether you prefer Saturday or Sunday sessions.',
  },
];

export default function SpeakUpPage() {
  return (
    <div className="speakup" id="top">
      <SmoothScroll />
      <a className="skip" href="#speakup-main">
        Skip to content
      </a>

      <header className="su-header">
        <div className="su-brand-group">
          <Link href="/" className="su-home-btn" aria-label="Back to TeraRobots Home">
            <ArrowLeft size={16} aria-hidden="true" />
            Home
          </Link>
          <Link href="/" className="su-logo-link" aria-label="TeraRobots India home">
            <img
              src="/assets/images/logo.webp"
              alt="TeraRobots India"
              width={138}
              height={38}
            />
          </Link>
        </div>

        <nav className="su-nav" aria-label="SpeakUP navigation">
          <a href="#highlights">Highlights</a>
          <a href="#curriculum">Curriculum</a>
          <a href="#ideal-for">Ideal For</a>
          <a href="#schedule">Schedule</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a
          className="su-btn su-btn-primary su-btn-sm"
          href={enquiry('SpeakUP Communication Readiness Program enrollment')}
        >
          Enquire on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </header>

      <main id="speakup-main" tabIndex={-1}>
        {/* Hero */}
        <section className="su-hero" aria-labelledby="speakup-title">
          <div className="su-hero-grid">
            <div>
              <div className="su-brand-strip">
                TERAROBOTS · LEARN • IMPROVE • SUCCEED
              </div>
              <h1 id="speakup-title">
                Speak<span>UP</span>
                <span className="su-hero-sub">
                  Communication Readiness Program
                </span>
              </h1>
              <p className="su-tagline">Speak Confidently. Grow Further.</p>
              <p className="su-hero-lead">
                Join our <strong>Free Communication Readiness Program</strong>—a
                structured, practical course to build strong communication
                skills, professional confidence, and workplace readiness for
                students. Analyse &amp; improve your communication skills for
                better job opportunities <strong>on all Saturdays &amp; Sundays at 11:00 AM</strong>.
              </p>

              <div className="su-hero-actions">
                <a
                  className="su-btn su-btn-primary"
                  href={enquiry('registering for the Free SpeakUP weekend batch')}
                >
                  Register Now — Enquire on WhatsApp{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a
                  className="su-btn su-btn-accent"
                  href={enquiry('SpeakUP weekend timings and seat availability')}
                >
                  Enquire on WhatsApp
                </a>
                <Link className="su-btn su-btn-outline" href="/">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Main Website
                </Link>
              </div>

              <div className="su-hero-meta">
                <span>
                  <Calendar size={17} aria-hidden="true" />
                  All Saturdays &amp; Sundays
                </span>
                <span>
                  <Clock size={17} aria-hidden="true" />
                  11:00 AM
                </span>
                <span>
                  <MapPin size={17} aria-hidden="true" />
                  TERAROBOTS Experience Center, Kakkanad
                </span>
              </div>
            </div>

            <aside className="su-mentor-hero-card" aria-label="Lead mentor and weekend batch">
              <div className="su-mentor-hero-split">
                <div className="su-hero-portrait">
                  <img
                    src="/assets/images/dr-hema-kumar.png"
                    alt="Dr. Hema Kumar — CEO, Terarobots and Teraobjects India Pvt Ltd"
                    width={520}
                    height={560}
                  />
                </div>

                <div className="su-mentor-hero-body">
                  <div className="su-mentor-badge">
                    <Award size={14} aria-hidden="true" />
                    Learn from an Industry Leader
                  </div>
                  <h2>Dr. Hema Kumar</h2>
                  <p className="su-mentor-hero-desc">
                    Practical, in-person mentorship bridging academic rigor and
                    what recruiters actually look for in interviews and workplaces.
                  </p>
                  <ul className="su-mentor-hero-creds">
                    {credentials.map((cred) => (
                      <li key={cred}>
                        <CheckCircle2 size={15} color="#facc15" aria-hidden="true" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="su-mentor-hero-trainer">
                    Co-facilitated with <strong>Assim Hussain</strong> — Professional Trainer
                  </p>
                </div>
              </div>

              <div className="su-mentor-hero-footer">
                <div className="su-mentor-hero-slot">
                  <strong>Free Batch:</strong> 11:00 AM · All Saturdays &amp; Sundays
                </div>
                <a
                  className="su-btn su-btn-accent su-btn-sm"
                  href={enquiry('reserving a seat in SpeakUP (Saturday/Sunday 11:00 AM)')}
                >
                  Reserve Seat on WhatsApp{' '}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Why Communication Decides Placements */}
        <section className="su-reality" aria-labelledby="reality-title">
          <div className="su-reality-grid">
            <div>
              <h2 id="reality-title">
                Why Graduates Are Not Getting Jobs—Even With Good Grades and Skills?
              </h2>
              <p>
                Technical knowledge alone rarely clears campus placements or
                industry interviews. Recruiters look for candidates who can
                explain their thinking clearly, collaborate in discussions, and
                carry themselves with composure.
              </p>
              <blockquote className="su-reality-quote">
                “If you can’t express your knowledge in an interview, you won’t
                get a good job.”
              </blockquote>
              <div className="su-hero-actions">
                <a
                  className="su-btn su-btn-primary"
                  href={enquiry('joining the Free Communication Readiness Program')}
                >
                  Register Now — Enquire on WhatsApp{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="su-outcomes-card">
              <h3>What You’ll Learn</h3>
              <ul className="su-outcomes-list">
                {whatYouLearn.map((item) => (
                  <li key={item}>
                    <CheckCircle2
                      size={19}
                      color="#0369a1"
                      style={{ flexShrink: 0, marginTop: '2px' }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Program Highlights */}
        <section className="su-section" id="highlights" aria-labelledby="highlights-title">
          <div className="su-section-head">
            <div>
              <h2 id="highlights-title">Program Highlights</h2>
              <p>
                Four core capabilities practiced live in every weekend session so
                students move from knowing answers to expressing them clearly.
              </p>
            </div>
            <a
              className="su-btn su-btn-primary"
              href={enquiry('SpeakUP Program Highlights and batch details')}
            >
              Enquire on WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="su-highlights-grid">
            {highlights.map(({ icon: Icon, title, description }) => (
              <article key={title} className="su-highlight-card">
                <div className="su-icon-box" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Practical Curriculum */}
        <section
          className="su-section su-section-alt"
          id="curriculum"
          aria-labelledby="curriculum-title"
        >
          <div className="su-section-head">
            <div>
              <h2 id="curriculum-title">What You Practice Every Weekend</h2>
              <p>
                Held on all Saturdays and Sundays, each session blends guided
                frameworks with live speaking rounds and actionable feedback.
              </p>
            </div>
            <a
              className="su-btn su-btn-accent"
              href={enquiry('SpeakUP weekend curriculum and batch timings')}
            >
              Enroll via WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="su-curriculum-grid">
            {modules.map((mod) => (
              <article key={mod.title} className="su-module-card">
                <div>
                  <h3>{mod.title}</h3>
                  <p>{mod.summary}</p>
                  <ul>
                    {mod.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <a
                    className="su-btn su-btn-outline su-btn-sm"
                    href={enquiry(mod.enquirySubject)}
                  >
                    Enquire on WhatsApp{' '}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Ideal For & Enrollment Paths */}
        <section className="su-section" id="ideal-for" aria-labelledby="ideal-title">
          <div className="su-ideal-grid">
            <div>
              <h2
                id="ideal-title"
                style={{
                  fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)',
                  letterSpacing: '-0.03em',
                }}
              >
                Ideal For
              </h2>
              <p style={{ marginTop: '0.65rem' }}>
                Designed for students and campus cohorts who want measurable
                confidence in spoken English, group discussions, and interviews.
              </p>
              <ul className="su-ideal-list">
                {idealFor.map((item) => (
                  <li key={item.title}>
                    <CheckCircle2
                      size={20}
                      color="#0369a1"
                      style={{ flexShrink: 0, marginTop: '2px' }}
                      aria-hidden="true"
                    />
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="su-tracks">
              <div className="su-track-card">
                <h3>Individual Student Enrollment</h3>
                <p>
                  Join our open weekend cohorts on all Saturdays &amp; Sundays
                  at Kakkanad. Ideal for undergraduate and final-year students
                  preparing for internships and placements.
                </p>
                <a
                  className="su-btn su-btn-primary"
                  href={enquiry('individual student enrollment in SpeakUP')}
                >
                  Enroll as a Student — WhatsApp{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>

              <div className="su-track-card">
                <h3>Campus &amp; Placement Readiness Batches</h3>
                <p>
                  Planning a placement readiness program or induction &amp;
                  skill development initiative for your college? Coordinate a
                  dedicated weekend group session with our team.
                </p>
                <a
                  className="su-btn su-btn-accent"
                  href={enquiry('institutional / college batch for SpeakUP')}
                >
                  Enquire for College Batch — WhatsApp{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Venue & Weekend Schedule */}
        <section
          className="su-section su-section-alt"
          id="schedule"
          aria-labelledby="schedule-title"
        >
          <div className="su-venue-box">
            <div>
              <h2 id="schedule-title">TERAROBOTS Experience Center</h2>
              <p>
                Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi.
              </p>
              <div className="su-venue-details">
                <span>
                  <Calendar size={18} aria-hidden="true" />
                  Runs on all Saturdays &amp; Sundays
                </span>
                <span>
                  <Clock size={18} aria-hidden="true" />
                  11:00 AM
                </span>
                <span>
                  <Phone size={18} aria-hidden="true" />
                  +91 96330 60604 · +91 80896 37009
                </span>
              </div>
            </div>
            <div className="su-hero-actions" style={{ marginTop: 0 }}>
              <a
                className="su-btn su-btn-primary"
                href={enquiry('SpeakUP weekend schedule and Kakkanad venue')}
              >
                Register Now — Enquire on WhatsApp{' '}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="su-btn su-btn-outline" href="tel:+919633060604">
                Call +91 96330 60604
              </a>
              <a className="su-btn su-btn-outline" href="tel:+918089637009">
                Call +91 80896 37009
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="su-section" id="faq" aria-labelledby="faq-title">
          <div className="su-section-head">
            <div>
              <h2 id="faq-title">Program Questions</h2>
              <p>
                Quick answers on weekend batches, eligibility, and WhatsApp
                enrollment.
              </p>
            </div>
          </div>

          <div className="su-faq-list">
            {faqs.map((item, idx) => (
              <details key={item.q} open={idx === 0}>
                <summary>
                  <span>{item.q}</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Final Enrollment Banner */}
        <section className="su-cta-banner" aria-labelledby="closing-cta-title">
          <div className="su-cta-grid">
            <div className="su-cta-copy">
              <h2 id="closing-cta-title">Speak Confidently. Grow Further.</h2>
              <p>
                Join our Free Communication Readiness Program—running at 11:00
                AM on all Saturdays &amp; Sundays at the TERAROBOTS Experience
                Center, Kakkanad. Message us on WhatsApp to enroll or reserve
                your weekend seat.
              </p>
              <div className="su-cta-actions">
                <a
                  className="su-btn su-btn-primary"
                  href={enquiry('enrolling in SpeakUP Communication Readiness Program')}
                >
                  Enroll Now — Enquire on WhatsApp{' '}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <Link className="su-btn su-btn-outline" href="/">
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to TeraRobots Home
                </Link>
              </div>
            </div>

            <div className="su-cta-portrait">
              <img
                src="/assets/images/dr-hema-kumar-closing.png"
                alt="Dr. Hema Kumar, Lead Mentor for the SpeakUP Communication Readiness Program"
                width={520}
                height={650}
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
