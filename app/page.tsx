import Link from "next/link";
import HeroRobot from "../components/HeroRobot";
import { PrintHeadFigure } from "../components/figures/print-head/figure";
import { RoboEyesFigure } from "../components/figures/robo-eyes/figure";
import SiteHeader from "../components/SiteHeader";
import SmoothScroll from "../components/SmoothScroll";
import YellowSectionDivider from "../components/YellowSectionDivider";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import Footer, { enquiry } from "../components/Footer";

const services = [
  ["Robotics classes & field trips", "Bring your school or college group to Kakkanad for a workshop on sensors, coding and mobile robots. Ask about activities suited to your students’ age and technical experience.", "/field-trips", "Explore field trips & visits"],
  ["Engineering internships & student projects", "Discuss a design, a circuit that needs testing or a prototype that needs assembly. Share your project brief or internship interests with our engineering team.", "/careers", "View internship vacancies"],
  ["3D printing & hardware prototyping", "Turn a model into a part you can fit, test and revise. Our FDM printers work with PLA, ABS, TPU and ASA. Send a drawing and tell us how the part will be used.", "/courses", "Explore prototyping & courses"],
  ["Robotics labs for institutions", "Plan a teaching lab around your curriculum, classroom and student groups. Talk to us about the equipment and practical activities you want to support.", "/field-trips", "Explore campus programs"],
  ["Robot rentals & demonstrations", "Bring delivery robots or interactive equipment to your venue. Share the date, floor space and audience so we can discuss a suitable setup.", "/rentals", "Explore robot & tech rentals"],
  ["Gaming center & VR arena", "Book KAT VR locomotion stations, Logitech G29 racing simulators, gaming consoles, RC crawlers and reflex games at our Kakkanad facility.", "/gaming", "Explore gaming & VR center"],
];

const programs = [
  ["Industrial visits", "Explore autonomous robots, drone technology and IoT systems with a guided visit to our Kochi facility."],
  ["Technology courses", "Build practical skills in coding, electronics and robotics through guided lab sessions."],
  ["STEM & virtual reality", "Bring your students to the lab for hands-on engineering workshops and immersive VR demonstrations."],
];

