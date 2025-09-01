// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Tu config (la misma que ya usaste)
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
const expenseForm = document.getElementById("expenseForm");
const expensesTableBody = document.getElementById("expensesTableBody");
const logoutBtn = document.getElementById("logoutBtn");

// 1. Verificar que el usuario esté logueado
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "index.html"; // si no hay user, redirigir al login
  }
});

// 2. Cerrar sesión
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
});

// 3. Guardar gasto
expenseForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const luz = parseFloat(document.getElementById("luz").value);
  const agua = parseFloat(document.getElementById("agua").value);
  const gas = parseFloat(document.getElementById("gas").value);
  const aquaservice = parseFloat(document.getElementById("aquaservice").value);
  const total = luz + agua + gas + aquaservice;
  const perPerson = total / 5;

  try {
    await addDoc(collection(db, "expenses"), {
      luz,
      agua,
      gas,
      aquaservice,
      total,
      perPerson,
      createdAt: serverTimestamp()
    });
    alert("Gasto agregado con éxito ✅");
    expenseForm.reset();
    loadExpenses();
  } catch (error) {
    console.error("Error guardando gasto:", error);
  }
});

// 4. Leer gastos y mostrarlos
async function loadExpenses() {
  expensesTableBody.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "expenses"));
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    const row = `
      <tr>
        <td>${data.createdAt?.toDate().toLocaleDateString("es-ES") || "-"}</td>
        <td>${data.luz}€</td>
        <td>${data.agua}€</td>
        <td>${data.gas}€</td>
        <td>${data.aquaservice}€</td>
        <td>${data.total}€</td>
        <td>${data.perPerson}€</td>
      </tr>
    `;
    expensesTableBody.innerHTML += row;
  });
}

// cargar al inicio
loadExpenses();
