import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  onAuthStateChanged, 
  User, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  serverTimestamp, 
  getDocFromServer, 
  doc,
  setDoc,
  getDoc,
  updateDoc,
  getDocs,
  limit
} from 'firebase/firestore';

// Import the Firebase configuration
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase SDK
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth();
export const googleProvider = new GoogleAuthProvider();

// Helper for Google Login
export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Login failed:", error);
    throw error;
  }
};

// Generate a UNIQUE FAMILY ID: "FH-" + 8 random uppercase alphanumeric characters
export const generateFamilyId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'FH-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Provision user on login
export const provisionUser = async (user: User) => {
  const userRef = doc(db, 'users', user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    // Check for pending invites
    const invitesRef = collection(db, 'invites');
    const q = query(invitesRef, where('email', '==', user.email), where('status', '==', 'pending'), limit(1));
    const inviteSnap = await getDocs(q);

    let familyId = generateFamilyId();
    let inviteIdToUpdate = null;

    if (!inviteSnap.empty) {
      const inviteDoc = inviteSnap.docs[0];
      familyId = inviteDoc.data().familyId;
      inviteIdToUpdate = inviteDoc.id;
    }

    const userData = {
      uid: user.uid,
      name: user.displayName || 'Anonymous',
      email: user.email,
      familyId: familyId,
      createdAt: serverTimestamp()
    };

    await setDoc(userRef, userData);

    if (inviteIdToUpdate) {
      await updateDoc(doc(db, 'invites', inviteIdToUpdate), {
        status: 'accepted',
        acceptedAt: serverTimestamp()
      });
    }

    return userData;
  }

  return userSnap.data();
};

// Join family via ID
export const joinFamily = async (uid: string, familyId: string) => {
  const usersRef = collection(db, 'users');
  const q = query(usersRef, where('familyId', '==', familyId), limit(1));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    throw new Error('Family ID not found');
  }

  await updateDoc(doc(db, 'users', uid), {
    familyId: familyId
  });
};

// Invite via email
export const inviteFamilyMember = async (senderEmail: string, familyId: string, targetEmail: string) => {
  await addDoc(collection(db, 'invites'), {
    senderEmail,
    familyId,
    email: targetEmail,
    status: 'pending',
    createdAt: serverTimestamp()
  });
};

// Error handling for Firestore operations
export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Test connection to Firestore
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. ");
    }
    // Skip logging for other errors, as this is simply a connection test.
  }
}
testConnection();
