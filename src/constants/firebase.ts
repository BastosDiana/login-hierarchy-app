export const FIREBASE_BASE = 'https://gongfetest.firebaseio.com';
export const USERS_URL = `${FIREBASE_BASE}/users.json`;
export const SECRET_URL = (secret: string) => `${FIREBASE_BASE}/secrets/${secret}.json`;