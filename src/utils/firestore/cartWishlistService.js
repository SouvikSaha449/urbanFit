import {
  getUserDocRef,
  setSubDoc,
  cleanLegacyRootDocument,
} from './core'

/**
 * Syncs wishlist items to /wishlist/current subcollection
 */
export const syncWishlistToFirestore = (userOrUid, items) => {
  const userRef = getUserDocRef(userOrUid)
  return userRef && items
    ? Promise.all([
        setSubDoc(userRef, 'wishlist', 'current', { items }),
        cleanLegacyRootDocument(userRef, { wishlist: true }),
      ])
    : Promise.resolve()
}

/**
 * Syncs cart state to /cart/current subcollection
 */
export const syncCartToFirestore = (userOrUid, cart) => {
  const userRef = getUserDocRef(userOrUid)
  return userRef && cart
    ? Promise.all([
        setSubDoc(userRef, 'cart', 'current', cart),
        cleanLegacyRootDocument(userRef, { cart: true }),
      ])
    : Promise.resolve()
}
