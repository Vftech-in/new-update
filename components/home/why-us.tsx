import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'
import { whyTrustUs } from '@/lib/site-data'
import { SectionHeading } from '@/components/section-heading'

export function WhyUs() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
          <Image
            src="/images/network-ops.png"
            alt="Network operations center with monitoring dashboards"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <SectionHeading
            eyebrow="Why Clients Trust Us"
            title="A single, accountable partner for your technology"
            description="We do more than provide products—we deliver complete technology solutions backed by expert guidance, proactive support and long-term commitment."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {whyTrustUs.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
