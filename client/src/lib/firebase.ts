import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, User } from "firebase/auth";
import { getFirestore, collection, addDoc, getDocs, query, where, updateDoc, deleteDoc, doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCDrFhDp8rj2ojjRtKzgzQ3rrTWeoo40jM",
  authDomain: "pharma-digital-7098c.firebaseapp.com",
  projectId: "pharma-digital-7098c",
  storageBucket: "pharma-digital-7098c.firebasestorage.app",
  messagingSenderId: "954155574969",
  appId: "1:954155574969:web:e25b8a95f0acc67eb19d68",
  measurementId: "G-L9RMWT4TEN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Authentication functions
export const signUpWithEmail = async (email: string, password: string, pharmacyName: string, userType: 'pharmacy' | 'grossiste' = 'pharmacy') => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Create pharmacy document
    await addDoc(collection(db, "pharmacies"), {
      id: user.uid,
      name: pharmacyName,
      email: email,
      userId: user.uid,
      accountType: userType,
      createdAt: new Date().toISOString()
    });
    
    return { user, success: true };
  } catch (error: any) {
    console.error("Error signing up:", error);
    return { user: null, success: false, error: error.message };
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, success: true };
  } catch (error: any) {
    console.error("Error signing in:", error);
    return { user: null, success: false, error: error.message };
  }
};

export const logOut = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    console.error("Error signing out:", error);
    return { success: false, error: error.message };
  }
};

// Get current user's pharmacy data
export const getUserPharmacy = async (userId: string) => {
  try {
    // First check pharmacies collection
    let q = query(collection(db, "pharmacies"), where("userId", "==", userId));
    let querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const pharmacyDoc = querySnapshot.docs[0];
      return { id: pharmacyDoc.id, ...pharmacyDoc.data() };
    }
    
    // If not found, check grossistes collection
    q = query(collection(db, "grossistes"), where("userId", "==", userId));
    querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const grossisteDoc = querySnapshot.docs[0];
      return { id: grossisteDoc.id, ...grossisteDoc.data() };
    }
    
    // If not found, check labos collection
    q = query(collection(db, "labos"), where("userId", "==", userId));
    querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const laboDoc = querySnapshot.docs[0];
      return { id: laboDoc.id, ...laboDoc.data() };
    }
    
    return null;
  } catch (error) {
    console.error("Error getting user data:", error);
    return null;
  }
};