export default function Home() {
  return (
    <div className="business" id="home">
      <SmoothScroll />
      <a className="skip" href="#main-content">Skip to content</a>
      <SiteHeader current="/" enquirySubject="Project enquiry" />
      <main id="main-content" tabIndex={-1}>
        <section className="fest-hero" aria-labelledby="home-title">
          <div className="fest-heading">
            <h1 id="home-title"><span className="hero-lead">Robotics &amp;</span>{" "}<strong className="hero-display">prototyping</strong>{" "}<span className="hero-location">In Kochi.</span></h1>
            <p>Explore robotics in Kakkanad, Kochi. Join a workshop, prototype hardware with our team, build a campus lab or rent a robot for a demonstration.</p>
            <div className="fest-links">
              <a className="action" href={enquiry("Robotics services")}>Book on WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a href="#capabilities">Explore services</a>
            </div>
          </div>
          <HeroRobot />
        </section>
        <section className="directory" id="capabilities">
          <div className="services-intro">
            <h2>Our Services</h2>
            <p>Choose a service to start a WhatsApp conversation with our Kakkanad team.</p>
            <RoboEyesFigure />
          </div>
          <div>{services.map(([title, description, href, linkLabel]) => (
            <article key={title} className="service-listing">
              <div><h3>{title}</h3><p>{description}</p>
                <div className="fest-links">
                  <a href={enquiry(title)} aria-label={`Enquire about ${title}`}>Enquire on WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a>
                  <Link href={href}>{linkLabel} <ArrowRight size={15} aria-hidden="true" /></Link>
                </div>
              </div>
            </article>
          ))}</div>
        </section>
        <section className="equipment" id="equipment" aria-labelledby="equipment-title">
          <h2 id="equipment-title">Our equipment</h2>
          <div className="equipment-shelf">
            {[
              ["/assets/stock/vr-headset.webp", "Virtual reality stations", "Standalone VR headsets, KAT locomotion platforms and handheld controllers for immersive sessions."],
              ["/assets/stock/racing-sim.webp", "Racing simulators", "A curved telemetry monitor and bucket seat paired with a Logitech G29 steering wheel and pedals."],
              ["/assets/stock/3d-printing.webp", "FDM 3D printers", "Snapmaker, Bambu Lab, Ender 3 and Createbot printers for functional engineering parts."],
              ["/assets/stock/health-kiosk.webp", "Health kiosk", "A self-contained station for demonstrating digital health measurements and reporting."],
            ].map(([src, title, description]) => (
              <article key={title}>
                <img src={src} alt="" loading="lazy" />
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
          <dl className="equipment-list">
            <dt>Fabrication</dt><dd>Snapmaker, Bambu Lab, Ender 3 and Createbot FDM printers for functional parts and student prototypes.</dd>
            <dt>Mobile robotics</dt><dd>Food delivery robots, robo soccer and robot competition setups.</dd>
            <dt>Remote control &amp; driving</dt><dd>1:12 scale crawlers, RC cars and a ride-on electric car.</dd>
            <dt>Gaming consoles</dt><dd>Console stations with handheld controllers for individual and group sessions.</dd>
            <dt>Reflex games</dt><dd>Falling sticks and buzz wire for coordination challenges.</dd>
          </dl>
          <YellowSectionDivider variant="home" />
        </section>
        <section className="lab" id="programs">
          <img src="/assets/stock/stem-workshop.webp" alt="Engineering students collaborating on robotics hardware at TeraRobots" loading="lazy" />
          <div><h2>Inside the lab</h2>{programs.map(([title, body], index) => <details key={title} open={index === 0}><summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary><p>{body}</p></details>)}<a className="action" href={enquiry("Group visit to the Kochi lab")}>Arrange a group visit ↗</a></div>
        </section>
        <section className="field-notes" aria-labelledby="visit-stories">
          <div>
            <h2 id="visit-stories">What a robotics visit looks like</h2>
            <p>For school groups, a visit can introduce the machines behind a familiar task, such as a robot carrying a tray. College groups can take the same example further by exploring how sensors, electronics and mechanical parts work together.</p>
            <p>Our sessions also travel to campus. At JAIN Kochi’s Deeksharambh 2026, our team demonstrated robotics, AI, drone technology and 3D printing. At Chinmaya Vishwavidyapeeth’s RoboXhibits, students explored drones, virtual reality and hands-on projects with industry professionals.</p>
            <a href="https://in.linkedin.com/company/terarobots-india">Read our campus reports</a>
            <p>Adi Shankara Institute of Engineering &amp; Technology records a visit to TeraRobots on 3 June 2026 in its Artificial Intelligence and Data Science department’s event archive.</p>
            <a href="https://www.adishankara.ac.in/artificial-intelligence-and-data-science/event-details/industrial-visit-to-terarobots-kochi">View the institute’s event record</a>
            <p>Watch a student-built laser security alarm using an Arduino Uno, explore our robotics summer camp projects, or read what visitors say about the instructors and equipment at Kakkanad.</p>
            <a href="https://www.youtube.com/@TerarobotsIndia">Watch our lab projects</a> · <a href="https://discover.lyfskills.com/listing/133263">Read the LyfSkills review summary</a>
            <PrintHeadFigure />
          </div>
          <aside aria-label="Public visitor reflections">
            <h3>In visitors’ words</h3>
            <figure>
              <blockquote>“The visit provided us with valuable exposure to the world of robotics, automation, and industry practices.”</blockquote>
              <figcaption>Industrial visit reflection shared on Akhila Joby’s <a href="https://in.linkedin.com/in/akhila-joby-0b76003a0">LinkedIn profile</a></figcaption>
            </figure>
            <figure>
              <blockquote>“It was an insightful experience that helped bridge the gap between theoretical knowledge and real-world robotics applications.”</blockquote>
              <figcaption>Robotics engineering visit reflection shared on Aswin V Panicker’s <a href="https://in.linkedin.com/in/aswin-v-panicker-253101365">LinkedIn profile</a></figcaption>
            </figure>
            <figure>
              <blockquote>“This experience helped me understand how software and hardware work together in modern automation systems.”</blockquote>
              <figcaption>College visit reflection shared on <a href="https://in.linkedin.com/in/aswaniprem">Aswani Prem K T’s LinkedIn profile</a></figcaption>
            </figure>
            <figure>
              <blockquote>“Seeing additive manufacturing in action was a highlight.”</blockquote>
              <figcaption>July 2025 workshop reflection shared on <a href="https://in.linkedin.com/in/fathima-nasrin-c-p">Fathima Nasrin C P’s LinkedIn profile</a></figcaption>
            </figure>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}


