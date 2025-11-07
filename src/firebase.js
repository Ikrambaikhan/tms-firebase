import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Конфигурация Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBtIANNL_OEtwnlKFN82rYZ6aM1DxAXNxs",
  authDomain: "tms-freight.firebaseapp.com",
  projectId: "tms-freight",
  storageBucket: "tms-freight.firebasestorage.app",
  messagingSenderId: "426418183465",
  appId: "1:426418183465:web:dfb0ace9076bb4d1832b38",
  measurementId: "G-7Y2N2XM8ZQ",
};

// Инициализация Firebase
const app = initializeApp(firebaseConfig);

// Экспорт Firestore
export const db = getFirestore(app);