import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, getDocs, orderBy, query } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Tu config
const firebaseConfig = {
  apiKey: "AIzaSyDi33a7aCEAL-lDEZTIdJZg3XYVU9CKx5Q",
  authDomain: "website-gastos-granvia.firebaseapp.com",
  projectId: "website-gastos-granvia",
  storageBucket: "website-gastos-granvia.appspot.com",
  messagingSenderId: "574948931158",
  appId: "1:574948931158:web:2db3efa710d530c829edf7"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Referencias
const logoutBtn = document.getElementById("logoutBtn");
const myExpensesTable = document.getElementById("myExpensesTable");

// Cerrar sesión
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
});

// Mostrar gastos del usuario
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html"; // redirigir si no hay usuario
    return;
  }

  // Traer todos los gastos
  const expensesRef = collection(db, "expenses");
  const q = query(expensesRef);
  const snapshot = await getDocs(q);

  myExpensesTable.innerHTML = "";
  snapshot.forEach(doc => {
    const data = doc.data();
    const perPerson = data.perPerson; // ya calculado en Firestore
    const total = data.total;
    const date = data.createdAt?.toDate().toLocaleDateString("es-ES") || "-";

    const row = `
      <tr>
        <td>${date}</td>
        <td>${data.luz}€</td>
        <td>${data.internet}€</td>
        <td>${data.agua}€</td>
        <td>${data.gas}€</td>
        <td>${data.aquaservice}€</td>
        <td>${data.total}€</td>
        <td>${data.perPerson}€</td>
      </tr>
    `;
    myExpensesTable.innerHTML += row;
  });
});
