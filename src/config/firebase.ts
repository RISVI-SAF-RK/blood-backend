import * as admin from 'firebase-admin';

const app = admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID!,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL!,
    privateKey: process.env.FIREBASE_PRIVATE_KEY!.replace(/\\n/g, '\n'),
  }),
  databaseURL: "https://blood-donation-system-ee76e-default-rtdb.asia-southeast1.firebasedatabase.app/",
});

export const auth = admin.auth();
export const db = admin.database();
export const messaging = admin.messaging();

console.log('🔥 Firebase connected successfully!');
