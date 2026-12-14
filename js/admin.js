
import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const loginForm = document.getElementById("login-form");
const profileForm = document.getElementById("profile-form");
const dashboard = document.getElementById("dashboard");

const loginMessage = document.getElementById("login-message");
const saveMessage = document.getElementById("save-message");

const logoutButton = document.getElementById("logout-button");

// ADMIN LOGIN
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    loginMessage.textContent = "Logging in...";

    try {
        await signInWithEmailAndPassword(auth, email, password);
        loginMessage.textContent = "Login successful!";
    } catch (error) {
        loginMessage.textContent = "Login failed. Check your email and password.";
        console.error(error);
    }
});

// CHECK LOGIN STATUS
onAuthStateChanged(auth, async (user) => {
    loginForm.hidden = !!user;
    dashboard.hidden = !user;

    if (user) {
        await loadAdminProfile();
    }
});

// LOAD PROFILE DATA
async function loadAdminProfile() {
    try {
        const profileRef = doc(db, "publicProfile", "main");
        const snapshot = await getDoc(profileRef);

        if (!snapshot.exists()) return;

        const data = snapshot.data();

        document.getElementById("name").value = data.name || "";
        document.getElementById("description").value =
            data.description || "";

        document.getElementById("email").value =
            data.contact?.email || "";

        document.getElementById("phone").value =
            data.contact?.phone || "";

        const accounts = Array.isArray(data.accounts)
            ? data.accounts
            : [];

        document.getElementById("accounts").value =
            accounts.map(account =>
                `${account.category}|${account.name}|${account.url}`
            ).join("\n");

    } catch (error) {
        saveMessage.textContent = "Could not load profile.";
        console.error(error);
    }
}

// SAVE PROFILE
profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const description =
        document.getElementById("description").value.trim();

    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    const accountLines =
        document.getElementById("accounts").value.trim();

    const accounts = [];

    if (accountLines) {
        for (const line of accountLines.split("\n")) {
            const parts = line.split("|").map(value => value.trim());

            if (parts.length !== 3) {
                saveMessage.textContent =
                    "Invalid account format. Check each line.";
                return;
            }

            const [category, accountName, url] = parts;

            if (!["social", "gaming", "other"].includes(category)) {
                saveMessage.textContent =
                    "Category must be social, gaming, or other.";
                return;
            }

            let valid = false;

            try {
                valid = new URL(url).protocol === "https:";
            } catch {
                valid = false;
            }

            if (!accountName || !valid) {
                saveMessage.textContent =
                    "Check the account name and HTTPS link.";
                return;
            }

            accounts.push({
                category,
                name: accountName,
                url
            });
        }
    }

    saveMessage.textContent = "Saving...";

    try {
        const profileRef = doc(db, "publicProfile", "main");

        await setDoc(profileRef, {
            name,
            description,
            contact: {
                email,
                phone
            },
            accounts
        }, { merge: true });

        saveMessage.textContent = "Profile saved successfully!";

    } catch (error) {
        saveMessage.textContent =
            "Save failed. Please check your connection and permissions.";

        console.error(error);
    }
});

// LOG OUT
logoutButton.addEventListener("click", async () => {
    await signOut(auth);
    loginMessage.textContent = "You have logged out.";
});
