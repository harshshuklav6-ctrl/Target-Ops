/**
 * Vercel catch-all function for every /api/* endpoint.
 *
 * The Express app is also used by api/server.ts for local development. Keeping
 * the adapter here means production does not start a long-running server.
 */
import app from "./app";

export default app;