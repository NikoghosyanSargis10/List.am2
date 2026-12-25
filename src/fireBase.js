import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtBDdDJrW7s2SigoJuafOb4MMlj4YxQyU",
  authDomain: "https://firebaseapp.com",
  projectId: "listam-6c496",
  storageBucket: "listam-6c496.firebasestorage.app",
  messagingSenderId: "829584548488",
  appId: "1:829584548488:web:72a5a72cff6cee1008353d",
  measurementId: "G-MCK3HTT93P"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
