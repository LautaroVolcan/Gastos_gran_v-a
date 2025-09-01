import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Config de Firebase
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

// Referencias DOM
const logoutBtn = document.getElementById("logoutBtn");
const expenseForm = document.getElementById("expenseForm");
const expenseTable = document.getElementById("expenseTable");

const users = ["Lautaro", "Bruno", "Agustin", "Iñaqui", "Martina"];
const numUsers = users.length;

// Cerrar sesión
logoutBtn.addEventListener("click", () => {
  signOut(auth).then(() => window.location.href = "index.html");
});

// Verificar que sea admin
onAuthStateChanged(auth, user => {
  if (!user || user.email !== "lautaroferrandi@gmail.com") { // reemplazar con tu email de admin
    alert("No tenés permisos de administrador");
    window.location.href = "index.html";
    return;
  }
  loadExpenses();
});

// Guardar nuevo mes de gastos
expenseForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const luz = parseFloat(document.getElementById("luz").value);
  const internet = parseFloat(document.getElementById("internet").value);
  const agua = parseFloat(document.getElementById("agua").value);
  const gas = parseFloat(document.getElementById("gas").value);
  const aquaservice = parseFloat(document.getElementById("aquaservice").value);

  const total = luz + internet + agua + gas + aquaservice;
  const perPerson = (total / numUsers).toFixed(2);

  try {
    await addDoc(collection(db, "expenses"), {
      luz, internet, agua, gas, aquaservice,
      total, perPerson,
      createdAt: new Date()
    });
    alert("Gastos guardados correctamente!");
    expenseForm.reset();
    loadExpenses();
  } catch (error) {
    console.error("Error al guardar gastos:", error);
  }
});

// Cargar historial de gastos
async function loadExpenses() {
  expenseTable.innerHTML = "";
  const q = query(collection(db, "expenses"), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);

  snapshot.forEach(doc => {
    const data = doc.data();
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
    expenseTable.innerHTML += row;
  });
}
