import type { Metadata } from 'next'
import Image from 'next/image'
import { Eye, Target, Gem } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBand } from '@/components/cta-band'
import { company } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'VeriForm Technologies is a technology solutions and services company specializing in end-to-end IT infrastructure, procurement, cloud, cybersecurity and managed support services.',
}

const pillars = [
  {
    icon: Eye,
    title: 'Vision',
    text: 'To become a trusted global technology partner that drives business innovation through reliable, secure and future-ready IT solutions.',
  },
  {
    icon: Target,
    title: 'Mission',
    text: 'To empower organizations by delivering high-quality technology solutions, exceptional customer service and innovative digital transformation strategies that create measurable business value.',
  },
  {
    icon: Gem,
    title: 'Core Values',
    text: 'Quality, integrity and customer satisfaction guide every engagement—from procurement and deployment to ongoing support and optimization.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About VeriForm"
        title="Your trusted partner for IT infrastructure & business technology"
        description={company.description}
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
            <Image
              src="/images/about-team.png"
              alt="VeriForm Technologies team collaborating in a modern office"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-5">
            <SectionHeading
              eyebrow="Who We Are"
              title="Technical expertise, strategic partnerships, best practices"
            />
            <p className="text-base leading-relaxed text-muted-foreground">
              VeriForm Technologies is a technology solutions and services
              company specializing in end-to-end IT infrastructure, enterprise
              technology procurement, networking, cloud services, cybersecurity,
              software licensing, surveillance solutions and managed support
              services.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              With a strong ecosystem of global technology partners and certified
              professionals, we provide consulting, procurement, deployment,
              maintenance and support services tailored to the unique
              requirements of businesses, educational institutions, healthcare
              providers, government organizations and enterprises.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              We combine technical expertise, strategic partnerships and industry
              best practices to deliver reliable and cost-effective solutions that
              align with our clients&apos; business objectives.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <SectionHeading
            centered
            eyebrow="What Drives Us"
            title="Vision, Mission & Core Values"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-border bg-card p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-card-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
