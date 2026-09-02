import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'
import {
  getUserDocRef,
  sanitizeForFirestore,
  cleanLegacyRootDocument,
  formatDate,
} from './core'

/**
 * Adds an order & calculates/credits loyalty coins
 */
export async function addOrderToFirestore(userOrUid, order, earnedCoins = 0) {
  const userRef = getUserDocRef(userOrUid)
  if (!userRef || !order?.id) return
  try {
    const writes = [
      setDoc(doc(userRef, 'orders', String(order.id)), sanitizeForFirestore(order), { merge: true }),
      cleanLegacyRootDocument(userRef, { orders: true }),
    ]

    if (earnedCoins > 0) {
      const coinsDocRef = doc(userRef, 'coins', 'balance')
      const snap = await getDoc(coinsDocRef)
      const data = snap.exists() ? snap.data() : {}
      const newEntry = {
        id: Date.now(),
        type: 'earned',
        amount: earnedCoins,
        reason: `Purchase reward for order ${order.id}`,
        date: formatDate(),
      }
      writes.push(
        setDoc(
          coinsDocRef,
          sanitizeForFirestore({
            balance: (data.balance || 0) + earnedCoins,
            history: [newEntry, ...(data.history || [])],
            updatedAt: serverTimestamp(),
          }),
          { merge: true }
        )
      )
    }

    await Promise.all(writes)
  } catch (err) {
    console.warn('Firestore addOrder error:', err)
  }
}
