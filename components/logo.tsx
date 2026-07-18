import Link from 'next/link'
import { company } from '@/lib/site-data'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 ${className}`}
      aria-label={`${company.name} home`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary font-heading text-sm font-extrabold tracking-tight text-primary-foreground">
        VF
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-base font-bold tracking-tight text-foreground">
          VeriForm
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Technologies
        </span>
      </span>
    </Link>
  )
}
