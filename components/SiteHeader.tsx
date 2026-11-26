import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { enquiry } from "./Footer";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/field-trips", label: "Field Trips" },
  { href: "/rentals", label: "Rentals" },
  { href: "/gaming", label: "Gaming" },
  { href: "/careers", label: "Careers" },
  { href: "/speakup", label: "SpeakUP" },
];

export default function SiteHeader({
  current = "/",
  enquirySubject = "Project enquiry",
}: {
  current?: string;
  enquirySubject?: string;
}) {
  return (
    <header className="mast">
      <Link href="/" aria-label="TeraRobots India home">
        <img
          width="170"
          height="21"
          src="/assets/images/logo-light.png"
          alt="TeraRobots India home"
        />
      </Link>
      <nav aria-label="Primary">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current === item.href ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <a className="action" href={enquiry(enquirySubject)}>
        Book on WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </header>
  );
}
