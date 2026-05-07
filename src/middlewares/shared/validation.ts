import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";
import { AppError } from "./errorHandler";
import { HTTP_STATUS, ERROR_CODES } from "@/utils/constants";

export const validate =
  (schema: ObjectSchema, source: "body" | "query" | "params" = "body") =>
  (req: Request, _res: Response, next: NextFunction) => {
    const { error, value } = schema.validate(req[source], { abortEarly: false, stripUnknown: true });
    if (error) {
      return next(
        new AppError(
          "Validation failed",
          HTTP_STATUS.UNPROCESSABLE_ENTITY,
          ERROR_CODES.VALIDATION_ERROR,
          error.details.map((d) => ({ message: d.message, path: d.path }))
        )
      );
    }
    (req as any)[source] = value;
    next();
  };
