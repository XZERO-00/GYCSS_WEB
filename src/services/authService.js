import { auth } from '../config/firebase';
export function getCurrentUser(){ return auth.currentUser; }
export function signOut(){ return auth.signOut(); }
