/**
 * firestoreService.js — Backward-compatible Barrel Export
 *
 * All Firestore logic has been split into modular services under ./firestore/
 * - ./firestore/core.js (Helpers, references, sanitization)
 * - ./firestore/userService.js (Auth sync, account state, listeners)
 * - ./firestore/orderService.js (Orders & loyalty coins)
 * - ./firestore/cartWishlistService.js (Cart & wishlist)
 */

export * from './firestore/index'
