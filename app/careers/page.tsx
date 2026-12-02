import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ExternalLink, Mail } from "lucide-react";
import { ServoArmFigure } from "../../components/figures/servo-arm/figure";
import { SolderingStationFigure } from "../../components/figures/soldering-station/figure";
import Footer, { enquiry } from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import SmoothScroll from "../../components/SmoothScroll";
import YellowSectionDivider from "../../components/YellowSectionDivider";

const LINKEDIN_SALES_JOB_URL =
  "https://in.linkedin.com/jobs/view/sales-and-marketing-representative-at-terarobots-india-4485461256";

export const metadata: Metadata = {
  title: "Careers & Internships | TeraRobots India — Kakkanad, Kochi",
  description:
    "Bring your final-year project and finish it in a real robotics lab in Kakkanad, Kochi, any month of the year. Compare three internship tracks (Project Support, Lab Intern, Paid Intern) by who pays, length and what you leave with.",
};

function mailtoApplication(recipient: string, subject: string, body: string) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const internApplicationBody = (track: string) =>
  `Hello HR Team,\n\nI am writing to apply for the ${track} track at TeraRobots India in Kakkanad, Kochi.\n\nName:\nCollege / Degree & Semester:\nArea of Interest (Robotics / Embedded / IoT / 3D Printing):\nPreferred start month:\n`;

const projectInternMailto = mailtoApplication(
  "hrteam@teraobjects.com",
  "Application: Lab Intern — TeraRobots Kochi",
  internApplicationBody("Lab Intern")
);

type InternshipTrack = {
  id: string;
  step: string;
  name: string;
  open: boolean;
  summary: string;
  terms: { label: string; value: string }[];
  points: { label: string; text: string }[];
  primary: { label: string; href: string };
  whatsappSubject: string;
};

const internshipTracks: InternshipTrack[] = [
  {
    id: "project-support",
    step: "01",
    name: "Project Support",
    open: true,
    summary:
      "Bring your own academic or final-year project and build it in our Kakkanad lab with an engineer beside you, any month of the year.",
    terms: [
      { label: "Who pays", value: "Student-funded, quoted after we review your project" },
      { label: "Length", value: "2–8 weeks, start any month" },
      { label: "You leave with", value: "Working prototype, demo video, project report, certificate" },
    ],
    points: [
      {
        label: "How it works:",
        text: "Share your project title, idea and college deadline on WhatsApp. We scope the hardware, components and lab time, then quote before anything starts. There is no fixed fee until your project is scoped.",
      },
      {
        label: "What we provide:",
        text: "Bench space, components, embedded and IoT debugging, FDM 3D printing, and one-to-one guidance from the engineering team. The build and the learning stay yours.",
      },
    ],
    primary: {
      label: "Send your project on WhatsApp",
      href: enquiry("Project Support for my academic project (title, idea and deadline below)"),
    },
    whatsappSubject: "Project Support track at TeraRobots Kochi",
  },
  {
    id: "lab-intern",
    step: "02",
    name: "Lab Intern",
    open: false,
    summary:
      "Work alongside the Kakkanad engineering team on in-house builds, hardware prototypes and lab projects across embedded electronics, sensors, IoT, robotics assembly and FDM 3D printing.",
    terms: [
      { label: "Who pays", value: "Free: no fee and no stipend" },
      { label: "Length", value: "4–8 weeks, small cohorts" },
      { label: "You leave with", value: "Internship certificate, LOR on merit" },
    ],
    points: [
      {
        label: "Selection:",
        text: "A short practical task or interview, so every intern gets real bench time.",
      },
      {
        label: "Status:",
        text: "There is no Lab Intern opening right now. New cohorts will be announced on this page.",
      },
    ],
    primary: { label: "Register interest via Email", href: projectInternMailto },
    whatsappSubject: "the next Lab Intern opening at TeraRobots Kochi",
  },
  {
    id: "paid-intern",
    step: "03",
    name: "Paid Intern",
    open: false,
    summary:
      "A stipended internship on real product and client work at TeraRobots India, offered by invitation to strong Lab Interns and candidates.",
    terms: [
      { label: "Who pays", value: "TeraRobots pays a stipend, amount shared with the offer" },
      { label: "Length", value: "3–6 months" },
      { label: "You leave with", value: "Paid experience, certificate, LOR on merit" },
    ],
    points: [
      {
        label: "Intake:",
        text: "By invitation. Most Paid Interns start as Lab Interns. Strong interns may be considered for full-time roles. There is no Paid Intern opening right now; new openings will be announced on this page.",
      },
    ],
    primary: {
      label: "Ask to be notified on WhatsApp",
      href: enquiry("being notified about the next Paid Intern opening at TeraRobots Kochi"),
    },
    whatsappSubject: "Paid Intern track at TeraRobots Kochi",
  },
];

