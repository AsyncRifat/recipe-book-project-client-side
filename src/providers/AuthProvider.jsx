import React, { useState } from 'react';
import { AuthContext } from './AuthContext';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/firebase.inti';

const provider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // create user
  const createUser = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // google signUp
  const googleSignUp = () => {
    return signInWithPopup(auth, provider);
  };

  // updated user's profile
  const updateUser = ({ displayName, photoURL }) => {
    return updateProfile(auth.currentUser, { displayName, photoURL });
  };

  const userInfo = {
    createUser,
    googleSignUp,
    updateUser,
    user,
    setUser,
  };

  return <AuthContext value={userInfo}>{children}</AuthContext>;
};

export default AuthProvider;
