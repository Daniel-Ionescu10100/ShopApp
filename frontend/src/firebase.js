import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

// 👇 PUNE DATELE REALE AICI (doar pentru test)
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCb3cgf7UCgpoYyE12MMrItQNNxPhkBYO8",
  authDomain: "shop-chat-a804e.firebaseapp.com",
  projectId: "shop-chat-a804e",
  storageBucket: "shop-chat-a804e.firebasestorage.app",
  messagingSenderId: "835645572843",
  appId: "1:835645572843:web:dcf301279dd5c002c1e0ae",
  measurementId: "G-B5PVCXB1Y4"
};
const app = initializeApp(firebaseConfig);

// Păstrăm setarea pentru conexiune stabilă
export const db = initializeFirestore(app, {
    experimentalForceLongPolling: true,
});

console.log("Firebase conectat la proiectul:", firebaseConfig.projectId);