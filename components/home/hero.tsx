import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const highlights = [
  'Authorized-channel procurement',
  'Certified professionals',
  '24×7 managed support',
]

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            IT Infrastructure · Procurement · Digital Transformation
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-balance text-foreground sm:text-5xl">
            Solutions That Empower. Technology That Delivers.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            VeriForm Technologies helps organizations build secure, scalable and
            future-ready technology environments across infrastructure, cloud,
            cybersecurity and managed services.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button render={<Link href="/contact" />} nativeButton={false} size="lg">
              Request a Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button render={<Link href="/services" />} nativeButton={false} size="lg" variant="outline">
              Explore Services
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-sm">
            <Image
              src="/images/hero-datacenter.png"
              alt="Modern enterprise data center with server racks"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
