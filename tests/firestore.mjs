import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase/app';
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import {
  collection, connectFirestoreEmulator, deleteDoc, doc, getDocFromServer,
  getDocsFromServer, getFirestore, runTransaction, serverTimestamp, setDoc, terminate,
} from 'firebase/firestore';

const projectId = 'demo-photospot';
const token = Date.now();
const clients = [];

function client(name) {
  const app = initializeApp({ projectId, apiKey: 'demo-key' }, name);
  const auth = getAuth(app);
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  const result = { app, auth, db };
  clients.push(result);
  return result;
}

try {
  const alice = client('alice');
  const bob = client('bob');
  const guest = client('guest');
  const { user } = await createUserWithEmailAndPassword(alice.auth, 'alice' + token + '@example.test', 'Pass-photo-502');
  await createUserWithEmailAndPassword(bob.auth, 'bob' + token + '@example.test', 'Pass-photo-502');

  const bookmark = (db, id = '3') => doc(db, 'users', user.uid, 'saved', id);
  const review = (db) => doc(db, 'places', '3', 'reviews', user.uid);
  const payload = (rating) => ({ rating, comment: 'Try the south end.', updatedAt: serverTimestamp() });
  const denied = { code: 'permission-denied' };

  const profile = (db) => doc(db, 'users', user.uid);
  const account = { displayName: 'Alice Example', email: user.email };
  await runTransaction(alice.db, async (transaction) => {
    transaction.set(profile(alice.db), account);
  });
  await updateProfile(user, { displayName: account.displayName });
  await signOut(alice.auth);
  assert.equal(alice.auth.currentUser, null);
  const login = await signInWithEmailAndPassword(alice.auth, account.email, 'Pass-photo-502');
  assert.equal(login.user.uid, user.uid);
  assert.equal(login.user.displayName, account.displayName);
  assert.deepEqual((await getDocFromServer(profile(alice.db))).data(), account);
  await assert.rejects(getDocFromServer(profile(bob.db)), denied);
  await assert.rejects(getDocFromServer(profile(guest.db)), denied);
  await assert.rejects(setDoc(profile(bob.db), account), denied);
  await assert.rejects(setDoc(profile(alice.db), { ...account, email: 'other@example.test' }), denied);

  await setDoc(bookmark(alice.db), { savedAt: serverTimestamp() });
  assert.equal((await getDocsFromServer(collection(alice.db, 'users', user.uid, 'saved'))).size, 1);
  await assert.rejects(getDocFromServer(bookmark(bob.db)), denied);
  await assert.rejects(setDoc(bookmark(bob.db), { savedAt: serverTimestamp() }), denied);
  await assert.rejects(getDocFromServer(bookmark(guest.db)), denied);
  await assert.rejects(setDoc(bookmark(alice.db, 'invalid'), { savedAt: serverTimestamp() }), denied);
  await deleteDoc(bookmark(alice.db));
  assert.equal((await getDocFromServer(bookmark(alice.db))).exists(), false);

  await setDoc(review(alice.db), payload(4));
  assert.equal((await getDocsFromServer(collection(bob.db, 'places', '3', 'reviews'))).docs[0].data().rating, 4);
  await assert.rejects(getDocFromServer(review(guest.db)), denied);
  await assert.rejects(setDoc(review(alice.db), payload(6)), denied);
  await assert.rejects(setDoc(review(bob.db), payload(3)), denied);
  await assert.rejects(deleteDoc(review(bob.db)), denied);
  await setDoc(review(alice.db), payload(5));
  assert.equal((await getDocFromServer(review(alice.db))).data().rating, 5);
  await deleteDoc(review(alice.db));
  assert.equal((await getDocFromServer(review(alice.db))).exists(), false);
  for (const spotId of Array.from({ length: 19 }, (_, index) => String(index + 1))) {
    const ownBookmark = bookmark(alice.db, spotId);
    const ownReview = (db) => doc(db, 'places', spotId, 'reviews', user.uid);
    await setDoc(ownBookmark, { savedAt: serverTimestamp() });
    await assert.rejects(getDocFromServer(bookmark(bob.db, spotId)), denied);
    await assert.rejects(setDoc(bookmark(bob.db, spotId), { savedAt: serverTimestamp() }), denied);
    await assert.rejects(deleteDoc(bookmark(bob.db, spotId)), denied);
    await runTransaction(alice.db, async (transaction) => {
      transaction.set(ownReview(alice.db), payload(5));
    });
    assert.equal((await getDocFromServer(ownReview(bob.db))).data().rating, 5);
    await assert.rejects(setDoc(ownReview(bob.db), payload(4)), denied);
    await assert.rejects(deleteDoc(ownReview(bob.db)), denied);
    await runTransaction(alice.db, async (transaction) => {
      transaction.delete(ownReview(alice.db));
    });
    assert.equal((await getDocFromServer(ownReview(alice.db))).exists(), false);
    await deleteDoc(ownBookmark);
  }
  console.log('Passed Firebase signup, login, signout, profile isolation, bookmark isolation and review ownership for existing and new locations.');
} finally {
  await Promise.all(clients.map(async ({ app, db }) => {
    await terminate(db);
    await deleteApp(app);
  }));
}