const salesRepMailto = mailtoApplication(
  "hrteam@teraobjects.com",
  "Application for Sales & Marketing Executive",
  "Hello HR Team,\n\nI am writing to apply for the Sales & Marketing Representative position at TeraRobots India (Kakkanad, Kochi).\n\nName:\nQualification & Experience:\nLanguages Spoken:\nTwo-Wheeler & Valid Licence (Yes/No):\nPhone:\n"
);

const labHighlights = [
  {
    src: "/assets/stock/arduino-circuit.webp",
    alt: "Hands debugging microcontroller breadboard and oscilloscope waveforms",
    title: "Embedded electronics & sensors",
    description:
      "Hardware lab in Kakkanad supporting circuits, sensors, IoT workflows, and testing.",
  },
  {
    src: "/assets/stock/3d-printing.webp",
    alt: "FDM 3D printer extruding functional prototype gear",
    title: "FDM 3D printing bay",
    description:
      "Snapmaker, Bambu Lab, Ender 3, and Createbot printers running PLA, ABS, TPU, and ASA.",
  },
  {
    src: "/assets/stock/drone-lab.webp",
    alt: "Autonomous multi-rotor drone and bench test equipment",
    title: "Robotics & drone demonstrations",
    description:
      "Autonomous delivery robots, multi-rotor drones, and live campus demonstration units.",
  },
  {
    src: "/assets/stock/stem-workshop.webp",
    alt: "Engineering team collaborating on a wheeled robotics platform",
    title: "Interactive lab & events floor",
    description:
      "KAT VR stations, Logitech G29 racing rigs, and guided industrial visit programs.",
  },
];

const applicationFaq = [
  {
    title: "Which internship track is right for me?",
    body: "Project Support is open now: choose it if you already have an academic or final-year project to build. Lab Intern (in-house builds for 4–8 weeks) and Paid Intern (by invitation) have no current openings; new intakes will be announced on this page.",
  },
  {
    title: "Who pays for each internship track?",
    body: "Project Support is student-funded: we quote after reviewing your project on WhatsApp, and nothing is charged before scoping. Lab Intern is free, with no fee and no stipend. Paid Intern carries a stipend from TeraRobots, shared with the offer.",
  },
  {
    title: "How do I apply for an internship?",
    body: "For Project Support, send your project title, idea and deadline on WhatsApp. Lab Intern and Paid Intern are not accepting applications right now; new intakes will be announced on this page.",
  },
  {
    title: "How do I apply for Sales & Marketing Representative?",
    body: "Apply directly via our active LinkedIn job posting or email your resume to hrteam@teraobjects.com with the subject line \"Application for Sales & Marketing Executive\". Fluent English and Malayalam, willingness to travel for client meetings, and a valid two-wheeler licence are preferred.",
  },
  {
    title: "Where is the office and lab located?",
    body: "TeraRobots India, Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi, Kerala.",
  },
];

