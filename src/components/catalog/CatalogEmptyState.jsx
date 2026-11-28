import EmptyState from '@/components/ui/EmptyState'

export default function CatalogEmptyState({ hasFilters, onClear }) {
  return (
    <div className="rounded-[28px] border border-dashed border-[#d9cdc4] bg-[#fffaf7] p-8 sm:p-12">
      <EmptyState
        icon="fa-sliders"
        title="No products match your filters"
        description="Try adjusting your price range, selected sizes, or colors to view more products."
        action={hasFilters ? { label: 'Clear All Filters', onClick: onClear } : null}
        size="md"
      />
    </div>
  )
}
