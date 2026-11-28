'use client'

import { useState, useEffect, useCallback, useDeferredValue, useRef, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useSearch } from '@/contexts/SearchContext'
import { fetchProducts } from '@/data/products'
import { useKeyboardShortcut } from '@/hooks/useKeyboardShortcut'
import { searchProducts } from '@/utils/searchEngine'
import SearchSuggestions from './SearchSuggestions'
import SearchResultsList from './SearchResultsList'

const RECENT_KEY = 'urbanfit-recent-searches'
const MAX_RECENT = 5

function readRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveRecentSearch(term) {
  try {
    const prev = readRecentSearches()
    const updated = [term, ...prev.filter((t) => t !== term)].slice(0, MAX_RECENT)
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated))
  } catch {}
}

export default function SearchComponent({ autoFocus = false, onClose }) {
  const { query, setQuery } = useSearch()
  const deferredQuery = useDeferredValue(query)
  const router = useRouter()
  const inputRef = useRef(null)
  const [isFocused, setIsFocused] = useState(false)
  const [allProducts, setAllProducts] = useState([])
  const [recentSearches, setRecentSearches] = useState(readRecentSearches)

  useKeyboardShortcut('/', () => {
    inputRef.current?.focus()
  })

  useEffect(() => {
    fetchProducts().then(setAllProducts)
  }, [])

  const suggestions = useMemo(() => {
    return searchProducts(allProducts, deferredQuery).slice(0, 6)
  }, [allProducts, deferredQuery])

  const submitSearch = useCallback((event, term) => {
    event?.preventDefault?.()
    const finalQuery = (term ?? query).trim()
    if (finalQuery) {
      saveRecentSearch(finalQuery)
      setRecentSearches(readRecentSearches())
    }
    if (term) setQuery(term)
    router.push(finalQuery ? `/products?search=${encodeURIComponent(finalQuery)}` : '/products')
    setIsFocused(false)
  }, [query, router, setQuery])

  function clearRecent() {
    localStorage.removeItem(RECENT_KEY)
    setRecentSearches([])
  }

  function handleSelectProduct(product) {
    saveRecentSearch(query.trim())
    setRecentSearches(readRecentSearches())
    router.push(`/product/${product.id}`)
    setIsFocused(false)
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isFocused) {
        setIsFocused(false)
        inputRef.current?.blur()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFocused])

  return (
    <>

      {isFocused && (
        <div
          className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity duration-200 animate-in fade-in"
          onMouseDown={() => setIsFocused(false)}
          aria-hidden="true"
        />
      )}

      <form onSubmit={submitSearch} className="relative w-full z-50">
        <div className="flex h-[42px] w-full items-center rounded-full border border-[#d9cdc4] bg-[#f5f0ea] px-4 transition-all duration-200 focus-within:border-[#b0875a] focus-within:bg-white shadow-2xs focus-within:shadow-md">
          <i className="mr-3 flex h-5 w-5 shrink-0 items-center justify-center text-sm leading-none text-[#8a807a] fa-solid fa-magnifying-glass" />
          <input
            ref={inputRef}
            type="search"
            autoFocus={autoFocus}
            aria-label="Search products, brands and more"
            className="urban-search-input flex-1 bg-transparent font-sans text-xs font-medium text-[#1c1713] outline-none placeholder:text-[#8a807a] placeholder:opacity-100 min-w-0"
            placeholder="Search products..."
            value={query}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submitSearch(event)
            }}
          />
          {!query && (
            <kbd className="hidden xl:inline-flex items-center rounded border border-[#d9cdc4] bg-white px-1.5 py-0.5 text-[9px] font-mono font-bold text-[#8a807a] shadow-2xs shrink-0">
              /
            </kbd>
          )}
          {query && (
            <button
              type="button"
              aria-label="Clear search"
              onMouseDown={(e) => {
                e.preventDefault()
                setQuery('')
              }}
              onClick={() => setQuery('')}
              className="ml-2 flex h-6 w-6 items-center justify-center rounded text-[#8a807a] hover:text-[#1c1713] cursor-pointer"
            >
              <i className="fa-solid fa-xmark text-xs" />
            </button>
          )}
        </div>

        {isFocused && (
          <div
            className="absolute left-0 right-0 md:left-auto md:right-0 top-[calc(100%+8px)] z-50 w-full md:w-[420px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[20px] border border-[#efe4dc] bg-white p-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
            onMouseDown={(event) => event.preventDefault()}
          >
            {query.trim().length === 0 ? (
              <SearchSuggestions
                recentSearches={recentSearches}
                onClearRecent={clearRecent}
                onSubmitSearch={submitSearch}
                onNavigateCollection={(path) => {
                  router.push(path)
                  setIsFocused(false)
                }}
              />
            ) : (
              <SearchResultsList
                query={query}
                suggestions={suggestions}
                onSelectProduct={handleSelectProduct}
                onSubmitSearch={submitSearch}
              />
            )}
          </div>
        )}
      </form>
    </>
  )
}
