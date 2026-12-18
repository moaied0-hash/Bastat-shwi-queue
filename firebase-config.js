// الصق هنا إعدادات مشروعك من Firebase (Project settings > Your apps > Web app)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDO0NVrZMtDkKLJHzqrw5ZFVpbKmfrxUcU",
  authDomain: "bastat-shwi-qeue.firebaseapp.com",
  projectId: "bastat-shwi-qeue",
  appId: "1:302871056439:web:39b9fe3293565ec5116fb2"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
