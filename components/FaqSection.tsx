'use client';

import { useState } from 'react';

const FAQS = [
  {
    question: 'Looking For A Solution To Boost Productivity?',
    answer:
      'TeraRobots integrates robotics, automation, and IoT solutions to help streamline repetitive workflows, improve precision, and enhance productivity across industrial and educational setups.',
  },
  {
    question: 'Need An Easy Way To Manage Your Projects?',
    answer:
      'Our Project Support and 3D printing lab offer end-to-end assistance from initial component design and rapid additive prototyping to robotics assembly and sensor testing.',
  },
  {
    question: 'Seeking A User-Friendly Solution For Your Team?',
    answer:
      'Our STEM field trips and technology courses are crafted with guided sessions led by expert educators. We offer interactive learning, real-world simulations, and custom content tailored for groups of all skill levels.',
  },
  {
    question: 'How can institutions schedule an Industrial Tour or Tech Camp?',
    answer:
      'Academic institutions and colleges can reach out to us at hrteam@teraobjects.com or call +91 8089637009 to organize customized lab visits, STEM workshops, and campus demonstrations.',
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="section faq-section" id="faq">
      <div className="container">
        <div className="faq-grid">
          <div>
            <div className="badge-row">
              <span className="pill-badge badge-blue">FAQS 🔥</span>
            </div>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
              Frequently Asked
              <br />
              <span className="italic-accent">Questions</span>
            </h2>
            <p style={{ marginBottom: '32px' }}>
              Answers regarding our robotics facilities, industrial field trips,
              3D printing prototyping, and technology courses.
            </p>
            <div
              style={{
                maxWidth: '320px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <img
                src="/assets/images/faq-hero.webp"
                alt="TeraRobots FAQ Support"
                loading="lazy"
              />
            </div>
          </div>

          <div className="faq-accordion-list">
            {FAQS.map((faq, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`faq-item${isActive ? ' active' : ''}`}
                >
                  <div
                    className="faq-header"
                    role="button"
                    tabIndex={0}
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(isActive ? null : idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveIndex(isActive ? null : idx);
                      }
                    }}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-icon">+</span>
                  </div>
                  <div className="faq-content">{faq.answer}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
