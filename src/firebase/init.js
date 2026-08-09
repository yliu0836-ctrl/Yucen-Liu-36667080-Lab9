import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCL9vpDecc1HRvKKOE1fXRuWF7hf8QRoP0",
  authDomain: "lab7-yucen-liu.firebaseapp.com",
  projectId: "lab7-yucen-liu",
  storageBucket: "lab7-yucen-liu.firebasestorage.app",
  messagingSenderId: "1096191513624",
  appId: "1:1096191513624:web:bae707ae9bedc98b3a1f6d"
};

initializeApp(firebaseConfig);
const db = getFirestore()
export default db