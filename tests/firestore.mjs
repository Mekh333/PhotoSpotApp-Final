import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase/app';
import { connectAuthEmulator, createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import {
  collection, connectFirestoreEmulator, deleteDoc, doc, getDocFromServer,
  getDocsFromServer, getFirestore, serverTimestamp, setDoc, terminate,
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
  console.log('Passed Auth emulator signup, bookmark isolation, review validation and review ownership.');
} finally {
  await Promise.all(clients.map(async ({ app, db }) => {
    await terminate(db);
    await deleteApp(app);
  }));
}