export default function CareersPage() {
  return (
    <div className="business" id="careers">
      <SmoothScroll />
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <SiteHeader
        current="/careers"
        enquirySubject="Careers & Project Intern enquiry"
      />
      <main id="main-content" tabIndex={-1}>
        <section className="fest-hero sub-hero" aria-labelledby="page-title">
          <div className="fest-heading">
            <h1 id="page-title">
              <span className="hero-lead">TeraRobots India</span>{" "}
              <strong className="hero-display">Careers</strong>{" "}
              <span className="hero-location">&amp; Internships.</span>
            </h1>
            <div className="careers-callout">
              <h2>Bring your final-year project. Finish it in a real lab.</h2>
              <p>
                Project support is <strong>open now</strong> and runs any month
                of the year in Kakkanad, Kochi. Compare our internship tracks by
                who pays, how long they run and what you leave with. We are also
                hiring a
                full-time <strong>Sales &amp; Marketing Representative</strong>.
              </p>
              <p className="careers-cv-line">
                HR &amp; Applications:{" "}
                <a href="mailto:hrteam@teraobjects.com">hrteam@teraobjects.com</a>
              </p>
            </div>
            <div className="fest-links">
              <a className="action" href="#internships">
                Compare internship tracks <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#jobs">Sales &amp; Marketing job</a>
            </div>
          </div>
          <figure className="sub-hero-stage">
            <img
              src="/assets/stock/careers-hiring-person.webp"
              alt="Confident young professional in a blazer holding a portfolio — we are hiring"
            />
          </figure>
        </section>

        <section className="directory" id="internships" aria-labelledby="internships-title">
          <div className="services-intro">
            <h2 id="internships-title">Internships</h2>
            <p>
              Three tracks, one working lab. Each one states who pays, how long
              it runs and what you take back to college.
            </p>
            <ol className="intern-ladder" aria-label="How the internship tracks connect">
              {internshipTracks.map((track) => (
                <li key={track.id}>
                  <a href={`#${track.id}`}>
                    <span aria-hidden="true">{track.step}</span>
                    {track.name}
                    <em className={track.open ? "is-open" : undefined}>
                      {track.open ? "Open" : "No opening"}
                    </em>
                  </a>
                </li>
              ))}
            </ol>
            <p className="intern-ladder-note">
              Start with your own project, join our in-house builds, then earn a
              stipended place.
            </p>
            <ServoArmFigure />
          </div>
          <div>
            {internshipTracks.map((track) => (
              <article
                className="service-listing intern-track"
                id={track.id}
                key={track.id}
                aria-labelledby={`${track.id}-title`}
              >
                <div>
                  <p className="intern-track-step">
                    Track {track.step}
                    <span className={track.open ? "intern-status is-open" : "intern-status"}>
                      {track.open ? "Open now" : "No current opening"}
                    </span>
                  </p>
                  <h3 id={`${track.id}-title`}>{track.name}</h3>
                  <p className="listing-meta">Kakkanad, Kochi · Robotics, embedded, IoT &amp; 3D printing</p>
                  <p>{track.summary}</p>
                  <dl className="intern-terms">
                    {track.terms.map((term) => (
                      <div key={term.label}>
                        <dt>{term.label}</dt>
                        <dd>{term.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="role-points">
                    {track.points.map((point) => (
                      <li key={point.label}>
                        <strong>{point.label}</strong> {point.text}
                      </li>
                    ))}
                  </ul>
                  {!track.open ? (
                    <div className="fest-links">
                      <span className="action is-disabled" aria-disabled="true">
                        Applications closed
                      </span>
                    </div>
                  ) : (
                  <div className="fest-links">
                    <a className="action" href={track.primary.href}>
                      {track.primary.label}{" "}
                      {track.primary.href.startsWith("mailto:") ? (
                        <Mail size={15} aria-hidden="true" />
                      ) : (
                        <ArrowUpRight size={15} aria-hidden="true" />
                      )}
                    </a>
                    {track.primary.href.startsWith("mailto:") && (
                      <a
                        href={enquiry(track.whatsappSubject)}
                        aria-label={`Enquire on WhatsApp about the ${track.name} track`}
                      >
                        Enquire on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="directory" id="jobs" aria-labelledby="jobs-title">
          <div className="services-intro">
            <h2 id="jobs-title">Job openings</h2>
            <p>
              Active full-time recruitment in Kakkanad, Kochi. Apply directly on LinkedIn or email your resume to{" "}
              <a href={salesRepMailto}>hrteam@teraobjects.com</a>.
            </p>
          </div>
          <div>
            <article className="service-listing">
              <div>
                <h3>Sales &amp; Marketing Representative</h3>
                <p className="listing-meta">
                  Kakkanad, Kochi, Kerala · Full-time · Entry level · ₹9,300 – ₹15,000 / month · In person
                </p>
                <p>
                  Expand TeraRobots India’s partnerships across schools, colleges, corporates, and event organizers for Robotics, Automation, 3D Printing, Virtual Reality, Drone Technology, industrial visits, and tech exhibitions.
                </p>
                <ul className="role-points">
                  <li>
                    <strong>Responsibilities:</strong> Business development &amp; lead generation (cold calling, email campaigns, networking, field visits), pitching solutions, scheduling demos, preparing quotations/proposals, supporting social &amp; exhibition promotions, and CRM/follow-up reporting.
                  </li>
                  <li>
                    <strong>Requirements:</strong> Bachelor’s degree in Business Administration, Marketing, Commerce, or related field; 1–3 years in sales/business development preferred (confident freshers welcome); fluent English &amp; Malayalam; basic CRM/digital marketing skills; willingness to travel for client visits (two-wheeler &amp; valid licence preferred).
                  </li>
                  <li>
                    <strong>Benefits &amp; Schedule:</strong> Posted 30 October 2026 on LinkedIn · Includes cell phone reimbursement, leave encashment, paid sick time, and paid time off.
                  </li>
                </ul>
                <div className="fest-links">
                  <a
                    className="action"
                    href={LINKEDIN_SALES_JOB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Apply on LinkedIn <ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <a href={salesRepMailto}>
                    Email Resume (hrteam@teraobjects.com) <Mail size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={enquiry("Sales & Marketing Representative role at TeraRobots India")}
                    aria-label="Enquire on WhatsApp about Sales & Marketing Representative"
                  >
                    Enquire on WhatsApp{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section
          className="equipment"
          id="environment"
          aria-labelledby="env-title"
        >
          <h2 id="env-title">Inside TeraRobots Kakkanad</h2>
          <div className="equipment-shelf">
            {labHighlights.map((card) => (
              <article key={card.title}>
                <img src={card.src} alt={card.alt} loading="lazy" />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
          <dl className="equipment-list">
            <div className="spec-row-pair">
              <dt>Internship Tracks</dt>
              <dd>
                <a href="#project-support">Project Support</a> (open now: student-funded, 2–8 weeks, any month) ·{" "}
                <a href="#lab-intern">Lab Intern</a> (free, 4–8 weeks; no current opening) ·{" "}
                <a href="#paid-intern">Paid Intern</a> (stipend, 3–6 months, by invitation; no current opening).
              </dd>
            </div>
            <div className="spec-row-pair">
              <dt>Open Job</dt>
              <dd>
                <a
                  href={LINKEDIN_SALES_JOB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Sales &amp; Marketing Representative
                </a>{" "}
                — Full-time, In person, Kakkanad, Kochi (₹9,300 – ₹15,000 / month).
              </dd>
            </div>
            <div className="spec-row-pair">
              <dt>HR Contact</dt>
              <dd>
                <a href="mailto:hrteam@teraobjects.com">hrteam@teraobjects.com</a> (Jobs &amp; Project Interns)
              </dd>
            </div>
            <div className="spec-row-pair">
              <dt>Location</dt>
              <dd>
                Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi,
                Kerala.
              </dd>
            </div>
          </dl>
          <YellowSectionDivider variant="careers" />
        </section>

        <section className="lab" id="how-to-apply">
          <img
            src="/assets/images/speakup-interview-prep.webp"
            alt="Candidate reviewing a resume portfolio folder while preparing for an interview"
            loading="lazy"
          />
          <div>
            <h2>How to apply</h2>
            {applicationFaq.map((d, index) => (
              <details key={d.title} open={index === 0}>
                <summary>
                  {d.title}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{d.body}</p>
              </details>
            ))}
            <a
              className="action"
              href={LINKEDIN_SALES_JOB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              View LinkedIn job post <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="field-notes" aria-labelledby="career-notes-title">
          <div>
            <h2 id="career-notes-title">Work at the Kochi robotics center</h2>
            <p>
              Located in Kakkanad next to Magic Cinemas, TeraRobots India brings
              together live delivery robots, autonomous drones, FDM 3D printing,
              and interactive VR stations under one roof.
            </p>
            <p>
              Students already learn on our floor. Adi Shankara Institute of
              Engineering &amp; Technology records a visit to TeraRobots on 3 June
              2026, and our team has demonstrated robotics, drones and 3D printing
              at JAIN Kochi’s Deeksharambh 2026 and Chinmaya Vishwavidyapeeth’s
              RoboXhibits.
            </p>
            <p>
              <a href="https://www.adishankara.ac.in/artificial-intelligence-and-data-science/event-details/industrial-visit-to-terarobots-kochi">
                View Adi Shankara Institute’s event record
              </a>
            </p>
            <p className="related-nav">
              Explore also:{" "}
              <Link href="/courses">Student Courses &amp; Projects</Link> ·{" "}
              <Link href="/rentals">Robot &amp; Event Rentals</Link>
            </p>
            <SolderingStationFigure />
          </div>
          <aside aria-label="Direct recruitment links">
            <h3>Recruitment links</h3>
            <figure>
              <p className="aside-highlight-label">Full-time job</p>
              <p>Sales &amp; Marketing Representative — Kakkanad, Kochi.</p>
              <p>
                <a
                  href={LINKEDIN_SALES_JOB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply on LinkedIn ↗
                </a>{" "}
                · <a href={salesRepMailto}>hrteam@teraobjects.com</a>
              </p>
            </figure>
            <figure>
              <p className="aside-highlight-label">Internships</p>
              <p>Project Support is open now. Lab Intern and Paid Intern: no current opening.</p>
              <p>
                <a href="#internships">Compare tracks</a> ·{" "}
                <a href={projectInternMailto}>hrteam@teraobjects.com</a>
              </p>
            </figure>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
