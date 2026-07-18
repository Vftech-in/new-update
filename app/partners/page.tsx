import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { PartnersShowcase } from '@/components/partners-showcase'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'Technology Partners',
  description:
    'VeriForm Technologies partners with leading global technology manufacturers and software providers including Dell, HP, Lenovo, Cisco, Microsoft, AWS, Fortinet, Sophos and more.',
}

export default function PartnersPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Ecosystem"
        title="Our OEM & technology partners"
        description="VeriForm Technologies partners with leading global technology manufacturers and software providers to deliver reliable, scalable and future-ready solutions."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <PartnersShowcase />
        <p className="mt-12 rounded-lg border border-border bg-secondary/40 px-5 py-4 text-sm text-muted-foreground">
          Technology partners may vary based on project requirements and customer
          preferences. All products are sourced through authorized channels to
          ensure genuine hardware, valid licensing and full warranty support.
        </p>
      </section>

      <CtaBand />
    </>
  )
}
