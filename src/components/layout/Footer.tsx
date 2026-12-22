import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import Logo from "./Logo";

// Footer link groups. Each group becomes one column.
const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Find Turfs", href: "/turfs" },
      { label: "Football Turfs", href: "/turfs?category=Football" },
      { label: "Cricket Grounds", href: "/turfs?category=Cricket" },
      { label: "Badminton Courts", href: "/turfs?category=Badminton" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Create account", href: "/register" },
      { label: "My bookings", href: "/dashboard" },
      { label: "List your turf", href: "/#for-owners" },
    ],
  },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "YouTube", href: "https://youtube.com", icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-content">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {/* Column 1: logo, short text and social icons */}
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-secondary-content/70">
            Find a turf near you, book a free slot and pay online in a few clicks.
          </p>
          <div className="mt-5 flex gap-2">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="btn btn-circle btn-sm border-none bg-white/10 text-secondary-content hover:bg-primary"
              >
                <social.icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Columns 2 and 3: link groups */}
        {footerLinks.map((group) => (
          <div key={group.title}>
            <h3 className="font-semibold">{group.title}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-secondary-content/70 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Column 4: contact */}
        <div>
          <h3 className="font-semibold">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-secondary-content/70">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" /> Mirpur, Dhaka
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-accent" /> +880 1700-000000
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-accent" /> support@turfbook.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-secondary-content/60 sm:px-6 lg:px-8">
          © 2026 TurfBook. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
