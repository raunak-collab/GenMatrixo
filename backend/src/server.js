import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { pool } from "./db.js";

const app = express();
const port = Number(process.env.PORT || 5000);
const allowedOrigins = (process.env.FRONTEND_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((x) => x.trim());

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin))
        return callback(null, true);
      return callback(new Error("Origin not allowed by CORS"));
    },
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use(
  "/api/contact",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
);

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", database: "connected" });
  } catch {
    res.status(503).json({ status: "degraded", database: "unavailable" });
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, company = "", service = "", message } = req.body || {};
  const clean = (value) => (typeof value === "string" ? value.trim() : "");
  const n = clean(name),
    e = clean(email),
    c = clean(company),
    s = clean(service),
    m = clean(message);
  if (n.length < 2 || n.length > 100)
    return res
      .status(400)
      .json({ message: "Please enter a name between 2 and 100 characters." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 254)
    return res
      .status(400)
      .json({ message: "Please enter a valid email address." });
  if (c.length > 120 || s.length > 80)
    return res.status(400).json({ message: "One of the fields is too long." });
  if (m.length < 10 || m.length > 5000)
    return res
      .status(400)
      .json({
        message: "Project details must be between 10 and 5000 characters.",
      });
  try {
    const result = await pool.query(
      `INSERT INTO contact_enquiries (name,email,company,service,message)
       VALUES ($1,$2,$3,$4,$5) RETURNING id, created_at`,
      [n, e, c || null, s || null, m],
    );
    return res
      .status(201)
      .json({
        message: "Enquiry received successfully.",
        enquiryId: result.rows[0].id,
      });
  } catch (err) {
    console.error("Contact enquiry insert failed:", err.message);
    return res
      .status(503)
      .json({
        message:
          "We couldn't save your enquiry right now. Please email us directly.",
      });
  }
});

app.use((err, _req, res, _next) => {
  if (err.message === "Origin not allowed by CORS")
    return res.status(403).json({ message: "Origin not allowed" });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});
app.listen(port, () => console.log(`GenMatrixo API listening on port ${port}`));
