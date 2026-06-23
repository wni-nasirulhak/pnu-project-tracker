import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "change-me-in-production";
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

// In production, refuse to start with the insecure default secret.
if (process.env.NODE_ENV === "production" && SECRET === "change-me-in-production") {
  throw new Error(
    "JWT_SECRET must be set to a strong random value in production (e.g. `openssl rand -base64 32`)."
  );
}

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
}

export function verifyToken(token) {
  return jwt.verify(token, SECRET);
}
