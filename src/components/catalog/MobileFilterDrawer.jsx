import FilterSidebar from './FilterSidebar'

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  allProducts,
  filters,
  setFilters,
  categoryFilter,
}) {
  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-[1001] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 z-[1002] max-h-[85vh] overflow-y-auto rounded-t-[28px] bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1c1713]">Filters</p>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#efe4dc] text-[#8a807a] hover:text-[#1c1713] cursor-pointer"
          >
            <i className="fa-solid fa-xmark text-sm" />
          </button>
        </div>
        <FilterSidebar
          allProducts={allProducts}
          filters={filters}
          setFilters={setFilters}
          categoryFilter={categoryFilter}
          onClose={onClose}
        />
      </div>
    </>
  )
}
