// js/auth.js
import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } 
  from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

// Form login
const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // ⚠️ Por ahora: Lautaro es admin si su email contiene "lautaro"
      if (email.includes("lautaro")) {
        window.location.href = "admin.html";
      } else {
        window.location.href = "profile.html";
      }
    } catch (err) {
      errorMessage.textContent = "Error: " + err.message;
    }
  });
}

// Logout helper (podrás usarlo en dashboard/admin)
export function logout() {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
}
