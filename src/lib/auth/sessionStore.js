// src/lib/server/sessionStore.js
export const users = new Map();  // Map<googleId, user>
export const sessions = new Map(); // Map<sessionToken, { userId: string, expiresAt: Date }>