import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZpcz8gUO6I9Rc1Dbo6lRZl47GiJld0Oc",
  authDomain: "writeclubtest.firebaseapp.com",
  projectId: "writeclubtest",
  storageBucket: "writeclubtest.firebasestorage.app",
  messagingSenderId: "178683113012",
  appId: "1:178683113012:web:840131995f4b7bebfd6461"
};

const app = initializeApp(firebaseConfig);

// export services
export const auth = getAuth(app);
export const db = getFirestore(app);