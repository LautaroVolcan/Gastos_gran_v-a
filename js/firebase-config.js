// js/firebase-config.js
// Importamos desde Firebase CDN (sin necesidad de Node.js)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// ⚠️ Pegar tus credenciales de Firebase aquí:
const firebaseConfig = {
  apiKey: "AIzaSyDi33a7aCEAL-lDEZTIdJZg3XYVU9CKx5Q",
  authDomain: "website-gastos-granvia.firebaseapp.com",
  projectId: "website-gastos-granvia",
  storageBucket: "website-gastos-granvia.appspot.com",
  messagingSenderId: "574948931158",
  appId: "1:574948931158:web:2db3efa710d530c829edf7"
};

// Inicializamos
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
