import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import { ServoArmFigure } from "../../components/figures/servo-arm/figure";
import { SolderingStationFigure } from "../../components/figures/soldering-station/figure";
import Footer, { enquiry } from "../../components/Footer";
import SiteHeader from "../../components/SiteHeader";
import SmoothScroll from "../../components/SmoothScroll";
import YellowSectionDivider from "../../components/YellowSectionDivider";

export const metadata: Metadata = {
  title: "Careers & Internships | TeraRobots India — Kakkanad, Kochi",
  description:
    "Interested in working with us? We offer Student Internships, on-the-job training, and other learning opportunities at TeraRobots & TeraObjects in Kakkanad, Kochi. Send your CV to hrteam@teraobjects.com.",
};

interface Vacancy {
  title: string;
  meta: string;
  description: string;
  mailSubject: string;
  whatsappSubject: string;
}

const vacancies: Vacancy[] = [
  {
    title: "Robotics & Embedded Systems Intern",
    meta: "Kakkanad, Kochi · Student Internship / On-the-Job Training",
    description:
      "Assist engineers with sensor integration, circuit testing, microcontroller firmware, and mobile robotics assembly and demonstrations.",
    mailSubject: "Application: Robotics & Embedded Systems Intern",
    whatsappSubject: "Robotics & Embedded Systems Internship vacancy",
  },
  {
    title: "3D Printing & Hardware Prototyping Intern",
    meta: "Kakkanad, Kochi · Student Internship / On-the-Job Training",
    description:
      "Prepare CAD/STL models, operate FDM printers (Snapmaker, Bambu Lab, Ender 3, Createbot) with PLA, ABS, TPU, and ASA, and test mechanical fits.",
    mailSubject: "Application: 3D Printing & Hardware Prototyping Intern",
    whatsappSubject: "3D Printing & Hardware Prototyping Internship vacancy",
  },
  {
    title: "STEM Lab & Workshop Trainee",
    meta: "Kakkanad & Campus Visits · On-the-Job Training",
    description:
      "Support guided school and college industrial visits, demonstrate autonomous robots, VR stations, and assist educators during hands-on workshops.",
    mailSubject: "Application: STEM Lab & Workshop Trainee",
    whatsappSubject: "STEM Lab & Workshop Trainee opening",
  },
  {
    title: "Software, IoT & Web Development Intern",
    meta: "Kakkanad, Kochi · Student Internship / Learning Opportunity",
    description:
      "Build and test IoT telemetry workflows, web interfaces, and diagnostic tools supporting TeraRobots & TeraObjects lab systems.",
    mailSubject: "Application: Software, IoT & Web Development Intern",
    whatsappSubject: "Software, IoT & Web Development Internship vacancy",
  },
];

