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
    "Explore open roles at TeraRobots India in Kakkanad, Kochi: Project Intern opportunities and the Sales & Marketing Representative full-time position.",
};

function mailtoApplication(recipient: string, subject: string, body: string) {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const projectInternMailto = mailtoApplication(
  "hrteam@teraobjects.com",
  "Application: Project Intern — TeraRobots Kochi",
  "Hello HR Team,\n\nI am writing to apply for the Project Intern role at TeraRobots & TeraObjects in Kakkanad, Kochi.\n\nName:\nCollege / Degree & Semester:\nArea of Interest (Robotics / Embedded / IoT / 3D Printing):\n"
);

const salesRepMailto = mailtoApplication(
  "hr@terarobots.com",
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
    title: "How do I apply for Project Intern?",
    body: "Send your CV or project summary to hrteam@teraobjects.com with your college, degree/semester, and areas of interest across robotics, embedded systems, IoT, or 3D printing—or start a conversation on WhatsApp.",
  },
  {
    title: "How do I apply for Sales & Marketing Representative?",
    body: "Apply directly via our active LinkedIn job posting or email your resume to hr@terarobots.com with the subject line \"Application for Sales & Marketing Executive\". Fluent English and Malayalam, willingness to travel for client meetings, and a valid two-wheeler licence are preferred.",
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
              <h2>Current openings in Kakkanad, Kochi</h2>
              <p>
                We are welcoming applications for our student{" "}
                <strong>Project Intern</strong> track and hiring a full-time{" "}
                <strong>Sales &amp; Marketing Representative</strong>.
              </p>
              <p className="careers-cv-line">
                Jobs:{" "}
                <a href={salesRepMailto}>hr@terarobots.com</a> · Internships:{" "}
                <a href={projectInternMailto}>hrteam@teraobjects.com</a>
              </p>
            </div>
            <div className="fest-links">
              <a className="action" href="#jobs">
                View open job on LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="#internships">Project Internships</a>
            </div>
          </div>
          <figure className="sub-hero-stage">
            <img
              src="/assets/images/service-robots-fleet.webp"
              alt="TeraRobot autonomous service and delivery robotics lineup"
            />
          </figure>
        </section>

        <section className="directory" id="internships" aria-labelledby="internships-title">
          <div className="services-intro">
            <h2 id="internships-title">Internships</h2>
            <p>
              Apply for our Kakkanad student internship by emailing{" "}
              <a href={projectInternMailto}>hrteam@teraobjects.com</a> or messaging our lab team on WhatsApp.
            </p>
            <ServoArmFigure />
          </div>
          <div>
            <article className="service-listing">
              <div>
                <h3>Project Intern</h3>
                <p className="listing-meta">
                  Kakkanad, Kochi · Student Internship / Project Support
                </p>
                <p>
                  Work alongside the Kakkanad engineering team on student builds, hardware prototypes, and lab projects across embedded electronics, sensors, IoT systems, robotics assembly, and FDM 3D printing.
                </p>
                <div className="fest-links">
                  <a href={projectInternMailto}>
                    Apply via Email <Mail size={15} aria-hidden="true" />
                  </a>
                  <a
                    href={enquiry("Project Intern opportunity at TeraRobots Kochi")}
                    aria-label="Enquire on WhatsApp about the Project Intern role"
                  >
                    Enquire on WhatsApp{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="directory" id="jobs" aria-labelledby="jobs-title">
          <div className="services-intro">
            <h2 id="jobs-title">Job openings</h2>
            <p>
              Active full-time recruitment in Kakkanad, Kochi. Apply directly on LinkedIn or email your resume to{" "}
              <a href={salesRepMailto}>hr@terarobots.com</a>.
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
                    Email Resume (hr@terarobots.com) <Mail size={15} aria-hidden="true" />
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
              <dt>Internship Track</dt>
              <dd>Project Intern — Student hardware, embedded, IoT, robotics &amp; 3D printing projects.</dd>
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
              <dt>HR Contacts</dt>
              <dd>
                <a href={salesRepMailto}>hr@terarobots.com</a> (Jobs) ·{" "}
                <a href={projectInternMailto}>hrteam@teraobjects.com</a> (Project Interns)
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
            src="/assets/stock/delivery-robot.webp"
            alt="Autonomous multi-tray service robot inside a modern architectural lobby"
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
                · <a href={salesRepMailto}>hr@terarobots.com</a>
              </p>
            </figure>
            <figure>
              <p className="aside-highlight-label">Internship</p>
              <p>Project Intern — Student projects &amp; engineering builds.</p>
              <p>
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
