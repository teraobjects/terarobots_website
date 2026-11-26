import type { Metadata } from "next";
import { DevBoardFigure } from "../../components/figures/dev-board/figure";
import { OscilloscopeFigure } from "../../components/figures/oscilloscope/figure";
import ProductPageShell, {
  type ProductPageConfig,
} from "../../components/ProductPageShell";

export const metadata: Metadata = {
  title:
    "Student Courses, Projects & Internships | TeraRobots India — Kochi",
  description:
    "Hands-on robotics courses, engineering internships, final-year project mentoring, and FDM 3D printing & hardware prototyping at TeraRobots Kakkanad, Kochi.",
};

const config: ProductPageConfig = {
  currentPath: "/courses",
  pageId: "courses",
  headerSubject: "Student courses, projects & internships",
  heroLead: "Hands-on lab training",
  heroDisplay: "Courses",
  heroLocation: "& Projects.",
  heroSummary:
    "Build practical skills in coding, electronics, IoT, and robotics through guided lab sessions, engineering internships, and 3D-printed hardware prototyping in Kakkanad, Kochi.",
  heroCtaSubject: "Student courses & internships at TeraRobots",
  heroExploreLabel: "Explore programs",
  heroImage: "/assets/stock/arduino-circuit.webp",
  heroImageAlt: "Embedded microcontroller and ultrasonic sensor circuit bench at TeraRobots",
  directoryHeading: "Courses, projects & lab support",
  directoryIntro:
    "Choose a track to start a WhatsApp conversation with our Kakkanad engineering team.",
  directoryFigure: <DevBoardFigure />,
  notesFigure: <OscilloscopeFigure />,
  offerings: [
    {
      title: "Technology & Robotics Courses",
      description:
        "Build practical skills in coding, electronics, sensors, and mobile robotics through guided hands-on lab sessions at our Kochi facility.",
      enquirySubject: "Technology & Robotics Courses",
    },
    {
      title: "Engineering Internships",
      description:
        "Work alongside our engineering team on circuits that need testing, embedded programming, and real hardware assembly.",
      enquirySubject: "Engineering Internships at TeraRobots",
    },
    {
      title: "Student Final-Year & Mini Projects",
      description:
        "Discuss your design brief—from Arduino Uno sensor builds to autonomous robots—get circuit testing support, and assemble working prototypes.",
      enquirySubject: "Student Project Support",
    },
    {
      title: "3D Printing & Hardware Prototyping",
      description:
        "Turn a 3D model into a physical part you can fit, test, and revise. Our FDM printers work with PLA, ABS, TPU, and ASA.",
      enquirySubject: "3D Printing & Hardware Prototyping",
    },
  ],
  showcaseHeading: "Tools & hardware in the lab",
  showcaseItems: [
    {
      src: "/assets/stock/3d-printing.webp",
      alt: "FDM 3D printer extruding a purple prototype gear",
      title: "3D printing & rapid parts",
      description:
        "Work directly with Snapmaker, Bambu Lab, Ender 3, Createbot, and functional filament materials.",
    },
    {
      src: "/assets/stock/pcb-macro.webp",
      alt: "Close-up of embedded microchip and surface-mount circuit pathways",
      title: "Embedded code & IoT",
      description:
        "Bridge microcontroller firmware, sensor readings, and system testing.",
    },
    {
      src: "/assets/stock/stem-workshop.webp",
      alt: "Engineering student team testing wheeled robot hardware",
      title: "Project mentoring",
      description:
        "Structured guidance from design review and wiring to working demo.",
    },
    {
      src: "/assets/stock/drone-lab.webp",
      alt: "Multi-rotor engineering drone resting on an electronics bench",
      title: "Autonomous drones & flight",
      description:
        "Explore flight controllers, telemetry, sensors, and custom airframes.",
    },
  ],
  specs: [
    {
      term: "FDM 3D Printers",
      detail:
        "Snapmaker, Bambu Lab, Ender 3, and Createbot printers supporting PLA, ABS, TPU, and ASA.",
    },
    {
      term: "Focus Areas",
      detail:
        "Robotics, automation, IoT systems, embedded electronics, sensors, and coding.",
    },
    {
      term: "Lab Projects",
      detail:
        "Student-built Arduino Uno projects, robotics summer camp builds, and custom prototypes.",
    },
    {
      term: "Communication Readiness",
      detail:
        "Weekend SpeakUP sessions help students present projects and clear technical interviews.",
    },
  ],
  labImage: "/assets/stock/lab-testing.webp",
  labImageAlt: "Robotics engineer testing hardware wiring and telemetry on a lab workstation",
  labHeading: "How lab mentoring works",
  details: [
    {
      title: "Bring a brief or pick a track",
      body: "Whether you have a college mini-project brief, want an internship slot, or need 3D-printed brackets and enclosures, share your requirements on WhatsApp so our engineers can match the right batch or lab bench.",
    },
    {
      title: "Send models for 3D printing",
      body: "Share your CAD/STL drawing and tell us how the part will be used so we can advise on PLA, ABS, TPU, or ASA material selection.",
    },
    {
      title: "Hands-on testing before submission",
      body: "Inspect wiring, test sensors, iterate on mechanical mounts, and verify your system works before your college viva or demonstration.",
    },
  ],
  labCtaLabel: "Discuss your course or project on WhatsApp",
  labCtaSubject: "Course or student project enquiry",
  notesHeading: "From classroom theory to real hardware",
  notesContent: (
    <>
      <p>
        Students visiting and training at Kakkanad move beyond slide decks to
        work directly with embedded controllers, additive manufacturing, and
        live autonomous machines.
      </p>
      <p>
        Watch student-built Arduino Uno projects such as our laser security
        alarm and robotics summer camp builds on our YouTube channel.
      </p>
      <p>
        <a href="https://www.youtube.com/@TerarobotsIndia">
          Watch our lab projects on YouTube
        </a>{" "}
        ·{" "}
        <a href="https://in.linkedin.com/company/terarobots-india">
          Follow campus updates on LinkedIn
        </a>
      </p>
    </>
  ),
  asideHeading: "Student & workshop reflections",
  quotes: [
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
    {
      quote: "Seeing additive manufacturing in action was a highlight.",
      author: "Fathima Nasrin C P",
      href: "https://in.linkedin.com/in/fathima-nasrin-c-p",
      linkLabel: "LinkedIn",
    },
  ],
  relatedLinks: [
    { href: "/speakup", label: "SpeakUP Communication Program" },
    { href: "/field-trips", label: "Field Trips & Industrial Visits" },
  ],
};

export default function CoursesPage() {
  return <ProductPageShell config={config} />;
}
