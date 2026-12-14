
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";

import {
  getAuth
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDUHD-DBobomkcitGDtfR5RMQcCaQlmDJg",
  authDomain: "personaldigitalid-5bc6c.firebaseapp.com",
  projectId: "personaldigitalid-5bc6c",
  storageBucket: "personaldigitalid-5bc6c.firebasestorage.app",
  messagingSenderId: "303728458893",
  appId: "1:303728458893:web:c2a1e8b3cbd33df3fc76c4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
