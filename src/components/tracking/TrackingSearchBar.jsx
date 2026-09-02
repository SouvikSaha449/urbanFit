export default function TrackingSearchBar({ searchId, setSearchId, onSearch }) {
  return (
    <form onSubmit={onSearch} className="mt-6 flex max-w-md mx-auto gap-2">
      <input
        type="text"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value.toUpperCase())}
        placeholder="e.g. UF82910412"
        className="flex-1 rounded-full border border-[#d9cdc4] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1c1713] outline-none placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-[#8a807a] focus:border-[#b0875a] shadow-sm"
      />
      <button
        type="submit"
        className="rounded-full bg-[#1c1713] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white hover:bg-[#b0875a] transition shadow-sm"
      >
        Track
      </button>
    </form>
  )
}
