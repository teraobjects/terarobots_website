import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Footer, { enquiry } from "./Footer";
import SiteHeader from "./SiteHeader";
import SmoothScroll from "./SmoothScroll";
import YellowSectionDivider, {
  type DividerVariant,
} from "./YellowSectionDivider";

export interface OfferingItem {
  title: string;
  description: string;
  enquirySubject: string;
  meta?: string;
}

export interface ShowcaseCard {
  src: string;
  alt: string;
  title: string;
  description: string;
}

export interface SpecRow {
  term: string;
  detail: string;
}

export interface DetailItem {
  title: string;
  body: string;
}

export interface ReflectionQuote {
  quote: string;
  author: string;
  href: string;
  linkLabel: string;
}

export interface ProductPageConfig {
  currentPath: string;
  pageId: Exclude<DividerVariant, "home" | "careers">;
  headerSubject: string;
  heroLead: string;
  heroDisplay: string;
  heroLocation: string;
  heroSummary: string;
  heroCtaSubject: string;
  heroExploreLabel: string;
  heroImage: string;
  heroImageAlt: string;
  directoryHeading: string;
  directoryIntro: string;
  offerings: OfferingItem[];
  showcaseHeading: string;
  showcaseItems: ShowcaseCard[];
  specs: SpecRow[];
  labImage: string;
  labImageAlt: string;
  labHeading: string;
  details: DetailItem[];
  labCtaLabel: string;
  labCtaSubject: string;
  notesHeading: string;
  notesContent: ReactNode;
  asideHeading: string;
  directoryFigure?: ReactNode;
  notesFigure?: ReactNode;
  quotes?: ReflectionQuote[];
  highlightsList?: { label: string; text: string }[];
  relatedLinks?: { href: string; label: string }[];
}

export default function ProductPageShell({ config }: { config: ProductPageConfig }) {
  return (
    <div className="business" id={config.pageId}>
      <SmoothScroll />
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <SiteHeader
        current={config.currentPath}
        enquirySubject={config.headerSubject}
      />
      <main id="main-content" tabIndex={-1}>
        <section className="fest-hero sub-hero" aria-labelledby="page-title">
          <div className="fest-heading">
            <h1 id="page-title">
              <span className="hero-lead">{config.heroLead}</span>{" "}
              <strong className="hero-display">{config.heroDisplay}</strong>{" "}
              <span className="hero-location">{config.heroLocation}</span>
            </h1>
            <p>{config.heroSummary}</p>
            <div className="fest-links">
              <a className="action" href={enquiry(config.heroCtaSubject)}>
                Book on WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a href="#offerings">{config.heroExploreLabel}</a>
            </div>
          </div>
          <figure className="sub-hero-stage">
            <img src={config.heroImage} alt={config.heroImageAlt} />
          </figure>
        </section>

        <section className="directory" id="offerings">
          <div className="services-intro">
            <h2>{config.directoryHeading}</h2>
            <p>{config.directoryIntro}</p>
            {config.directoryFigure}
          </div>
          <div>
            {config.offerings.map((item) => (
              <article key={item.title} className="service-listing">
                <div>
                  <h3>{item.title}</h3>
                  {item.meta ? <p className="listing-meta">{item.meta}</p> : null}
                  <p>{item.description}</p>
                  <a
                    href={enquiry(item.enquirySubject)}
                    aria-label={`Enquire about ${item.title}`}
                  >
                    Enquire on WhatsApp{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="equipment"
          id="hardware"
          aria-labelledby="showcase-title"
        >
          <h2 id="showcase-title">{config.showcaseHeading}</h2>
          <div className="equipment-shelf">
            {config.showcaseItems.map((card) => (
              <article key={card.title}>
                <img src={card.src} alt={card.alt} loading="lazy" />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
          <dl className="equipment-list">
            {config.specs.map((spec) => (
              <div key={spec.term} className="spec-row-pair">
                <dt>{spec.term}</dt>
                <dd>{spec.detail}</dd>
              </div>
            ))}
          </dl>
          <YellowSectionDivider variant={config.pageId} />
        </section>

        <section className="lab" id="details">
          <img src={config.labImage} alt={config.labImageAlt} loading="lazy" />
          <div>
            <h2>{config.labHeading}</h2>
            {config.details.map((d, index) => (
              <details key={d.title} open={index === 0}>
                <summary>
                  {d.title}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{d.body}</p>
              </details>
            ))}
            <a className="action" href={enquiry(config.labCtaSubject)}>
              {config.labCtaLabel}{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="field-notes" aria-labelledby="notes-title">
          <div>
            <h2 id="notes-title">{config.notesHeading}</h2>
            {config.notesContent}
            {config.relatedLinks && config.relatedLinks.length > 0 ? (
              <p className="related-nav">
                Explore more:{" "}
                {config.relatedLinks.map((lnk, i) => (
                  <span key={lnk.href}>
                    {i > 0 ? " · " : ""}
                    <Link href={lnk.href}>{lnk.label}</Link>
                  </span>
                ))}
              </p>
            ) : null}
            {config.notesFigure}
          </div>
          <aside aria-label={config.asideHeading}>
            <h3>{config.asideHeading}</h3>
            {config.quotes?.map((q) => (
              <figure key={q.author}>
                <blockquote>“{q.quote}”</blockquote>
                <figcaption>
                  Shared by {q.author} on{" "}
                  <a href={q.href}>{q.linkLabel}</a>
                </figcaption>
              </figure>
            ))}
            {config.highlightsList?.map((hl) => (
              <figure key={hl.label}>
                <p className="aside-highlight-label">{hl.label}</p>
                <p>{hl.text}</p>
              </figure>
            ))}
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
