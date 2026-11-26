'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from 'react'
import { auth } from '@/firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { syncWishlistToFirestore, getUserFromFirestore } from '@/utils/firestoreService'

const WishlistStateContext = createContext(null)
const WishlistDispatchContext = createContext(null)
const wishlistStorageKey = 'urbanfit-wishlist'

function readStoredWishlist() {
  try {
    const storedWishlist = window.localStorage.getItem(wishlistStorageKey)
    return storedWishlist ? JSON.parse(storedWishlist) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const hasHydratedRef = useRef(false)

  useEffect(() => {
    queueMicrotask(() => {
      const stored = readStoredWishlist()
      hasHydratedRef.current = true
      if (stored.length > 0) {
        setItems(stored)
      }
    })
  }, [])

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user)
      if (user?.uid) {
        try {
          const localItems = readStoredWishlist()
          const cloudUser = await getUserFromFirestore(user)

          if (cloudUser?.wishlist && Array.isArray(cloudUser.wishlist) && cloudUser.wishlist.length > 0) {

            const merged = [...cloudUser.wishlist]
            localItems.forEach((lItem) => {
              if (!merged.some((m) => String(m.id) === String(lItem.id))) {
                merged.push(lItem)
              }
            })
            setItems(merged)
            syncWishlistToFirestore(user, merged)
          } else if (localItems.length > 0) {

            syncWishlistToFirestore(user, localItems)
          }
        } catch (err) {
          console.warn('Wishlist Firestore sync error:', err)
        }
      }
    })
    return () => unsubscribe()
  }, [])

  useEffect(() => {
    if (!hasHydratedRef.current) return
    try {
      window.localStorage.setItem(wishlistStorageKey, JSON.stringify(items))
      if (currentUser?.uid) {
        const timeoutId = setTimeout(() => {
          syncWishlistToFirestore(currentUser, items)
        }, 400)
        return () => clearTimeout(timeoutId)
      }
    } catch {}
  }, [items, currentUser])

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === wishlistStorageKey && event.newValue) {
        try {
          const remoteWishlist = JSON.parse(event.newValue)
          setItems(remoteWishlist)
        } catch {}
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const toggleWishlist = useCallback((product) => {
    setItems((current) =>
      current.some((item) => String(item.id) === String(product.id))
        ? current.filter((item) => String(item.id) !== String(product.id))
        : [...current, product]
    )
  }, [])

  const removeFromWishlist = useCallback((id) => {
    setItems((current) =>
      current.filter((item) => String(item.id) !== String(id))
    )
  }, [])

  const dispatchValue = useMemo(
    () => ({ toggleWishlist, removeFromWishlist }),
    [toggleWishlist, removeFromWishlist]
  )

  const stateValue = useMemo(() => {
    const idsSet = new Set(items.map((item) => String(item.id)))
    return {
      items,
      count: items.length,
      isWishlisted: (id) => idsSet.has(String(id)),
    }
  }, [items])

  return (
    <WishlistDispatchContext.Provider value={dispatchValue}>
      <WishlistStateContext.Provider value={stateValue}>
        {children}
      </WishlistStateContext.Provider>
    </WishlistDispatchContext.Provider>
  )
}

export function useWishlistState() {
  const context = useContext(WishlistStateContext)
  if (!context) throw new Error('useWishlistState must be used within WishlistProvider')
  return context
}

export function useWishlistActions() {
  const context = useContext(WishlistDispatchContext)
  if (!context) throw new Error('useWishlistActions must be used within WishlistProvider')
  return context
}

export function useWishlist() {
  const state = useWishlistState()
  const actions = useWishlistActions()
  return { ...state, ...actions }
}
