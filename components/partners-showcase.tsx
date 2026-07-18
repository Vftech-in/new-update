import { partnerGroups } from '@/lib/site-data'
import { BrandLogo } from '@/components/brand-logo'

export function PartnersShowcase() {
  return (
    <div className="space-y-12">
      {partnerGroups.map((group) => (
        <div key={group.category}>
          <div className="flex items-center gap-4">
            <h3 className="font-heading text-lg font-semibold text-foreground">
              {group.category}
            </h3>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {group.brands.map((brand) => (
              <BrandLogo key={`${group.category}-${brand.name}`} name={brand.name} slug={brand.slug} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
