import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteField,
  serverTimestamp,
} from 'firebase/firestore'
import { auth, db } from '../../firebase'

export const LEGACY_ROOT_KEYS = [
  'orders',
  'coins',
  'cart',
  'addresses',
  'paymentMethods',
  'tickets',
  'profile',
  'wishlist',
  'welcomeBonusClaimed',
]

export const formatDate = (date = new Date()) =>
  date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

/**
 * Derives consistent Firestore document IDs: `${uid}_${sanitized_name}`
 */
export function getUserDocId(userOrUid, optionalName = '') {
  if (!userOrUid) return null
  if (typeof userOrUid === 'object') {
    const docId = userOrUid.docId
    if (docId) return docId
    const uid = userOrUid.uid || userOrUid.id
    if (!uid || String(uid).includes('_')) return uid ? String(uid) : null
    const raw = optionalName || userOrUid.displayName || userOrUid.name || userOrUid.email?.split('@')[0] || ''
    const clean = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase()
    return clean ? `${uid}_${clean}` : String(uid)
  }
  const uidStr = String(userOrUid).trim()
  if (uidStr.includes('_')) return uidStr
  const current = auth?.currentUser?.uid === uidStr ? auth.currentUser : null
  const raw = optionalName || current?.displayName || current?.email?.split('@')[0] || ''
  const clean = raw.trim().replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase()
  return clean ? `${uidStr}_${clean}` : uidStr
}

export function getUserDocRef(userOrUid, optionalName = '') {
  const docId = getUserDocId(userOrUid, optionalName)
  return db && docId ? doc(db, 'users', docId) : null
}

/**
 * Sanitizes object values for Firestore compatibility
 */
export function sanitizeForFirestore(obj) {
  if (obj === undefined) return null
  if (obj === null || typeof obj !== 'object') return obj
  if (Array.isArray(obj)) return obj.map(sanitizeForFirestore)
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k, v !== undefined ? sanitizeForFirestore(v) : null])
  )
}

/**
 * Generic helper for singleton subcollection documents
 */
export const setSubDoc = (userRef, col, id, data) =>
  userRef && data
    ? setDoc(doc(userRef, col, id), sanitizeForFirestore({ ...data, updatedAt: serverTimestamp() }), { merge: true })
    : Promise.resolve()

/**
 * Generic helper for list subcollection documents
 */
export const syncSubList = (userRef, col, list) =>
  userRef && Array.isArray(list)
    ? Promise.all(
        list
          .filter((i) => i?.id)
          .map((i) => setDoc(doc(collection(userRef, col), String(i.id)), sanitizeForFirestore(i), { merge: true }))
      )
    : Promise.resolve()

/**
 * Purges legacy duplicate fields from the root user document
 */
export async function cleanLegacyRootDocument(userRef, rootData = {}) {
  if (!userRef) return
  const toDelete = {}
  let hasLegacy = false
  for (const k of LEGACY_ROOT_KEYS) {
    if (rootData[k] !== undefined) {
      toDelete[k] = deleteField()
      hasLegacy = true
    }
  }
  if (hasLegacy) {
    try {
      await updateDoc(userRef, toDelete)
    } catch {}
  }
}

/**
 * Reads all documents from a subcollection
 */
export async function getSubcollectionData(userOrUid, subcollectionName) {
  const userRef = getUserDocRef(userOrUid)
  if (!userRef) return []
  try {
    const snap = await getDocs(collection(userRef, subcollectionName))
    return snap.docs.map((d) => ({ ...d.data(), id: d.id }))
  } catch {
    return []
  }
}
