// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth} from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD87CM7cnrxbu1xoBZpGK3yAkVCZUtXxWs",
  authDomain: "movieminds-dece6.firebaseapp.com",
  projectId: "movieminds-dece6",
  storageBucket: "movieminds-dece6.firebasestorage.app",
  messagingSenderId: "157292291247",
  appId: "1:157292291247:web:22a406d744846a9930a05a",
  measurementId: "G-K4G781Z4ZQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
