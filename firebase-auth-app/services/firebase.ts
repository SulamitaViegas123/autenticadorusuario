


import { FirebaseApp, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDpk7we1dA217zXH8gBXYvBjwCm5IFRHME",
  authDomain: "cp-firebase-auth.firebaseapp.com",
  projectId: "cp-firebase-auth",
  storageBucket: "cp-firebase-auth.firebasestorage.app",
  messagingSenderId: "636360395432",
  appId: "1:636360395432:web:8ecaed38357221c5eb109d"
};

const app = initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);