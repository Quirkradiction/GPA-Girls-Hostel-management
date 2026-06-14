import { auth, db } from './firebase-config.js';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let currentUser = null;

// Login
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = 'index.html';
    } catch (error) {
        alert('Login failed: ' + error.message);
    }
});

// Create Account
window.createAccount = async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, 'users', userCredential.user.uid), {
            email: email,
            role: 'admin',
            joined: new Date().toISOString()
        });
        window.location.href = 'index.html';
    } catch (error) {
        alert('Account creation failed: ' + error.message);
    }
};

// Logout
window.logout = async () => {
    await signOut(auth);
    window.location.href = 'index.html';
};

// Protect Routes
onAuthStateChanged(auth, (user) => {
    currentUser = user;
    if (!user && window.location.pathname.includes('index.html')) {
        window.location.href = 'login.html';
    }
    if (user && window.location.pathname.includes('login.html')) {
        window.location.href = 'index.html';
    }
    if (user) {
        document.getElementById('userEmail').textContent = user.email;
    }
});