import type { Metadata } from 'next'
import { Headset, Wrench, ShieldAlert } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { ServicesGrid } from '@/components/services-grid'
import { CapabilityGrid } from '@/components/capability-grid'
import { CtaBand } from '@/components/cta-band'
import { slaMatrix } from '@/lib/site-data'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Technology procurement, IT consulting, implementation, cloud, managed services and cybersecurity delivered end-to-end by VeriForm Technologies.',
}

const supportLevels = [
  {
    icon: Headset,
    level: 'Level 1 — Service Desk',
    items: ['Ticket Registration', 'Initial Troubleshooting', 'Remote Assistance'],
  },
  {
    icon: Wrench,
    level: 'Level 2 — Technical Support',
    items: ['Advanced Diagnostics', 'Onsite Support', 'Issue Resolution'],
  },
  {
    icon: ShieldAlert,
    level: 'Level 3 — Management & OEM Escalation',
    items: ['Critical Business Issues', 'OEM Coordination', 'Root Cause Analysis'],
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="End-to-end technology services and support"
        description="From procurement and consulting to implementation, cloud and managed support, we deliver reliable and cost-effective solutions aligned to your business objectives."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <ServicesGrid />
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <SectionHeading
            eyebrow="Company Capabilities"
            title="Deep capabilities across infrastructure, cloud and security"
          />
          <div className="mt-12">
            <CapabilityGrid />
          </div>
        </div>
      </section>

      {/* Support structure */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Service Level Agreement"
          title="A tiered support structure built for accountability"
          description="Our multi-level support model ensures the right expertise is applied at every stage, from first response to OEM escalation."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {supportLevels.map((support) => {
            const Icon = support.icon
            return (
              <div key={support.level} className="rounded-xl border border-border bg-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-card-foreground">
                  {support.level}
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {support.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* SLA matrix */}
        <div className="mt-12 overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-secondary">
                  <th className="px-5 py-3.5 font-heading font-semibold text-foreground">Priority</th>
                  <th className="px-5 py-3.5 font-heading font-semibold text-foreground">Response Time</th>
                  <th className="px-5 py-3.5 font-heading font-semibold text-foreground">Resolution Target</th>
                </tr>
              </thead>
              <tbody>
                {slaMatrix.map((row) => (
                  <tr key={row.priority} className="border-t border-border">
                    <td className="px-5 py-3.5 font-medium text-foreground">{row.priority}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{row.response}</td>
                    <td className="px-5 py-3.5 text-muted-foreground">{row.resolution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
