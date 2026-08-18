import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { auth, adminEmail, isFirebaseConfigured } from "../services/firebase";
import demoService from "../services/demoService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      const session = demoService.getSession();
      if (session) {
        try {
          setUser(JSON.parse(session));
        } catch {
          setUser(null);
        }
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser && adminEmail && firebaseUser.email !== adminEmail) {
        firebaseSignOut(auth).catch(() => {});
        setUser(null);
      } else {
        setUser(firebaseUser);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = useCallback(async (email, password) => {
    if (!isFirebaseConfigured) {
      return demoService.signIn(email, password).then((u) => {
        setUser(u);
        return u;
      });
    }
    const credential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = credential.user;
    if (adminEmail && firebaseUser.email !== adminEmail) {
      await firebaseSignOut(auth);
      throw new Error("This account is not authorized to access the admin area.");
    }
    setUser(firebaseUser);
    return firebaseUser;
  }, []);

  const signOut = useCallback(async () => {
    if (!isFirebaseConfigured) {
      await demoService.signOut();
      setUser(null);
      return;
    }
    await firebaseSignOut(auth);
    setUser(null);
  }, []);

  const isDemo = !isFirebaseConfigured;

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, isDemo }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}