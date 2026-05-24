// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAZM7nxUzAZbKThCAWjqUWh5iHgIRNdJBQ",
  authDomain: "admin-panel-56ca8.firebaseapp.com",
  databaseURL: "https://admin-panel-56ca8-default-rtdb.firebaseio.com",
  projectId: "admin-panel-56ca8",
  storageBucket: "admin-panel-56ca8.firebasestorage.app",
  messagingSenderId: "466437653441",
  appId: "1:466437653441:web:f15e04f2a32a3bbe29e540",
  measurementId: "G-JC85H5BJX3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };