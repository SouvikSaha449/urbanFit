import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
} from 'react'
import { auth } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'
import { syncWishlistToFirestore, getUserFromFirestore } from '../utils/firestoreService'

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
  const [items, setItems] = useState(readStoredWishlist)
  const [currentUser, setCurrentUser] = useState(null)

  // Listen to Auth State and hydrate wishlist from Firestore / migrate local items
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user)
      if (user?.uid) {
        try {
          const localItems = readStoredWishlist()
          const cloudUser = await getUserFromFirestore(user)
          
          if (cloudUser?.wishlist && Array.isArray(cloudUser.wishlist) && cloudUser.wishlist.length > 0) {
            // Merge local and cloud items without duplicates
            const merged = [...cloudUser.wishlist]
            localItems.forEach((lItem) => {
              if (!merged.some((m) => String(m.id) === String(lItem.id))) {
                merged.push(lItem)
              }
            })
            setItems(merged)
            syncWishlistToFirestore(user, merged)
          } else if (localItems.length > 0) {
            // Push pre-existing local wishlist items to Cloud Firestore immediately
            syncWishlistToFirestore(user, localItems)
          }
        } catch (err) {
          console.warn('Wishlist Firestore sync error:', err)
        }
      }
    })
    return () => unsubscribe()
  }, [])

  // 1. Sync to localStorage & Cloud Firestore (debounced)
  useEffect(() => {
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

  // 2. Multi-Tab Live Sync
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

  // 3. Stable Action Dispatches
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

  // 4. Computed State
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