function mailtoApplication(subject: string) {
  const body =
    "Hello HR Team,\n\nI am writing to apply for an internship / learning opportunity at TeraRobots & TeraObjects.\n\nName:\nCollege / Degree & Year:\nSkills / Area of Interest:\n";
  return `mailto:hrteam@teraobjects.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const showcaseItems = [
  {
    src: "/assets/stock/arduino-circuit.webp",
    alt: "Hands debugging microcontroller breadboard and oscilloscope waveforms",
    title: "Embedded & IoT systems",
    description: "Real debugging, firmware iteration, and hardware bring-up.",
  },
  {
    src: "/assets/stock/3d-printing.webp",
    alt: "FDM 3D printer extruding functional prototype gear",
    title: "3D printing & robotics",
    description:
      "Daily work across FDM fabrication, drones, and delivery robots.",
  },
  {
    src: "/assets/stock/drone-lab.webp",
    alt: "Autonomous multi-rotor drone and bench test equipment",
    title: "Drone & sensor bench",
    description:
      "Document builds, run tests, and calibrate multi-axis robotics hardware.",
  },
  {
    src: "/assets/stock/stem-workshop.webp",
    alt: "Engineering interns collaborating on wheeled robotics platform",
    title: "Collaborative builds",
    description:
      "Support live VR, simulator, and robotics demonstrations with our engineering team.",
  },
];

const applicationFaq = [
  {
    title: "What should I include when emailing my CV?",
    body: "Send your CV to hrteam@teraobjects.com with the role you are interested in, your college/degree and current semester, any projects or GitHub/CAD links, and when you can join at Kakkanad.",
  },
  {
    title: "Who can apply for internships & on-the-job training?",
    body: "Engineering and degree students looking for practical internships, final-year students building applied skills, and graduates seeking hands-on hardware or software training.",
  },
  {
    title: "Where is the workplace located?",
    body: "TeraRobots Experience Center & Engineering Lab, Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi, Kerala.",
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
        enquirySubject="Internships & Career opportunities"
      />
      <main id="main-content" tabIndex={-1}>
        <section className="fest-hero sub-hero" aria-labelledby="page-title">
          <div className="fest-heading">
            <h1 id="page-title">
              <span className="hero-lead">TeraRobots &amp; TeraObjects</span>{" "}
              <strong className="hero-display">Careers</strong>{" "}
              <span className="hero-location">&amp; Internships.</span>
            </h1>
            <div className="careers-callout">
              <h2>Interested in working with us?</h2>
              <p>
                We offer Student Internships, on-the-job training, and other
                learning opportunities.
              </p>
              <p className="careers-cv-line">
                Send us your CV:{" "}
                <a
                  href={mailtoApplication(
                    "Internship / On-the-Job Training Application"
                  )}
                >
                  hrteam@teraobjects.com
                </a>
              </p>
            </div>
            <div className="fest-links">
              <a
                className="action"
                href={mailtoApplication(
                  "Internship / Career Application — TeraRobots"
                )}
              >
                <Mail size={16} aria-hidden="true" />
                Send CV to hrteam@teraobjects.com
              </a>
              <a href="#openings">View internship vacancies</a>
            </div>
          </div>
          <figure className="sub-hero-stage">
            <img
              src="/assets/equipment/service-robots.png"
              alt="TeraRobots autonomous robotics hardware lineup"
            />
          </figure>
        </section>

        <section className="directory" id="openings">
          <div className="services-intro">
            <h2>Internship vacancies</h2>
            <p>
              Apply by sending your CV to{" "}
              <a href="mailto:hrteam@teraobjects.com">hrteam@teraobjects.com</a>{" "}
              or message our Kakkanad team on WhatsApp.
            </p>
            <ServoArmFigure />
          </div>
          <div>
            {vacancies.map((job) => (
              <article key={job.title} className="service-listing">
                <div>
                  <h3>{job.title}</h3>
                  <p className="listing-meta">{job.meta}</p>
                  <p>{job.description}</p>
                  <div className="fest-links">
                    <a href={mailtoApplication(job.mailSubject)}>
                      Apply via Email <Mail size={15} aria-hidden="true" />
                    </a>
                    <a
                      href={enquiry(job.whatsappSubject)}
                      aria-label={`Enquire on WhatsApp about ${job.title}`}
                    >
                      Enquire on WhatsApp{" "}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="equipment"
          id="environment"
          aria-labelledby="env-title"
        >
          <h2 id="env-title">Where you learn &amp; build</h2>
          <div className="equipment-shelf">
            {showcaseItems.map((card) => (
              <article key={card.title}>
                <img src={card.src} alt={card.alt} loading="lazy" />
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
          <dl className="equipment-list">
            <div className="spec-row-pair">
              <dt>Programs Offered</dt>
              <dd>
                Student Internships, on-the-job training, and guided hardware
                &amp; software learning opportunities.
              </dd>
            </div>
            <div className="spec-row-pair">
              <dt>Send Your CV</dt>
              <dd>
                <a href="mailto:hrteam@teraobjects.com">
                  hrteam@teraobjects.com
                </a>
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
              href={mailtoApplication("Internship Application — TeraRobots")}
            >
              Send your CV <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="field-notes" aria-labelledby="career-notes-title">
          <div>
            <h2 id="career-notes-title">Hands-on exposure in Kochi</h2>
            <p>
              At TeraRobots and TeraObjects India, interns and trainees work on
              tangible hardware, 3D printing, embedded circuits, and campus
              demonstrations—not abstract slide decks.
            </p>
            <p className="related-nav">
              Explore also:{" "}
              <Link href="/courses">Student Courses &amp; Projects</Link> ·{" "}
              <Link href="/speakup">SpeakUP Communication Program</Link>
            </p>
            <SolderingStationFigure />
          </div>
          <aside aria-label="Direct recruitment contact">
            <h3>Recruitment contact</h3>
            <figure>
              <p className="aside-highlight-label">Interested in working with us?</p>
              <p>
                We offer Student Internships, on-the-job training, and other
                learning opportunities.
              </p>
              <p>
                Send us your CV:{" "}
                <a href="mailto:hrteam@teraobjects.com">
                  hrteam@teraobjects.com
                </a>
              </p>
            </figure>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
