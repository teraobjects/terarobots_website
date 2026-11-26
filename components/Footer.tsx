import Link from "next/link";

export function enquiry(subject: string) {
  const text = `Hello TeraRobots India, I would like to enquire about ${subject}.`;
  return `https://wa.me/918089637009?text=${encodeURIComponent(text)}`;
}

export default function Footer() {
  return (
    <footer className="contact-panel" id="contact">
      <div>
        <h2>Visit our Kochi lab</h2>
        <p>Rajagiri Valley Road, Kakkanad<br />Kochi, Kerala, India</p>
        <nav aria-label="Social channels">
          <a href="https://www.instagram.com/terarobots_india/">Instagram</a>
          <a href="https://in.linkedin.com/company/terarobots-india">LinkedIn</a>
          <a href="https://www.youtube.com/@TerarobotsIndia">YouTube</a>
          <Link href="/careers">Careers &amp; Internships</Link>
        </nav>
      </div>
      <div>
        <h3>Bookings &amp; project enquiries</h3>
        <p>Tell us your preferred date, group size or project brief.</p>
        <a className="action" href={enquiry("a booking")}>Book on WhatsApp ↗</a>
        <p><a href="tel:+918089637009">+91 80896 37009</a></p>
      </div>
    </footer>
  );
}
