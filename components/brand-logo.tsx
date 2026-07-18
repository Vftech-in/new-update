'use client'

import { useState } from 'react'

export function BrandLogo({ name, slug }: { name: string; slug: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <div
      className="flex h-24 items-center justify-center rounded-lg border border-border bg-card px-4 py-5 transition-colors hover:border-primary/40"
      title={name}
    >
      {failed ? (
        <span className="text-center font-heading text-sm font-semibold text-foreground">
          {name}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://thesvg.org/icons/${slug}/default.svg`}
          alt={`${name} logo`}
          className="max-h-10 w-auto max-w-[120px] object-contain"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
