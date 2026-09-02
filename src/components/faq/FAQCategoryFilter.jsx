export default function FAQCategoryFilter({ categories, selectedCategory, onSelectCategory }) {
  return (
    <div className="mb-8 flex flex-wrap justify-center gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onSelectCategory(cat)}
          className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
            selectedCategory === cat
              ? 'bg-[#1c1713] text-white shadow-sm'
              : 'border border-[#efe4dc] bg-[#fffaf7] text-[#4d4541] hover:border-[#b0875a]'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
