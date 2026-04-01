import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { auth } from '../config/firebase';

// Admin email addresses
const ADMIN_EMAILS = [
  'garena1144q@gmail.com',
  'gannaramtrishulreddy@gmail.com',
  'trishulreddystar@gmail.com'
];

export interface AuthUser {
  uid: string;
  email: string;
  isAdmin: boolean;
}

// Check if email is admin
export const isAdminEmail = (email: string): boolean => {
  return ADMIN_EMAILS.includes(email.toLowerCase());
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string): Promise<AuthUser> => {
  if (!isAdminEmail(email)) {
    throw new Error('Admin details are not matched');
  }

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    return {
      uid: user.uid,
      email: user.email!,
      isAdmin: true
    };
  } catch (error: any) {
    if (error.code === 'auth/user-not-found') {
      throw new Error('Admin details are not matched');
    } else if (error.code === 'auth/wrong-password') {
      throw new Error('Admin details are not matched');
    } else if (error.code === 'auth/invalid-email') {
      throw new Error('Admin details are not matched');
    } else {
      throw new Error('Admin details are not matched');
    }
  }
};

// Sign up with email and password (only for admins)
export const signUpWithEmail = async (email: string, password: string): Promise<AuthUser> => {
  if (!isAdminEmail(email)) {
    throw new Error('Admin details are not matched');
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    return {
      uid: user.uid,
      email: user.email!,
      isAdmin: true
    };
  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
      throw new Error('This admin email is already registered');
    } else {
      throw new Error('Admin details are not matched');
    }
  }
};

// Sign in with Google
export const signInWithGoogle = async (): Promise<AuthUser> => {
  const provider = new GoogleAuthProvider();
  
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    if (!isAdminEmail(user.email!)) {
      // Sign out the user if they're not an admin
      await signOut(auth);
      throw new Error('Admin details are not matched');
    }
    
    return {
      uid: user.uid,
      email: user.email!,
      isAdmin: true
    };
  } catch (error: any) {
    if (error.message === 'Admin details are not matched') {
      throw error;
    } else {
      throw new Error('Admin details are not matched');
    }
  }
};

// Sign out
export const signOutUser = async (): Promise<void> => {
  await signOut(auth);
};

// Auth state observer
export const onAuthStateChange = (callback: (user: AuthUser | null) => void) => {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user && isAdminEmail(user.email!)) {
      callback({
        uid: user.uid,
        email: user.email!,
        isAdmin: true
      });
    } else {
      callback(null);
    }
  });
};