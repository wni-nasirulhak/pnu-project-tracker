// Small HTTP helpers.

// Wraps an async route handler so thrown errors hit the error middleware.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Throw this from anywhere to produce a clean JSON error response.
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Central error-handling middleware (registered last in app.js).
export function errorHandler(err, req, res, _next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }
  // Zod validation error
  if (err?.name === "ZodError") {
    return res.status(400).json({ error: "Validation failed", details: err.issues });
  }
  // Prisma unique-constraint violation
  if (err?.code === "P2002") {
    return res.status(409).json({ error: "A record with this value already exists" });
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
}
