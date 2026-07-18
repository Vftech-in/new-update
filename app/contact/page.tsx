import type { Metadata } from 'next'
import { Mail, Phone, MapPin, Clock, Globe } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact-form'
import { company } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact VeriForm Technologies in Bengaluru for IT infrastructure, procurement, cloud, cybersecurity and managed services. Call +91 80954 58550 or email info@vftech.in.',
}

const details = [
  {
    icon: MapPin,
    label: 'Corporate Office',
    value: company.address,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: company.phone,
    href: `tel:${company.phone.replace(/\s/g, '')}`,
  },
  {
    icon: Mail,
    label: 'Email',
    value: company.email,
    href: `mailto:${company.email}`,
  },
  {
    icon: Globe,
    label: 'Website',
    value: company.website,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's build your future-ready IT environment"
        description="Your trusted partner for IT infrastructure and business technology solutions. Reach out and our team will respond within one business day."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-8">
            <div className="space-y-5">
              {details.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-heading text-base font-semibold text-foreground hover:text-primary"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-heading text-base font-semibold text-foreground">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="rounded-xl border border-border bg-secondary/40 p-6">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="font-heading text-base font-semibold text-foreground">
                  Business Hours
                </h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{company.hours.weekdays}</p>
              <p className="text-sm text-muted-foreground">{company.hours.sunday}</p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  )
}
