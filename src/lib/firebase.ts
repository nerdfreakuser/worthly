import { initializeApp, type FirebaseApp } from "firebase/app"
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics"
import {
  getFirestore,
  collection,
  addDoc,
  doc,
  getDoc,
  setDoc,
  increment,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.apiKey !== "undefined",
)

let app: FirebaseApp | null = null
let db: Firestore | null = null
let analytics: Analytics | null = null

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured) return null
  if (!app) app = initializeApp(firebaseConfig)
  return app
}

export function getDb(): Firestore | null {
  const a = getFirebaseApp()
  if (!a) return null
  if (!db) db = getFirestore(a)
  return db
}

export async function initAnalytics(): Promise<Analytics | null> {
  const a = getFirebaseApp()
  if (!a || analytics) return analytics
  try {
    if (await isSupported()) {
      analytics = getAnalytics(a)
    }
  } catch {
    // Analytics unavailable (SSR, blocked, etc.)
  }
  return analytics
}

export async function submitContactMessage(data: {
  name: string
  email: string
  message: string
}): Promise<{ ok: boolean; error?: string }> {
  const firestore = getDb()
  if (!firestore) {
    // Offline / demo mode — store locally so the form still "works"
    const key = "worthly_contact_queue"
    const queue = JSON.parse(localStorage.getItem(key) || "[]") as unknown[]
    queue.push({ ...data, createdAt: new Date().toISOString() })
    localStorage.setItem(key, JSON.stringify(queue))
    return { ok: true }
  }
  try {
    await addDoc(collection(firestore, "messages"), {
      ...data,
      createdAt: serverTimestamp(),
    })
    return { ok: true }
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Failed to send message",
    }
  }
}

export async function trackToolUse(toolId: string): Promise<number | null> {
  // Always bump local counter
  const localKey = `worthly_stat_${toolId}`
  const local = Number(localStorage.getItem(localKey) || "0") + 1
  localStorage.setItem(localKey, String(local))

  const firestore = getDb()
  if (!firestore) return local

  try {
    const ref = doc(firestore, "stats", toolId)
    await setDoc(
      ref,
      { count: increment(1), updatedAt: serverTimestamp() },
      { merge: true },
    )
    const snap = await getDoc(ref)
    return (snap.data()?.count as number) ?? local
  } catch {
    return local
  }
}

export async function getToolCount(toolId: string): Promise<number> {
  const local = Number(localStorage.getItem(`worthly_stat_${toolId}`) || "0")
  const firestore = getDb()
  if (!firestore) return local
  try {
    const snap = await getDoc(doc(firestore, "stats", toolId))
    return (snap.data()?.count as number) ?? local
  } catch {
    return local
  }
}
