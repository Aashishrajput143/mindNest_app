// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from 'firebase/analytics';
import {initializeAuth,getReactNativePersistence, getAuth } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import { Platform } from 'react-native';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAq-xKV5rQzw8pTFBqoXAtWMnXlaFJxdKY",
  authDomain: "smart-study-5769c.firebaseapp.com",
  projectId: "smart-study-5769c",
  storageBucket: "smart-study-5769c.firebasestorage.app",
  messagingSenderId: "400526290606",
  appId: "1:400526290606:web:9227605f619254e4c1c73f",
  measurementId: "G-MYX6GRWGLL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = Platform.OS === 'web'? getAuth(app):initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage), // For React Native
  });

export const db = getFirestore(app);
isSupported().then((supported) => {
  if (supported) {
    const analytics = getAnalytics(app);
  }
});