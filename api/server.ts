/**
 * Vercel Serverless Function Entry Point
 *
 * This file wraps the Express app for Vercel deployment.
 * Vercel calls this as a serverless function for all /api/* routes
 * and for special files (robots.txt, sitemap.xml, llms.txt, llms-full.txt).
 *
 * Environment variables required in Vercel Dashboard:
 *   DATABASE_URL          - MySQL/TiDB connection string
 *   JWT_SECRET            - Session cookie signing secret
 *   VITE_APP_ID           - Manus OAuth application ID
 *   OAUTH_SERVER_URL      - Manus OAuth backend base URL
 *   VITE_OAUTH_PORTAL_URL - Manus login portal URL
 *   OWNER_OPEN_ID         - Owner's Manus Open ID
 *   OWNER_NAME            - Owner's name
 *   BUILT_IN_FORGE_API_URL  - Manus built-in API URL
 *   BUILT_IN_FORGE_API_KEY  - Manus built-in API key
 *   VITE_FRONTEND_FORGE_API_KEY - Frontend Forge API key
 *   VITE_FRONTEND_FORGE_API_URL - Frontend Forge API URL
 *   AWS_ACCESS_KEY_ID     - S3/CloudFront access key
 *   AWS_SECRET_ACCESS_KEY - S3/CloudFront secret key
 *   AWS_REGION            - S3 region
 *   S3_BUCKET_NAME        - S3 bucket name
 *   EMAILJS_SERVICE_ID    - EmailJS service ID (if used server-side)
 */

import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "../server/_core/oauth";
import { appRouter } from "../server/routers";
import { createContext } from "../server/_core/context";

const app = express();

// -------------------------------------------------------
// Security Headers
// -------------------------------------------------------
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; " +
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://www.google.com https://www.gstatic.com https://umami.is; " +
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
      "font-src 'self' https://fonts.gstatic.com; " +
      "img-src 'self' data: https: blob:; " +
      "connect-src 'self' https://umami.is https://*.cloudfront.net; " +
      "frame-src 'self' https://www.google.com; " +
      "frame-ancestors 'self'; " +
      "object-src 'none'; " +
      "base-uri 'self'; " +
      "form-action 'self';"
  );
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  next();
});

// -------------------------------------------------------
// Body Parser
// -------------------------------------------------------
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// -------------------------------------------------------
// OAuth Routes
// -------------------------------------------------------
registerOAuthRoutes(app);

// -------------------------------------------------------
// CV Upload Route
// -------------------------------------------------------
const uploadCvRouter = (await import("../server/routes/upload-cv.js")).default;
app.use("/api", uploadCvRouter);

// -------------------------------------------------------
// tRPC API
// -------------------------------------------------------
app.use(
  "/api/trpc",
  createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

// -------------------------------------------------------
// Static Text Files (served by this function via rewrites)
// -------------------------------------------------------
const publicDir = path.resolve(process.cwd(), "client", "public");

app.get("/sitemap.xml", async (_req, res) => {
  try {
    const content = await fs.promises.readFile(path.join(publicDir, "sitemap.xml"), "utf-8");
    res.header("Content-Type", "application/xml");
    res.header("Cache-Control", "public, max-age=3600");
    res.send(content);
  } catch {
    res.status(404).send("Not found");
  }
});

app.get("/robots.txt", async (_req, res) => {
  try {
    const content = await fs.promises.readFile(path.join(publicDir, "robots.txt"), "utf-8");
    res.header("Content-Type", "text/plain; charset=utf-8");
    res.header("Cache-Control", "public, max-age=3600");
    res.send(content);
  } catch {
    res.status(404).send("Not found");
  }
});

app.get("/llms.txt", async (_req, res) => {
  try {
    const content = await fs.promises.readFile(path.join(publicDir, "llms.txt"), "utf-8");
    res.header("Content-Type", "text/plain; charset=utf-8");
    res.header("Cache-Control", "public, max-age=3600");
    res.send(content);
  } catch {
    res.status(404).send("Not found");
  }
});

app.get("/llms-full.txt", async (_req, res) => {
  try {
    const content = await fs.promises.readFile(path.join(publicDir, "llms-full.txt"), "utf-8");
    res.header("Content-Type", "text/plain; charset=utf-8");
    res.header("Cache-Control", "public, max-age=3600");
    res.send(content);
  } catch {
    res.status(404).send("Not found");
  }
});

// -------------------------------------------------------
// Export for Vercel
// -------------------------------------------------------
export default app;
