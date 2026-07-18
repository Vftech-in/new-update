import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { company } from '@/lib/site-data'

export function CtaBand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            Ready to build a secure, future-ready IT environment?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            Talk to our team about procurement, infrastructure, cloud, security
            and managed support tailored to your organization.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            size="lg"
            variant="secondary"
            className="bg-background text-foreground hover:bg-background/90"
          >
            Request a Consultation
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            render={<a href={`tel:${company.phone.replace(/\s/g, '')}`} />}
            size="lg"
            variant="outline"
            className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <Phone className="h-4 w-4" />
            {company.phone}
          </Button>
        </div>
      </div>
    </section>
  )
}
