import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBK8-s1Rm2j6A_L8xsNZP4-8BEJqycHD3U",
  authDomain: "notes-app-2f789.firebaseapp.com",
  projectId: "notes-app-2f789",
  storageBucket: "notes-app-2f789.firebasestorage.app",
  messagingSenderId: "855086230540",
  appId: "1:855086230540:web:bdc712f61f5099756e9229"

};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);