import React, { useState } from 'react';
import {
    getAuth,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User
} from 'firebase/auth';
import app from '../firebase/config';

const auth = getAuth(app);

export const loginUser = (email: string, pass: string) =>
    signInWithEmailAndPassword(auth, email, pass);

export const registerUser = (email: string, pass: string) =>
    createUserWithEmailAndPassword(auth, email, pass);

export const logoutUser = () => signOut(auth);

export const subscribeToAuth = (callback: (user: User | null) => void) =>
    onAuthStateChanged(auth, callback);
