
import { db } from "./firebase.js";
import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

// DEFAULT PROFILE
const defaultProfile = {
    name: "YOUR NAME",
    description: "Welcome to my digital space.",
    profilePhotoUrl: "",
    accounts: [
        {
            name: "Facebook",
            category: "social",
            url: "https://www.facebook.com/share/19yjaLxqs5/"
        },
        {
            name: "Instagram",
            category: "social",
            url: "https://www.instagram.com/jm_enerva?jplx=a3Y1OXZlZTEzNmc="
        },
        {
            name: "TikTok",
            category: "social",
            url: "https://www.tiktok.com/@jimgym8?_r=1&_t=ZS-9CDd5WdW3SG"
        }
    ],
    contact: {
        email: "",
        phone: ""
    },
    gallery: []
};

// SAFE LINK CHECK
function validUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:";
    } catch {
        return false;
    }
}

// DISPLAY PROFILE
function displayProfile(data) {
    const name = document.getElementById("profile-name");
    const description = document.getElementById("profile-description");
    const avatar = document.getElementById("profile-avatar");

    name.textContent = data.name || "YOUR NAME";
    description.textContent = data.description || "";

    if (data.profilePhotoUrl && validUrl(data.profilePhotoUrl)) {
        const image = document.createElement("img");
        image.src = data.profilePhotoUrl;
        image.alt = "Profile photo";
        image.style.width = "100%";
        image.style.height = "100%";
        image.style.objectFit = "cover";
        image.style.borderRadius = "50%";

        avatar.replaceChildren(image);
    } else {
        avatar.textContent = "ME";
    }
}

// DISPLAY ACCOUNTS
function displayAccounts(accounts) {
    ["social", "gaming", "other"].forEach(category => {
        const container = document.getElementById(category + "-links");
        container.replaceChildren();
    });

    (Array.isArray(accounts) ? accounts : []).forEach(account => {
        if (!account.name || !validUrl(account.url)) return;

        const container = document.getElementById(
            account.category + "-links"
        );

        if (!container) return;

        const link = document.createElement("a");
        link.className = "link";
        link.href = account.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = account.name + " ↗";

        container.appendChild(link);
    });
}

// DISPLAY CONTACT
function displayContact(contact) {
    const container = document.getElementById("contact-links");
    container.replaceChildren();

    if (contact.email) {
        const email = document.createElement("a");
        email.className = "link";
        email.href = "mailto:" + contact.email;
        email.textContent = "Email Me ↗";
        container.appendChild(email);
    }

    if (contact.phone) {
        const phone = document.createElement("a");
        phone.className = "link";
        phone.href = "tel:" + contact.phone;
        phone.textContent = "Call Me ↗";
        container.appendChild(phone);
    }
}

// DISPLAY GALLERY
function displayGallery(gallery) {
    const section = document.getElementById("gallery-section");
    const container = document.getElementById("profile-gallery");

    container.replaceChildren();

    const photos = Array.isArray(gallery) ? gallery.slice(0, 10) : [];

    photos.forEach(photo => {
        if (!validUrl(photo)) return;

        const image = document.createElement("img");
        image.src = photo;
        image.alt = "Gallery photo";
        image.loading = "lazy";

        container.appendChild(image);
    });

    section.hidden = container.children.length === 0;
}

// LOAD FIRESTORE PROFILE
async function loadProfile() {
    try {
        const profileRef = doc(db, "publicProfile", "main");
        const snapshot = await getDoc(profileRef);

        const data = snapshot.exists()
            ? { ...defaultProfile, ...snapshot.data() }
            : defaultProfile;

        displayProfile(data);
        displayAccounts(data.accounts);
        displayContact(data.contact || {});
        displayGallery(data.gallery || []);

        console.log("PersonalDigitalID profile loaded.");
    } catch (error) {
        console.error("Firebase loading error:", error);
        displayProfile(defaultProfile);
        displayAccounts(defaultProfile.accounts);
        displayContact(defaultProfile.contact);
        displayGallery([]);
    }
}

loadProfile();
