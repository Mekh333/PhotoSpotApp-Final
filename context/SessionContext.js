import React, { createContext, useContext, useEffect, useState } from 'react';
import { onIdTokenChanged } from 'firebase/auth';
import { auth } from '../firebaseConfig';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [session, setSession] = useState({ user: null, ready: !auth });
  const [registering, setRegistering] = useState(false);

  useEffect(() => {
    if (!auth) return;
    return onIdTokenChanged(auth, (user) => {
      setSession({ user, ready: true });
    });
  }, []);

  return (
    <SessionContext.Provider value={{ ...session, registering, setRegistering }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}

export function authMessage(error) {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'Check your email and password.';
    case 'auth/email-already-in-use':
      return 'An account already uses this email.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Choose a stronger password.';
    case 'auth/operation-not-allowed':
      return 'Email/password sign-in is disabled. Enable it in Firebase Authentication.';
    case 'auth/invalid-api-key':
    case 'auth/configuration-not-found':
      return 'Check the Firebase project configuration and restart PhotoSpot.';
    case 'permission-denied':
      return 'PhotoSpot could not save your Firestore profile. Check that the project rules are published, then try again.';
    case 'unavailable':
    case 'deadline-exceeded':
    case 'auth/network-request-failed':
      return 'Check your internet connection and try again.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please try again later.';
    default:
      return 'The account service could not complete this request. Please try again.';
  }
}
