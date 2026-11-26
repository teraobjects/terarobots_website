import type { Metadata } from "next";
import { HealthKioskFigure } from "../../components/figures/health-kiosk/figure";
import { RcCrawlerArenaFigure } from "../../components/figures/rc-crawler/figure";
import ProductPageShell, {
  type ProductPageConfig,
} from "../../components/ProductPageShell";

export const metadata: Metadata = {
  title:
    "Robo & Technology Rentals | TeraRobots India — Events & Tech Fests",
  description:
    "Rent autonomous delivery robots, KAT VR stations, Logitech G29 racing simulators, 1:12 RC crawler arenas, health kiosks, and robo competition setups for events and tech fests.",
};

const config: ProductPageConfig = {
  currentPath: "/rentals",
  pageId: "rentals",
  headerSubject: "Robot & technology rentals",
  heroLead: "Events & Tech Fests",
  heroDisplay: "Rentals",
  heroLocation: "& Exhibits.",
  heroSummary:
    "Bring autonomous delivery robots, KAT VR stations, racing simulators, RC arenas, and clinical-grade health kiosks directly to your campus tech fest, launch, or venue.",
  heroCtaSubject: "Robot & tech equipment rental enquiry",
  heroExploreLabel: "Browse rental catalog",
  heroImage: "/assets/equipment/rentals-fleet.webp",
  heroImageAlt:
    "TeraRobots delivery fleet featuring KEENON W3, KEENON T5, TeraRobots T9, and glass-cabinet delivery robot",
  directoryHeading: "Event & tech-fest catalog",
  directoryIntro:
    "Share your event date, floor space, and audience on WhatsApp to confirm availability and custom package pricing.",
  directoryFigure: <HealthKioskFigure />,
  notesFigure: <RcCrawlerArenaFigure />,
  offerings: [
    {
      title: "Food & Beverage Delivery Robots",
      meta: "Catalog rate: ₹10,000 / day",
      description:
        "Introduce autonomous delivery robots at your venue to carry food, beverages, or welcome items directly to guests and visitors.",
      enquirySubject: "Renting Food Delivery Robots for an event",
    },
    {
      title: "VR Stations (KAT VR + Meta Quest)",
      meta: "Catalog rate: ₹10,000 / day",
      description:
        "Complete VR booth including multi-point touchscreen monitor, KAT VR platform, cord bracket, high-performance gaming PC, and Oculus / Meta Quest headset with handheld controllers.",
      enquirySubject: "Renting KAT VR Stations for an event",
    },
    {
      title: "Racing Simulator Rig (Logitech G29)",
      meta: "Catalog rate: ₹12,000 / day",
      description:
        "Turnkey racing setup with gaming chair, Logitech G29 Driving Force steering wheel and pedals, high-performance PC, and multi-point monitor stand.",
      enquirySubject: "Renting Racing Simulator Rig",
    },
    {
      title: "1:12 Scale RC Crawler Arena & Robo Competitions",
      meta: "RC Arena: ₹10,000 / day · Competitions from ₹10,000",
      description:
        "Indoor multi-terrain RC crawler course (hills, bridges, riverbanks) plus complete Robo Soccer, Robo War, and RC Car Race competition setups.",
      enquirySubject: "Renting RC Crawler Arena or Robo Competition setup",
    },
    {
      title: "Health Kiosk",
      meta: "Catalog rate: ₹8,000 / day",
      description:
        "Self-contained station featuring certified clinical-grade devices that test 65 health parameters with instant digital reports in 10 minutes.",
      enquirySubject: "Renting the Digital Health Kiosk",
    },
    {
      title: "Ride-On Electric Car, Consoles & Reflex Games",
      meta: "Ride-on EV: ₹6,000 / day · Consoles & Reflex Games: ₹4,000 / day",
      description:
        "Two-person drivable electric car, console gaming stations, and crowd-pleasing Falling Stick and Buzz Wire reflex challenges.",
      enquirySubject: "Renting Ride-On EV, Gaming Consoles, or Reflex Games",
    },
  ],
  showcaseHeading: "Event-ready hardware",
  showcaseItems: [
    {
      src: "/assets/stock/delivery-robot.webp",
      alt: "Autonomous white three-tray delivery robot",
      title: "Delivery robot fleet",
      description:
        "Multiple autonomous tray configurations ready for hospitality and tech events.",
    },
    {
      src: "/assets/stock/vr-headset.webp",
      alt: "Standalone VR headset and motion controllers in studio lighting",
      title: "KAT VR booth",
      description:
        "High-footfall interactive attraction for college fests and exhibitions.",
    },
    {
      src: "/assets/stock/racing-sim.webp",
      alt: "Sim-racing bucket seat and force-feedback steering wheel rig",
      title: "Logitech G29 simulator",
      description:
        "Authentic force-feedback driving rig with dedicated monitor stand.",
    },
    {
      src: "/assets/stock/health-kiosk.webp",
      alt: "Digital self-service clinical health diagnostic kiosk",
      title: "Health kiosk",
      description:
        "65 health parameters with instant digital reports in 10 minutes.",
    },
  ],
  specs: [
    {
      term: "VR Station Setup",
      detail:
        "Multi-point touchscreen monitor, monitor stand, KAT VR platform, KAT cord bracket, high-performance gaming PC, and Oculus / Meta Quest headset.",
    },
    {
      term: "Racing Simulator",
      detail:
        "Multi-point touchscreen monitor, stand, high-performance PC, Logitech G29 steering wheel & pedals, and racing chair.",
    },
    {
      term: "Robo Competitions",
      detail:
        "Turnkey Robo Soccer, Robo War, and RC Car Race event setups for college tech fests.",
    },
    {
      term: "Space & Power",
      detail:
        "Share your venue floor space, indoor/outdoor cover, and event schedule via WhatsApp before booking.",
    },
  ],
  labImage: "/assets/stock/rc-crawler.webp",
  labImageAlt: "1:12 scale RC rock crawler climbing a wooden obstacle track",
  labHeading: "How event bookings work",
  details: [
    {
      title: "What to share when booking",
      body: "Send your event date, venue location, estimated audience size, and available floor space on WhatsApp so we can recommend the right mix of robots, VR, or simulators.",
    },
    {
      title: "Multi-station tech fest packages",
      body: "Colleges and corporate organizers regularly bundle VR Stations, Racing Simulators, Delivery Robots, and Reflex Games for full-day engagement zones.",
    },
    {
      title: "On-site demonstration support",
      body: "Our team coordinates setup, calibration, and safe guest operation throughout your event.",
    },
  ],
  labCtaLabel: "Check rental availability on WhatsApp",
  labCtaSubject: "Event & Tech Fest Rental Booking",
  notesHeading: "Built for college fests, launches & expos",
  notesContent: (
    <>
      <p>
        TeraRobots brings interactive Industry 4.0 attractions to campus tech
        fests, corporate family days, hospitality launches, and public expos
        across Kerala.
      </p>
      <p>
        From autonomous delivery robots greeting guests to KAT VR and Logitech
        G29 racing zones, every unit is maintained and tested at our Kakkanad
        facility.
      </p>
    </>
  ),
  asideHeading: "Event package highlights",
  highlightsList: [
    {
      label: "Tech Fests & Campus Expos",
      text: "Combine KAT VR, Racing Simulators, Robo Soccer, Robo War, and RC Crawler tracks into one crowd-drawing arena.",
    },
    {
      label: "Hospitality & Corporate Launches",
      text: "Autonomous food delivery robots and instant 10-minute Health Kiosk demonstrations for memorable guest experiences.",
    },
    {
      label: "Direct Booking Line",
      text: "Confirm event dates and transport logistics directly on WhatsApp (+91 80896 37009).",
    },
  ],
  relatedLinks: [
    { href: "/gaming", label: "Kakkanad Gaming & VR Center" },
    { href: "/field-trips", label: "Field Trips & Industrial Visits" },
  ],
};

export default function RentalsPage() {
  return <ProductPageShell config={config} />;
}
