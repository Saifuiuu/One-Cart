// Import the functions you need from the SDKs you need
import {getAuth,GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
console.log(import.meta.env.VITE_FIREBASE_APIKEY)
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:  import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "loginwithonecart-a3222.firebaseapp.com",
  projectId: "loginwithonecart-a3222",
  storageBucket: "loginwithonecart-a3222.firebasestorage.app",
  messagingSenderId: "93788874322",
  appId: "1:93788874322:web:692d2138e744d6e46c618b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
const provider=new GoogleAuthProvider()
export {auth,provider}