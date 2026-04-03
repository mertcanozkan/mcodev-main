import Link from "next/link";
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiMail, FiArrowUp } from "react-icons/fi";

const QUICK_LINKS = [
  { label: "Home",         href: "/" },
  { label: "About",        href: "/about" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog",         href: "/blog" },
  { label: "Contact",      href: "/contact" },
];

const SERVICE_LINKS = [
  { label: "Frontend Development",     href: "/services#frontend" },
  { label: "Responsive Web Design",    href: "/services#responsive" },
  { label: "UI Implementation",        href: "/services#ui" },
  { label: "Performance Optimisation", href: "/services#performance" },
  { label: "Website Redesign",         href: "/services#redesign" },
  { label: "Landing Pages",            href: "/services#landing" },
];

const SOCIAL_LINKS = [
  { label: "GitHub",    href: "https://github.com",    Icon: FiGithub },
  { label: "LinkedIn",  href: "https://linkedin.com",  Icon: FiLinkedin },
  { label: "Twitter",   href: "https://twitter.com",   Icon: FiTwitter },
  { label: "Instagram", href: "https://instagram.com", Icon: FiInstagram },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-surface-600/40 bg-surface-800/80">
      {/* Back to top */}
      <div className="absolute -top-5 left-1/2 -translate-x-1/2">
        <a
          href="#top"
          aria-label="Back to top of page"
          className="flex items-center justify-center w-10 h-10 rounded-full glass border border-surface-400/30 text-text-secondary hover:text-text-primary hover:border-brand-500/40 transition-all duration-200 shadow-lg"
        >
          <FiArrowUp className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-600 shadow-lg">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2 12L5 4L8 9L11 6L14 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span className="text-lg font-bold text-text-primary">
                MCO<span className="text-brand-400">Dev</span>
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed mb-5">
              Crafting premium frontend experiences that convert. Specialising
              in modern, performant, and accessible web solutions.
            </p>
            {/* Availability dot */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 mb-5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-400">Available for projects</span>
            </div>
            {/* Social links */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`MCODev on ${label}`}
                  className="flex items-center justify-center w-9 h-9 rounded-lg border border-surface-400/30 text-text-muted hover:text-brand-400 hover:border-brand-500/40 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul role="list" className="space-y-2.5">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-text-secondary hover:text-brand-400 transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Services
            </h3>
            <ul role="list" className="space-y-2.5">
              {SERVICE_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-text-secondary hover:text-brand-400 transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <a
              href="mailto:hello@mcodev.co.uk"
              className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-brand-400 transition-colors duration-200 mb-5"
            >
              <FiMail className="w-4 h-4 text-brand-400" aria-hidden="true" />
              hello@mcodev.co.uk
            </a>

            {/* Newsletter */}
            <div className="mt-4">
              <p className="text-sm font-medium text-text-primary mb-2">Newsletter</p>
              <p className="text-xs text-text-muted mb-3">
                Frontend tips, articles, and updates. No spam.
              </p>
              <form
                action="/api/newsletter"
                method="POST"
                className="flex gap-2"
                aria-label="Newsletter signup"
              >
                <label htmlFor="footer-email" className="sr-only">Email address</label>
                <input
                  id="footer-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Your email"
                  className="flex-1 min-w-0 rounded-lg border border-surface-400/40 bg-surface-700/50 px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-500 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-surface-600/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted text-center sm:text-left">
            &copy; {new Date().getFullYear()} MCODev. All rights reserved.
          </p>
          <nav aria-label="Legal links" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-xs text-text-muted hover:text-text-secondary transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
