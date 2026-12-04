import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import * as A from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import * as F from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const C = window.PIXIE_CONFIG;
export const app = initializeApp(C.firebase);
export const auth = A.getAuth(app);
export const db = F.initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
export { A, F, C };

const OWNERS = (C.adminEmails || []).map(e => e.toLowerCase());
export const isOwnerEmail = e => OWNERS.includes((e || '').toLowerCase());

/* Admin = verified email that is an owner (config) or has a doc in /admins/{email}. Firestore rules enforce the same. */
export async function resolveAdmin(user) {
  if (!user || !user.email || !user.emailVerified) return false;
  const e = user.email.toLowerCase();
  if (isOwnerEmail(e)) return true;
  try { return (await F.getDoc(F.doc(db, 'admins', e))).exists(); } catch (_) { return false; }
}
export function onUser(cb) {
  return A.onAuthStateChanged(auth, async u => cb(u, await resolveAdmin(u)));
}
export const loginGoogle = () => A.signInWithPopup(auth, new A.GoogleAuthProvider());
export async function emailAuth(mode, email, pw) {
  if (mode === 'signup') {
    const c = await A.createUserWithEmailAndPassword(auth, email, pw);
    await A.sendEmailVerification(c.user);
    return c;
  }
  return A.signInWithEmailAndPassword(auth, email, pw);
}
export const resetPassword = email => A.sendPasswordResetEmail(auth, email);
export const resendVerification = () => A.sendEmailVerification(auth.currentUser);
let verifier;
export function phoneSend(number, containerId) {
  if (!verifier) verifier = new A.RecaptchaVerifier(auth, containerId, { size: 'invisible' });
  return A.signInWithPhoneNumber(auth, number, verifier);
}
export const logout = () => A.signOut(auth);
