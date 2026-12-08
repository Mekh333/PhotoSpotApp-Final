import { updateProfile } from 'firebase/auth';
import { doc, runTransaction } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export async function saveUserProfile(user, displayName) {
  const profile = doc(db, 'users', user.uid);

  // Transactions fail offline, allowing signup to show an error and offer a retry.
  await runTransaction(db, async (transaction) => {
    transaction.set(profile, { displayName, email: user.email });
  });
  await updateProfile(user, { displayName });
}
