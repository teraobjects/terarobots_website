'use client';

import { useState } from 'react';

interface TabItem {
  id: '01' | '02' | '03';
  numLabel: string;
  title: string;
  desc: string;
  analyticsLabel: string;
  analyticsValue: string;
  analyticsTrend: string;
  heights: string[];
}

const TABS: TabItem[] = [
  {
    id: '01',
    numLabel: '01. Industrial Tours & Labs',
    title: 'Explore Real-World Robotics',
    desc: 'Explore our robotics labs, autonomous delivery robots (T5 & T8), and drone technologies to discover real-world tech innovations shaping Industry 4.0.',
    analyticsLabel: 'Industrial Tours & Lab Explorations',
    analyticsValue: '2,291+',
    analyticsTrend: '↑ 18.4% institutional visits',
    heights: ['40%', '60%', '55%', '80%', '95%', '70%', '45%'],
  },
  {
    id: '02',
    numLabel: '02. 3D Printing & Prototyping',
    title: 'Precision Additive Manufacturing',
    desc: 'From functional prototypes and custom robotic chassis to engineering components, accelerate physical hardware deployment with high precision.',
    analyticsLabel: '3D Prototyped Components & Hardware',
    analyticsValue: '4,850+',
    analyticsTrend: '↑ 32.1% precision rate',
    heights: ['35%', '50%', '42%', '75%', '90%', '65%', '40%'],
  },
  {
    id: '03',
    numLabel: '03. STEM Field Trips & Courses',
    title: 'Interactive Education & Tech Camps',
    desc: 'Build, learn, and be inspired through guided sessions led by expert educators. Hands-on coding, electronics, and robotics for students and institutions.',
    analyticsLabel: 'STEM Field Trip Students Inspired',
    analyticsValue: '156k+',
    analyticsTrend: '↑ 26.5% community growth',
    heights: ['50%', '65%', '70%', '85%', '92%', '80%', '60%'],
  },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function InsightsSection() {
  const [activeTabId, setActiveTabId] = useState<'01' | '02' | '03'>('02');
  const activeTab = TABS.find((t) => t.id === activeTabId) ?? TABS[1];

  return (
    <section className="section insights-section" id="insights">
      <div className="container">
        <div className="badge-row">
          <span className="pill-badge badge-green">INNOVATION</span>
          <span className="pill-badge badge-pink">EXCLUSIVE</span>
        </div>

        <div className="insights-header-grid">
          <div>
            <h2 className="insights-title">
              Data-driven robotics
              <br />
              <span className="italic-accent">insights</span>
            </h2>
          </div>
          <div>
            <p className="insights-desc">
              Explore our robotics labs and discover real-world tech innovations.
              We combine industrial robotics, IoT automation, and 3D printing
              with interactive engineering sessions so students, institutions,
              and industries can scale.
            </p>
          </div>
        </div>

        <div className="insights-showcase-box">
          <div className="insights-tabs-list">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <div
                  key={tab.id}
                  className={`tab-item${isActive ? ' active' : ''}`}
                  data-tab-id={tab.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveTabId(tab.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveTabId(tab.id);
                    }
                  }}
                >
                  <div className="tab-item-num">{tab.numLabel}</div>
                  <h3 className="tab-item-title">{tab.title}</h3>
                  <p className="tab-item-desc">{tab.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="analytics-display-card">
            <div className="analytics-top-row">
              <div>
                <div className="analytics-label" id="analyticsLabel">
                  {activeTab.analyticsLabel}
                </div>
                <div className="analytics-value" id="analyticsValue">
                  {activeTab.analyticsValue}
                </div>
                <div className="analytics-trend" id="analyticsTrend">
                  {activeTab.analyticsTrend}
                </div>
              </div>
              <div className="pill-badge badge-blue">Real-Time</div>
            </div>

            <div className="bar-chart-stage">
              <svg
                className="chart-spline-svg"
                viewBox="0 0 320 140"
                preserveAspectRatio="none"
              >
                <path
                  d="M 20 90 Q 65 70 110 80 T 200 40 T 290 60"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="2.5"
                  strokeDasharray="4 4"
                  opacity="0.6"
                />
              </svg>

              {DAYS.map((day, idx) => {
                const isFriday = day === 'Fri';
                return (
                  <div className="bar-col" key={day}>
                    <div
                      className={`bar-pillar${isFriday ? ' active-pillar' : ''}`}
                      style={{ height: activeTab.heights[idx] }}
                    />
                    <span
                      className="bar-day-label"
                      style={
                        isFriday
                          ? { fontWeight: 700, color: '#0f172a' }
                          : undefined
                      }
                    >
                      {day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
