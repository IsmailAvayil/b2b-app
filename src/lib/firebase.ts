import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "dummy-api-key",
  authDomain: "dummy-b2b-healthcare.firebaseapp.com",
  projectId: "dummy-b2b-healthcare",
  storageBucket: "dummy-b2b-healthcare.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:dummy"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
