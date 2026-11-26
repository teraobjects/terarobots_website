import type { Metadata } from "next";
import { DeliveryBotFigure } from "../../components/figures/delivery-bot/figure";
import { DroneQuadFigure } from "../../components/figures/drone-quad/figure";
import ProductPageShell, {
  type ProductPageConfig,
} from "../../components/ProductPageShell";

export const metadata: Metadata = {
  title:
    "Field Trips & Industrial Visits | TeraRobots India — Kakkanad, Kochi",
  description:
    "Guided industrial visits, school robotics field trips, STEM & VR workshops, and campus demonstrations by TeraRobots India in Kakkanad, Kochi.",
};

const config: ProductPageConfig = {
  currentPath: "/field-trips",
  pageId: "field-trips",
  headerSubject: "Field trip & industrial visit",
  heroLead: "Schools & Colleges",
  heroDisplay: "Field Trips",
  heroLocation: "& Visits.",
  heroSummary:
    "Bring your school or college group to Kakkanad, Kochi for guided industrial visits, sensor and robotics workshops, and live VR & 3D-printing demonstrations.",
  heroCtaSubject: "Booking an Industrial Visit or Field Trip",
  heroExploreLabel: "Explore visit formats",
  heroImage: "/assets/images/service-robots-fleet.webp",
  heroImageAlt: "TeraRobot autonomous delivery and service robot lineup",
  directoryHeading: "Visit & workshop formats",
  directoryIntro:
    "Choose a format suited to your students’ age, curriculum, and batch size.",
  directoryFigure: <DeliveryBotFigure />,
  notesFigure: <DroneQuadFigure />,
  offerings: [
    {
      title: "College Industrial Visits",
      description:
        "Explore autonomous delivery robots, drone technology, IoT systems, and additive manufacturing with a guided visit to our Kochi facility.",
      enquirySubject: "College Industrial Visit to TeraRobots Kochi",
    },
    {
      title: "School Robotics Classes & Field Trips",
      description:
        "Introduce school batches to the sensors, coding, and mechanical parts behind real machines—tailored to your students’ age and experience.",
      enquirySubject: "School Robotics Field Trip",
    },
    {
      title: "STEM & Virtual Reality Sessions",
      description:
        "Bring your students to the lab for hands-on engineering workshops paired with immersive KAT VR and headset demonstrations.",
      enquirySubject: "STEM & Virtual Reality Field Trip",
    },
    {
      title: "On-Campus Workshops & Exhibitions",
      description:
        "Invite our engineering team to your institution for induction programs, tech fests, and live demonstrations of robotics, AI, drones, and 3D printing.",
      enquirySubject: "On-campus STEM workshop or exhibition",
    },
  ],
  showcaseHeading: "What students see on the floor",
  showcaseItems: [
    {
      src: "/assets/stock/delivery-robot.webp",
      alt: "Autonomous multi-tray hospitality delivery robot",
      title: "Delivery robots",
      description:
        "See how sensors, navigation, and hardware work together in real service robots.",
    },
    {
      src: "/assets/stock/vr-headset.webp",
      alt: "Engineer testing standalone VR headset and motion controllers",
      title: "Virtual reality stations",
      description:
        "Experience KAT VR locomotion platforms, headsets, and handheld controllers.",
    },
    {
      src: "/assets/stock/racing-sim.webp",
      alt: "Force-feedback racing simulator cockpit with telemetry monitor",
      title: "Racing simulators",
      description:
        "Monitor and gaming chair paired with a Logitech G29 wheel and pedals.",
    },
    {
      src: "/assets/stock/health-kiosk.webp",
      alt: "Modern digital health screening kiosk station",
      title: "Digital health kiosk",
      description:
        "Inspect a clinical-grade station demonstrating automated health reporting.",
    },
  ],
  specs: [
    {
      term: "Autonomous Systems",
      detail:
        "Food delivery robots, drone technology demonstrations, and IoT automation workflows.",
    },
    {
      term: "Additive Manufacturing",
      detail:
        "Snapmaker, Bambu Lab, Ender 3, and Createbot FDM printers working with PLA, ABS, TPU, and ASA.",
    },
    {
      term: "Interactive Zones",
      detail:
        "KAT VR stations, racing simulators, ride-on electric car, RC crawlers, and reflex challenges.",
    },
    {
      term: "Venue",
      detail:
        "TeraRobots Experience Center, Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi.",
    },
  ],
  labImage: "/assets/stock/drone-lab.webp",
  labImageAlt: "Multi-rotor drone, test bench instruments, and robotics equipment for visiting student batches",
  labHeading: "Planning your group visit",
  details: [
    {
      title: "How sessions adapt for schools vs. colleges",
      body: "For school groups, visits introduce how familiar machines work—like a robot carrying a tray. College groups go deeper into how sensors, electronics, software, and mechanical assemblies work together.",
    },
    {
      title: "Scheduling a batch on WhatsApp",
      body: "Share your institution name, preferred date, approximate student count, and department or grade level on WhatsApp so our coordinators can confirm an itinerary.",
    },
    {
      title: "Campus travel & induction programs",
      body: "Our team also travels to college campuses for induction events and exhibitions—just as we demonstrated at JAIN Kochi’s Deeksharambh 2026 and Chinmaya Vishwavidyapeeth’s RoboXhibits.",
    },
  ],
  labCtaLabel: "Arrange a group visit on WhatsApp",
  labCtaSubject: "Group industrial visit or school field trip",
  notesHeading: "Verified campus & institute visits",
  notesContent: (
    <>
      <p>
        At JAIN Kochi’s Deeksharambh 2026, our team demonstrated robotics, AI,
        drone technology, and 3D printing. At Chinmaya Vishwavidyapeeth’s
        RoboXhibits, students explored drones, virtual reality, and hands-on
        projects with industry professionals.
      </p>
      <p>
        Adi Shankara Institute of Engineering &amp; Technology records a visit
        to TeraRobots on 3 June 2026 in its Artificial Intelligence and Data
        Science department’s event archive.
      </p>
      <p>
        <a href="https://www.adishankara.ac.in/artificial-intelligence-and-data-science/event-details/industrial-visit-to-terarobots-kochi">
          View Adi Shankara Institute’s event record
        </a>{" "}
        ·{" "}
        <a href="https://discover.lyfskills.com/listing/133263">
          Read the LyfSkills review summary
        </a>
      </p>
    </>
  ),
  asideHeading: "In visitors’ words",
  quotes: [
    {
      quote:
        "The visit provided us with valuable exposure to the world of robotics, automation, and industry practices.",
      author: "Akhila Joby",
      href: "https://in.linkedin.com/in/akhila-joby-0b76003a0",
      linkLabel: "LinkedIn",
    },
    {
      quote:
        "It was an insightful experience that helped bridge the gap between theoretical knowledge and real-world robotics applications.",
      author: "Aswin V Panicker",
      href: "https://in.linkedin.com/in/aswin-v-panicker-253101365",
      linkLabel: "LinkedIn",
    },
    {
      quote:
        "This experience helped me understand how software and hardware work together in modern automation systems.",
      author: "Aswani Prem K T",
      href: "https://in.linkedin.com/in/aswaniprem",
      linkLabel: "LinkedIn",
    },
  ],
  relatedLinks: [
    { href: "/courses", label: "Student Courses & Projects" },
    { href: "/rentals", label: "Tech Fest & Event Rentals" },
  ],
};

export default function FieldTripsPage() {
  return <ProductPageShell config={config} />;
}
