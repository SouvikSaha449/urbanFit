import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import {
  getUserDocRef,
  sanitizeForFirestore,
  setSubDoc,
  syncSubList,
  cleanLegacyRootDocument,
  getSubcollectionData,
  formatDate,
} from './core'

/**
 * Hydrates complete customer account from Root + All Subcollections
 */
export async function getUserFromFirestore(userOrUid) {
  const userRef = getUserDocRef(userOrUid)
  if (!userRef) return null
  try {
    const snap = await getDoc(userRef)
    if (!snap.exists()) return null

    const rootData = snap.data()
    cleanLegacyRootDocument(userRef, rootData).catch(() => {})

    const [profileSnap, coinsSnap, cartSnap, wishlistSnap, addresses, orders, paymentMethods, tickets] =
      await Promise.all([
        getDoc(doc(userRef, 'profile', 'details')),
        getDoc(doc(userRef, 'coins', 'balance')),
        getDoc(doc(userRef, 'cart', 'current')),
        getDoc(doc(userRef, 'wishlist', 'current')),
        getSubcollectionData(userOrUid, 'addresses'),
        getSubcollectionData(userOrUid, 'orders'),
        getSubcollectionData(userOrUid, 'paymentMethods'),
        getSubcollectionData(userOrUid, 'tickets'),
      ])

    const profile = profileSnap.exists() ? profileSnap.data() : (rootData.profile || {})
    const coins = coinsSnap.exists() ? coinsSnap.data() : (rootData.coins || { balance: 0, history: [] })
    const cart = cartSnap.exists() ? cartSnap.data() : { items: [], coupon: null }
    let wishlist = wishlistSnap.exists() ? wishlistSnap.data()?.items || [] : []

    if (wishlist.length === 0 && Array.isArray(rootData.wishlist) && rootData.wishlist.length > 0) {
      wishlist = rootData.wishlist
      setSubDoc(userRef, 'wishlist', 'current', { items: wishlist }).catch(() => {})
    }

    const allOrders = new Map()
    if (Array.isArray(rootData.orders)) rootData.orders.forEach((o) => o?.id && allOrders.set(String(o.id), o))
    if (Array.isArray(orders)) orders.forEach((o) => o?.id && allOrders.set(String(o.id), o))

    return {
      uid: rootData.uid,
      docId: rootData.docId || userRef.id,
      displayName: rootData.displayName || profile.name || '',
      email: rootData.email || profile.email || '',
      phone: rootData.phone || profile.phone || '',
      profile: { ...profile, docId: rootData.docId || userRef.id },
      coins,
      cart,
      wishlist,
      addresses,
      orders: Array.from(allOrders.values()),
      paymentMethods,
      tickets,
    }
  } catch (err) {
    console.warn('Firestore getUser error:', err)
    return null
  }
}

/**
 * Initializes or updates user documents on Auth
 */
export async function syncUserDocumentOnAuth(authUser, extraProfile = {}) {
  const userRef = getUserDocRef(authUser, extraProfile.name)
  if (!userRef) return null
  try {
    const snap = await getDoc(userRef)
    const today = formatDate()
    const displayName = extraProfile.name?.trim() || authUser.displayName || authUser.email?.split('@')[0] || 'UrbanFit Member'
    const email = authUser.email || extraProfile.email || ''
    const phone = extraProfile.phone?.trim() || authUser.phoneNumber || ''
    const docId = userRef.id

    if (!snap.exists()) {
      const initialProfile = {
        name: displayName,
        email,
        phone,
        gender: '',
        birthday: '',
        joinedDate: today,
        avatarUrl: '',
        tier: 'Silver Member',
        tierPoints: 250,
        nextTierPoints: 1000,
        memberSince: today,
        sizePreferences: { top: '', bottom: '', shoe: '', fit: '' },
        notifications: { emailReceipts: true, smsAlerts: true, whatsappUpdates: false, promotions: true },
      }
      const initialCoins = {
        balance: 250,
        welcomeBonusClaimed: true,
        history: [{ id: Date.now(), type: 'earned', amount: 250, reason: 'UrbanFit Welcome Bonus (Registration)', date: today }],
      }

      await Promise.all([
        setDoc(userRef, sanitizeForFirestore({ uid: authUser.uid, docId, displayName, email, phone, createdAt: serverTimestamp(), updatedAt: serverTimestamp() }), { merge: true }),
        setSubDoc(userRef, 'profile', 'details', initialProfile),
        setSubDoc(userRef, 'coins', 'balance', initialCoins),
        setSubDoc(userRef, 'cart', 'current', { items: [], coupon: null }),
        setSubDoc(userRef, 'wishlist', 'current', { items: [] }),
      ])

      return { uid: authUser.uid, docId, displayName, email, phone, profile: initialProfile, coins: initialCoins, cart: { items: [], coupon: null }, wishlist: [], addresses: [], orders: [], paymentMethods: [], tickets: [] }
    }

    const rootData = snap.data()
    await Promise.all([
      updateDoc(userRef, sanitizeForFirestore({ displayName, email: email || rootData.email || '', phone: phone || rootData.phone || '', updatedAt: serverTimestamp() })),
      cleanLegacyRootDocument(userRef, rootData),
    ])

    const profSnap = await getDoc(doc(userRef, 'profile', 'details'))
    if (!profSnap.exists()) {
      await setSubDoc(userRef, 'profile', 'details', { name: displayName, email, phone, tier: 'Silver Member', tierPoints: 250, nextTierPoints: 1000, memberSince: today })
    }

    return getUserFromFirestore(authUser)
  } catch (err) {
    console.warn('Firestore syncUserDocumentOnAuth error:', err)
    return null
  }
}

/**
 * Subscribes to real-time updates for customer profile
 */
export function subscribeToUserDocument(userOrUid, onUpdate) {
  const userRef = getUserDocRef(userOrUid)
  if (!userRef) return () => {}
  try {
    return onSnapshot(userRef, async (s) => {
      if (s.exists()) {
        const full = await getUserFromFirestore(userOrUid)
        if (full) onUpdate(full)
      }
    }, (err) => console.warn('Firestore subscription warning:', err))
  } catch {
    return () => {}
  }
}

/**
 * Saves complete account state in parallel
 */
export async function saveAccountStateToFirestore(userOrUid, data) {
  const userRef = getUserDocRef(userOrUid, data?.profile?.name)
  if (!userRef || !data) return
  try {
    const name = data.profile?.name || data.displayName || ''
    const email = data.profile?.email || data.email || ''
    const phone = data.profile?.phone || data.phone || ''

    await Promise.all([
      setDoc(userRef, sanitizeForFirestore({ uid: userOrUid?.uid || userOrUid, docId: userRef.id, displayName: name, email, phone, updatedAt: serverTimestamp() }), { merge: true }),
      setSubDoc(userRef, 'profile', 'details', { ...data.profile, name, email, phone }),
      setSubDoc(userRef, 'coins', 'balance', data.coins),
      syncSubList(userRef, 'orders', data.orders),
      syncSubList(userRef, 'addresses', data.addresses),
      syncSubList(userRef, 'paymentMethods', data.paymentMethods),
      syncSubList(userRef, 'tickets', data.tickets),
      cleanLegacyRootDocument(userRef, data),
    ])
  } catch (err) {
    console.warn('Firestore saveAccountState error:', err)
  }
}
