import { initializeApp } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore, doc, getDoc, setDoc, runTransaction } from
"https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB4xslv2Ntm8kyjWqS4aKQmgwUST4T3fwo",
    authDomain: "trialledger.firebaseapp.com",
    projectId: "trialledger",
    storageBucket: "trialledger.firebasestorage.app",
    messagingSenderId: "159795863897",
    appId: "1:159795863897:web:a51fde3082a6323c2bac48"
  };

  // Initialize Firebase.
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };

export async function requireUser() {
    await auth.authStateReady();
    if (!auth.currentUser) {
        window.location.href = "../pages/login.htm";
        return null;
    }
    return auth.currentUser;
}

export async function saveTrip(trip) {
    const user = await requireUser();
    if (!user) return false;
    const ref = doc(db, "users", user.uid, "trips", "current");
    await setDoc(ref, { ...trip, id: trip.id || crypto.randomUUID(), expenses: trip.expenses || [] });
    return true;
}

export async function loadTrip() {
    await auth.authStateReady();
    if (!auth.currentUser) return null;
    const ref = doc(db, "users", auth.currentUser.uid, "trips", "current");
    const snapshot = await getDoc(ref);
    return snapshot.exists() ? snapshot.data() : null;
}

export async function saveExpense(trip, expense) {
    const user = await requireUser();
    if (!user) return false;
    const ref = doc(db, "users", user.uid, "trips", "current");

    // Use a transaction so expenses from different devices cannot overwrite each other.
    await runTransaction(db, async function (transaction) {
        const snapshot = await transaction.get(ref);
        if (!snapshot.exists() || snapshot.data().id !== trip.id) {
            throw new Error("The active trip has changed. Open Add Expense again.");
        }
        const expenses = snapshot.data().expenses || [];
        if (!expenses.some(item => item.id === expense.id)) {
            transaction.update(ref, { expenses: [...expenses, expense] });
        }
    });
    return true;
}
