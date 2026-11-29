import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "fresherai-6d1ee.firebaseapp.com",
  projectId: "fresherai-6d1ee",
  storageBucket: "fresherai-6d1ee.firebasestorage.app",
  messagingSenderId: "216505152275",
  appId: "1:216505152275:web:51cee3439b3cb1f546e0e6"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth, provider};