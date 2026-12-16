import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase.init";
import { api } from "../api/api";

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // { email, role, error } of the signed in user
  const [profile, setProfile] = useState(null);
  const [attempt, setAttempt] = useState(0);

  // CREATE USER
  const createUser = async (name, email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    return result;
  };

  //   SIGNIN USER
  const signInUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // SIGN IN WITH GOOGLE
  const signInWithGoogle = () => {
    return signInWithPopup(auth, googleProvider);
  };
  // SIGNOUT USER
  const signOutUser = () => {
    return signOut(auth);
  };

  // farmer or bidder, chosen only once
  const saveRole = async (role) => {
    const saved = await api("/users", {
      method: "POST",
      body: { role, name: user.displayName },
    });
    setProfile(saved);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) setProfile(null);
      setLoading(false);
    });
    return () => {
      unSubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let ignore = false;
    api("/users/me")
      .then((data) => !ignore && setProfile(data))
      .catch(
        (e) => !ignore && setProfile({ email: user.email, error: e.message }),
      );
    return () => {
      ignore = true;
    };
  }, [user, attempt]);

  const ownProfile = user && profile?.email === user.email ? profile : null;

  const authInfo = {
    createUser,
    signInUser,
    signOutUser,
    signInWithGoogle,
    saveRole,
    retryProfile: () => setAttempt((n) => n + 1),
    user,
    role: ownProfile?.role || null,
    profileError: ownProfile?.error || "",
    needsRole: Boolean(ownProfile && !ownProfile.role && !ownProfile.error),
    loading: loading || Boolean(user && !ownProfile),
  };
  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
