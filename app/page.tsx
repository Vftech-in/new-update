import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Hero } from '@/components/home/hero'
import { Stats } from '@/components/home/stats'
import { WhyUs } from '@/components/home/why-us'
import { CapabilityGrid } from '@/components/capability-grid'
import { ServicesGrid } from '@/components/services-grid'
import { SectionHeading } from '@/components/section-heading'
import { CtaBand } from '@/components/cta-band'
import { BrandLogo } from '@/components/brand-logo'
import { Button } from '@/components/ui/button'
import { partnerGroups, industries } from '@/lib/site-data'

const featuredBrands = [
  { name: 'Dell Technologies', slug: 'dell' },
  { name: 'HP Inc.', slug: 'hp' },
  { name: 'Lenovo', slug: 'lenovo' },
  { name: 'Cisco', slug: 'cisco' },
  { name: 'Microsoft', slug: 'microsoft' },
  { name: 'AWS', slug: 'aws' },
  { name: 'Fortinet', slug: 'fortinet' },
  { name: 'Sophos', slug: 'sophos' },
  { name: 'Veeam', slug: 'veeam' },
  { name: 'Hikvision', slug: 'hikvision' },
]

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />

      {/* Expertise */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Our Expertise"
          title="Comprehensive capabilities across the technology stack"
          description="From infrastructure and networking to cloud, security and collaboration, we cover the full spectrum of enterprise technology needs."
        />
        <div className="mt-12">
          <CapabilityGrid />
        </div>
      </section>

      {/* Services */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Our Services"
              title="End-to-end services, delivered with accountability"
            />
            <Button render={<Link href="/services" />} variant="outline">
              View all services
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>

      <WhyUs />

      {/* Partners preview */}
      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <SectionHeading
            centered
            eyebrow="Technology Ecosystem"
            title="Backed by leading global technology partners"
            description="We partner with the world's leading manufacturers and software providers to deliver reliable, scalable and future-ready solutions."
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {featuredBrands.map((brand) => (
              <BrandLogo key={brand.name} name={brand.name} slug={brand.slug} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button render={<Link href="/partners" />}>
              See all {partnerGroups.reduce((n, g) => n + g.brands.length, 0)}+ partners
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Industries preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Trusted across sectors with distinct technology needs"
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="rounded-lg border border-border bg-card p-5"
            >
              <h3 className="font-heading text-sm font-semibold text-card-foreground">
                {industry.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {industry.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
