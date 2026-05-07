import cors from "cors";
import { env } from "@/config/env";

export const corsConfig = cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (env.CORS_ORIGIN.includes("*") || env.CORS_ORIGIN.includes(origin)) return cb(null, true);
    cb(new Error("Not allowed by CORS"));
  },
  credentials: true,
});
