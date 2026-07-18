import type { Metadata } from 'next'
import {
  Building2,
  GraduationCap,
  HeartPulse,
  Factory,
  Store,
  Landmark,
  Truck,
  Home,
  type LucideIcon,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { CtaBand } from '@/components/cta-band'
import { industries } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Industries We Serve',
  description:
    'VeriForm Technologies serves corporate, education, healthcare, manufacturing, retail, banking, government, logistics and residential & commercial sectors.',
}

const icons: Record<string, LucideIcon> = {
  'Corporate & Enterprise': Building2,
  Education: GraduationCap,
  Healthcare: HeartPulse,
  Manufacturing: Factory,
  'Retail & Hospitality': Store,
  'Banking & Financial Services': Landmark,
  'Government & Public Sector': Landmark,
  'Logistics & Transportation': Truck,
  'Residential & Commercial': Home,
}

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries We Serve"
        title="Technology solutions tailored to your sector"
        description="Every industry has distinct requirements. We adapt our solutions to the operational, compliance and security needs of the organizations we serve."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = icons[industry.title] ?? Building2
            return (
              <div
                key={industry.title}
                className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-card-foreground">
                  {industry.title}
                </h3>
                <ul className="mt-3 space-y-1.5">
                  {industry.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
