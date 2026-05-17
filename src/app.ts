import express, { Application } from "express";
import helmet from "helmet";
import { corsConfig } from "@/middlewares/shared/corsConfig";
import { requestLogger } from "@/middlewares/shared/requestLogger";
import { generalLimiter } from "@/middlewares/shared/rateLimiter";
import { errorHandler } from "@/middlewares/shared/errorHandler";
import { notFound } from "@/middlewares/shared/notFound";
import routes from "@/routes";
import sitemapRouter from "@/routes/client/sitemap";

const app: Application = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(corsConfig);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);
app.use("/", sitemapRouter);
app.use("/api/v1", generalLimiter, routes);

app.use(notFound);
app.use(errorHandler);

export default app;
