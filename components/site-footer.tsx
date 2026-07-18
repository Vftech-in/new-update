import Link from 'next/link'
import { Mail, Phone, MapPin, Globe } from 'lucide-react'
import { Logo } from '@/components/logo'
import { LinkedInIcon, FacebookIcon, InstagramIcon } from '@/components/social-icons'
import { navLinks, services, company } from '@/lib/site-data'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {company.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a href={company.social.linkedin} aria-label="LinkedIn" className="text-muted-foreground transition-colors hover:text-primary" target="_blank" rel="noopener noreferrer">
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a href={company.social.facebook} aria-label="Facebook" className="text-muted-foreground transition-colors hover:text-primary" target="_blank" rel="noopener noreferrer">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href={company.social.instagram} aria-label="Instagram" className="text-muted-foreground transition-colors hover:text-primary" target="_blank" rel="noopener noreferrer">
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-foreground">Company</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-foreground">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {services.slice(0, 6).map((service) => (
                <li key={service.title}>
                  <Link
                    href="/services"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="hover:text-primary">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <a href={`mailto:${company.email}`} className="hover:text-primary">
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-primary" />
                <span>{company.website}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>{company.hours.weekdays} · {company.hours.sunday}</p>
        </div>
      </div>
    </footer>
  )
}
