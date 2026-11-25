import Link from 'next/link';
import brandKit from '../../brand-kit/brand-kit.json';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Brand Kit — TeraRobots India',
  description:
    'Official TeraRobots India brand kit: logos, color tokens, typography, and Industry 4.0 visual assets.',
};

export default function BrandKitPage() {
  return (
    <div className="kit">
      <header className="nav-wrapper">
        <nav className="nav-pill" aria-label="Brand Kit Navigation">
          <ul className="nav-links">
            <li>
              <Link href="/" className="nav-link">
                Home
              </Link>
            </li>
            <li>
              <a href="#logos" className="nav-link">
                Logos
              </a>
            </li>
          </ul>

          <Link href="/" className="nav-brand-logo" title="TeraRobots India">
            <img
              src="/assets/images/logo.webp"
              alt="TeraRobots Logo"
              className="menu-logo-img"
            />
          </Link>

          <ul className="nav-links">
            <li>
              <a href="#colors" className="nav-link">
                Colors
              </a>
            </li>
            <li>
              <a href="#typography" className="nav-link">
                Typography
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero-section" style={{ paddingBottom: '48px' }}>
          <div className="container">
            <div className="hero-header">
              <div className="badge-row" style={{ justifyContent: 'center' }}>
                <span className="pill-badge badge-blue">OFFICIAL BRAND KIT</span>
                <span className="pill-badge badge-green">THEME.MF READY</span>
              </div>
              <h1 className="hero-title">
                TeraRobots India{' '}
                <span className="italic-accent">Brand System</span>
              </h1>
              <p className="hero-subtitle">{brandKit.brand.positioning}</p>
              <div className="hero-cta-group">
                <Link href="/" className="btn btn-dark">
                  Back to Website
                </Link>
                <a href="/theme.mf" className="btn btn-outline" download>
                  Download theme.mf
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="logos" style={{ paddingTop: '32px' }}>
          <div className="container">
            <div className="section-headline-center">
              <h2>
                Logo <span className="italic-accent">Assets</span>
              </h2>
              <p>
                Official TeraRobots wordmark and icon marks preserved in WebP and
                PNG formats.
              </p>
            </div>

            <div className="feature-cards-grid">
              <div className="feature-card">
                <div>
                  <span
                    className="pill-badge badge-blue"
                    style={{ marginBottom: '16px' }}
                  >
                    PRIMARY WORDMARK
                  </span>
                  <div
                    style={{
                      padding: '28px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-bg-alt)',
                      marginBottom: '16px',
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={brandKit.logos.primaryWordmarkWebp}
                      alt="TeraRobots Primary Wordmark"
                      style={{ maxHeight: '54px', width: 'auto' }}
                    />
                  </div>
                  <h3>Light Surface Wordmark</h3>
                  <p>Used in the floating navigation bar and footer.</p>
                </div>
                <span className="feature-card-link">
                  {brandKit.logos.primaryWordmarkWebp}
                </span>
              </div>

              <div className="feature-card">
                <div>
                  <span
                    className="pill-badge badge-green"
                    style={{ marginBottom: '16px' }}
                  >
                    ICON MARK
                  </span>
                  <div
                    style={{
                      padding: '28px',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-bg-alt)',
                      marginBottom: '16px',
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <img
                      src={brandKit.logos.iconMarkWebp}
                      alt="TeraRobots Icon Mark"
                      style={{ maxHeight: '54px', width: 'auto' }}
                    />
                  </div>
                  <h3>Favicon &amp; Compact Mark</h3>
                  <p>Used for browser favicons, app icons, and small badges.</p>
                </div>
                <span className="feature-card-link">
                  {brandKit.logos.iconMarkWebp}
                </span>
              </div>

              <div className="feature-card">
                <div>
                  <span
                    className="pill-badge badge-purple"
                    style={{ marginBottom: '16px' }}
                  >
                    GUIDELINES
                  </span>
                  <h3>Logo Usage Rules</h3>
                  <ul
                    style={{
                      paddingLeft: '18px',
                      color: 'var(--color-text-muted)',
                      fontSize: '0.92rem',
                      display: 'grid',
                      gap: '8px',
                      marginTop: '12px',
                    }}
                  >
                    {brandKit.logos.usageRules.map((rule) => (
                      <li key={rule}>{rule}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="section"
          id="colors"
          style={{ background: 'var(--color-bg-alt)' }}
        >
          <div className="container">
            <div className="section-headline-center">
              <h2>
                Color <span className="italic-accent">Palette</span>
              </h2>
              <p>
                Design tokens synchronized with <code>theme.mf</code> and{' '}
                <code>public/assets/css/style.css</code>.
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '20px',
              }}
            >
              {brandKit.palette.map((swatch) => (
                <div
                  key={swatch.token}
                  style={{
                    background: 'var(--night)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--color-border)',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div
                    style={{
                      height: '88px',
                      backgroundColor: swatch.hex,
                      borderBottom: '1px solid var(--color-border)',
                    }}
                  />
                  <div style={{ padding: '16px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '6px',
                      }}
                    >
                      <strong style={{ fontSize: '0.95rem' }}>
                        {swatch.name}
                      </strong>
                      <code style={{ fontSize: '0.8rem' }}>{swatch.hex}</code>
                    </div>
                    <div
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--color-accent-blue)',
                        marginBottom: '6px',
                      }}
                    >
                      {swatch.token}
                    </div>
                    <p style={{ fontSize: '0.84rem' }}>{swatch.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="typography">
          <div className="container">
            <div className="section-headline-center">
              <h2>
                Typography &amp; <span className="italic-accent">Badges</span>
              </h2>
              <p>
                Plus Jakarta Sans paired with Newsreader italic editorial
                accents.
              </p>
            </div>

            <div className="feature-cards-grid">
              <div className="feature-card">
                <div>
                  <span
                    className="pill-badge badge-blue"
                    style={{ marginBottom: '12px' }}
                  >
                    PRIMARY SANS
                  </span>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>
                    Plus Jakarta Sans
                  </h3>
                  <p>
                    Clean geometric sans-serif used across all headings,
                    navigation links, cards, and body copy.
                  </p>
                </div>
              </div>

              <div className="feature-card">
                <div>
                  <span
                    className="pill-badge badge-pink"
                    style={{ marginBottom: '12px' }}
                  >
                    EDITORIAL ACCENT
                  </span>
                  <h3
                    className="italic-accent"
                    style={{ fontSize: '2rem', marginBottom: '10px' }}
                  >
                    Newsreader Italic
                  </h3>
                  <p>
                    Used on emphasized words in hero and section headlines to
                    create contrast with geometric UI text.
                  </p>
                </div>
              </div>

              <div className="feature-card">
                <div>
                  <span
                    className="pill-badge badge-green"
                    style={{ marginBottom: '12px' }}
                  >
                    PILL BADGES
                  </span>
                  <div className="badge-row" style={{ marginTop: '8px' }}>
                    <span className="pill-badge badge-green">Robotics</span>
                    <span className="pill-badge badge-blue">AI &amp; IoT</span>
                    <span className="pill-badge badge-pink">VR &amp; STEM</span>
                    <span className="pill-badge badge-purple">3D Print</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
