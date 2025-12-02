import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
  limit,
  Timestamp,
  DocumentData,
} from 'firebase/firestore';
import { db } from './config';
import type { User, PirateRank } from '@/types/user';
import type { Bar } from '@/types/bar';
import type { Route } from '@/types/route';
import type { Checkin } from '@/types/checkin';

// ============================================================
// USER OPERATIONS
// ============================================================

/**
 * Create a new user profile
 */
export async function createUserProfile(
  userId: string,
  data: {
    email: string;
    username: string;
    displayName: string;
  }
): Promise<User> {
  const now = new Date();
  
  const userProfile: User = {
    id: userId,
    email: data.email,
    username: data.username,
    displayName: data.displayName,
    pirateRank: 'Cabin Boy',
    totalBerries: 0,
    level: 1,
    experiencePoints: 0,
    totalCheckins: 0,
    totalBarsVisited: 0,
    totalRoutesCompleted: 0,
    totalChallengesCompleted: 0,
    isAgeVerified: false,
    createdAt: now,
    updatedAt: now,
  };

  await setDoc(doc(db, 'users', userId), {
    ...userProfile,
    createdAt: Timestamp.fromDate(now),
    updatedAt: Timestamp.fromDate(now),
  });

  return userProfile;
}

/**
 * Get user profile by ID
 */
export async function getUserProfile(userId: string): Promise<User | null> {
  const docRef = doc(db, 'users', userId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  const data = docSnap.data();
  return {
    ...data,
    id: docSnap.id,
    createdAt: data.createdAt?.toDate() || new Date(),
    updatedAt: data.updatedAt?.toDate() || new Date(),
  } as User;
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  userId: string,
  updates: Partial<User>
): Promise<void> {
  const docRef = doc(db, 'users', userId);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: Timestamp.now(),
  });
}

/**
 * Update user age verification status
 */
export async function verifyUserAge(
  userId: string,
  dateOfBirth: Date
): Promise<void> {
  const docRef = doc(db, 'users', userId);
  await updateDoc(docRef, {
    dateOfBirth: Timestamp.fromDate(dateOfBirth),
    isAgeVerified: true,
    updatedAt: Timestamp.now(),
  });
}

// ============================================================
// BAR OPERATIONS
// ============================================================

/**
 * Get bars by region
 */
export async function getBarsByRegion(regionId: string): Promise<Bar[]> {
  const barsRef = collection(db, 'bars');
  const q = query(
    barsRef,
    where('regionId', '==', regionId),
    where('isActive', '==', true),
    orderBy('averageRating', 'desc')
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Bar[];
}

/**
 * Get bar by ID
 */
export async function getBar(barId: string): Promise<Bar | null> {
  const docRef = doc(db, 'bars', barId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return {
    id: docSnap.id,
    ...docSnap.data(),
  } as Bar;
}

// ============================================================
// ROUTE OPERATIONS
// ============================================================

/**
 * Get active routes
 */
export async function getActiveRoutes(): Promise<Route[]> {
  const routesRef = collection(db, 'routes');
  const q = query(
    routesRef,
    where('isActive', '==', true),
    orderBy('timesCompleted', 'desc'),
    limit(20)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Route[];
}

/**
 * Get route by ID
 */
export async function getRoute(routeId: string): Promise<Route | null> {
  const docRef = doc(db, 'routes', routeId);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  return {
    id: docSnap.id,
    ...docSnap.data(),
  } as Route;
}

// ============================================================
// CHECKIN OPERATIONS
// ============================================================

/**
 * Create a check-in
 */
export async function createCheckin(
  userId: string,
  barId: string,
  latitude: number,
  longitude: number
): Promise<Checkin> {
  const now = new Date();
  
  const checkinData = {
    userId,
    barId,
    latitude,
    longitude,
    isVerified: false,
    berriesEarned: 0,
    bonusBerries: 0,
    checkedInAt: Timestamp.fromDate(now),
  };

  const checkinsRef = collection(db, 'checkins');
  const docRef = doc(checkinsRef);
  await setDoc(docRef, checkinData);

  return {
    id: docRef.id,
    ...checkinData,
    checkedInAt: now,
  } as Checkin;
}

/**
 * Get user's recent check-ins
 */
export async function getUserCheckins(
  userId: string,
  limitCount: number = 20
): Promise<Checkin[]> {
  const checkinsRef = collection(db, 'checkins');
  const q = query(
    checkinsRef,
    where('userId', '==', userId),
    orderBy('checkedInAt', 'desc'),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      checkedInAt: data.checkedInAt?.toDate() || new Date(),
    };
  }) as Checkin[];
}
