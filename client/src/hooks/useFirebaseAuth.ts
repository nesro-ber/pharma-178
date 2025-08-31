import { useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth, getUserPharmacy } from '../lib/firebase';
import { Pharmacy } from '../lib/types';

interface AuthState {
  user: User | null;
  pharmacy: Pharmacy | null;
  isAuthenticated: boolean;
  loading: boolean;
  userType: 'user' | 'pharmacy' | 'grossiste' | 'labo';
}

export const useFirebaseAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    pharmacy: null,
    isAuthenticated: false,
    loading: true,
    userType: 'user'
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // User is signed in, get their pharmacy data
        const pharmacy = await getUserPharmacy(user.uid);
        const userType = (pharmacy as any)?.accountType === 'pharmacy' ? 'pharmacy' : 
                        (pharmacy as any)?.accountType === 'grossiste' ? 'grossiste' :
                        (pharmacy as any)?.accountType === 'labo' ? 'labo' : 'user';
        setAuthState({
          user,
          pharmacy: pharmacy as Pharmacy | null,
          isAuthenticated: true,
          loading: false,
          userType
        });
      } else {
        // User is signed out
        setAuthState({
          user: null,
          pharmacy: null,
          isAuthenticated: false,
          loading: false,
          userType: 'user'
        });
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return authState;
};