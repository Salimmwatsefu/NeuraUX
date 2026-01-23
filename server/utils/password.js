import crypto from "crypto";

// Simple password hashing using PBKDF2
const ITERATIONS = 100000;
const KEYLEN = 64;
const DIGEST = "sha256";

export function hashPassword(password) {
  const salt = crypto.randomBytes(32).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST)
    .toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password, hashedPassword) {
  const [salt, hash] = hashedPassword.split(":");
  const testHash = crypto
    .pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST)
    .toString("hex");
  return hash === testHash;
}
