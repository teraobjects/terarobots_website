import type { Metadata } from "next";
import { RacingSimFigure } from "../../components/figures/racing-sim/figure";
import { VrPlatformFigure } from "../../components/figures/vr-platform/figure";
import ProductPageShell, {
  type ProductPageConfig,
} from "../../components/ProductPageShell";

export const metadata: Metadata = {
  title:
    "Gaming Center & VR Facilities | TeraRobots India — Kakkanad, Kochi",
  description:
    "Experience KAT VR omni-directional stations, Logitech G29 racing simulators, console gaming, 1:12 RC crawlers, ride-on electric cars, and reflex games in Kakkanad, Kochi.",
};

const config: ProductPageConfig = {
  currentPath: "/gaming",
  pageId: "gaming",
  headerSubject: "Gaming & VR Center booking",
  heroLead: "Play & Experience",
  heroDisplay: "Gaming",
  heroLocation: "& VR Zone.",
  heroSummary:
    "Walk in or book a group session in Kakkanad, Kochi for full-body KAT VR locomotion, Logitech G29 racing simulators, gaming consoles, RC crawlers, and reflex challenges.",
  heroCtaSubject: "Booking a Gaming & VR Center session in Kakkanad",
  heroExploreLabel: "Explore gaming zones",
  heroImage: "/assets/images/kat-vr.webp",
  heroImageAlt: "Player running on the KAT VR omni-directional platform",
  directoryHeading: "Interactive zones & rigs",
  directoryIntro:
    "Message us on WhatsApp with your preferred day and group size to reserve simulator or VR slots.",
  directoryFigure: <RacingSimFigure />,
  notesFigure: <VrPlatformFigure />,
  offerings: [
    {
      title: "KAT VR Omni-Directional Arena",
      description:
        "Walk, run, and turn inside virtual environments on the KAT VR platform paired with Oculus / Meta Quest headsets, handheld controllers, and a dedicated gaming PC.",
      enquirySubject: "KAT VR Arena slot booking",
    },
    {
      title: "Logitech G29 Racing Simulators",
      description:
        "Take the wheel in a full racing chair with Logitech G29 force-feedback steering, pedals, and a crisp monitor for solo laps or head-to-head challenges.",
      enquirySubject: "Racing Simulator slot booking",
    },
    {
      title: "Gaming Console Stations",
      description:
        "Dedicated console setups with ergonomic handheld controllers built for casual play, tournaments, and group sessions.",
      enquirySubject: "Gaming Console session booking",
    },
    {
      title: "Ride-On Electric Car & 1:12 RC Crawlers",
      description:
        "Take a spin in our two-person drivable electric ride-on car or test precision driving control with 1:12 scale RC crawlers and RC cars.",
      enquirySubject: "Ride-On Electric Car & RC Cars session",
    },
    {
      title: "Reflex & Coordination Challenges",
      description:
        "Compete with friends on Falling Sticks reaction drops and steady-hand Buzz Wire speed challenges.",
      enquirySubject: "Reflex Games & group challenge session",
    },
  ],
  showcaseHeading: "Inside the Kakkanad arena",
  showcaseItems: [
    {
      src: "/assets/stock/vr-headset.webp",
      alt: "VR headset and handheld controllers in dark studio lighting",
      title: "VR Arena & KAT platform",
      description:
        "360-degree physical movement synchronized with standalone VR.",
    },
    {
      src: "/assets/stock/racing-sim.webp",
      alt: "Force-feedback racing simulator cockpit with curved display",
      title: "Racing simulator",
      description:
        "Force-feedback steering wheel, triple pedals, and bucket seat.",
    },
    {
      src: "/assets/stock/console-gaming.webp",
      alt: "Wireless console game controllers under violet and gold light",
      title: "Console gaming",
      description:
        "Responsive multi-player console stations for friends and teams.",
    },
    {
      src: "/assets/stock/rc-crawler.webp",
      alt: "1:12 scale RC crawler climbing an indoor rocky bridge track",
      title: "1:12 RC crawler track",
      description:
        "Precision off-road obstacle course alongside our two-person electric car.",
    },
  ],
  specs: [
    {
      term: "Virtual Reality",
      detail:
        "KAT VR platform, KAT cord bracket, Oculus / Meta Quest headsets with handheld controllers, and high-performance gaming PCs.",
    },
    {
      term: "Driving & Simulators",
      detail:
        "Logitech G29 Driving Force wheel & pedals with racing chair, plus 1:12 scale RC crawlers and two-person ride-on EV.",
    },
    {
      term: "Consoles & Reflex",
      detail:
        "Console gaming setups alongside Falling Sticks and Buzz Wire coordination games.",
    },
    {
      term: "Location",
      detail:
        "TeraRobots Experience Center, Next to Magic Cinemas, Rajagiri Valley Road, Kakkanad, Kochi.",
    },
  ],
  labImage: "/assets/images/vr-terarobot-player.webp",
  labImageAlt:
    "Visitor wearing a TeraRobot standalone VR headset and holding dual motion controllers",
  labHeading: "Visiting the gaming center",
  details: [
    {
      title: "Individual walk-ins & friend groups",
      body: "Message us on WhatsApp before visiting so we can hold your KAT VR, racing simulator, or console slot for your group.",
    },
    {
      title: "Guided setup & safety briefing",
      body: "Our staff fits headsets, calibrates the KAT VR harness, and adjusts racing rig pedals before your session begins.",
    },
    {
      title: "Want to bring these rigs to your event?",
      body: "Every VR station, racing simulator, console station, and reflex game can also be booked for college tech fests and corporate events via our Rentals page.",
    },
  ],
  labCtaLabel: "Reserve a gaming session on WhatsApp",
  labCtaSubject: "Gaming Center slot reservation",
  notesHeading: "More than a typical gaming café",
  notesContent: (
    <>
      <p>
        Located right inside the TeraRobots Experience Center in Kakkanad (next
        to Magic Cinemas), our gaming and VR zone lets visitors step straight
        from full-body VR locomotion and force-feedback racing into a live
        robotics and 3D-printing lab.
      </p>
      <p>
        Ideal for weekend hangouts, student groups after campus visits, and
        friendly reflex challenges.
      </p>
    </>
  ),
  asideHeading: "Facility highlights",
  highlightsList: [
    {
      label: "All-in-One Experience Center",
      text: "Combine KAT VR, Logitech G29 racing, consoles, and robot demonstrations under one roof in Kakkanad.",
    },
    {
      label: "Group & College Add-On",
      text: "Many visiting student batches pair their industrial lab tour with VR and simulator sessions.",
    },
    {
      label: "Easy Slot Booking",
      text: "Reach us directly on WhatsApp (+91 80896 37009) with your preferred date and group size.",
    },
  ],
  relatedLinks: [
    { href: "/rentals", label: "Rent These Setups for Events" },
    { href: "/field-trips", label: "STEM & VR Field Trips" },
  ],
};

export default function GamingPage() {
  return <ProductPageShell config={config} />;
}
