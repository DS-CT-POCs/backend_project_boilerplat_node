import { NextFunction, Request, Response } from "express";
import { ZodError, ZodTypeAny } from "zod";
import { StatusCodes } from "http-status-codes";
import { ApiError } from "../utils/api-error";

export const validate = (schema: ZodTypeAny) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message = error.issues.map((issue) => issue.message).join(", ");
        return next(new ApiError(StatusCodes.BAD_REQUEST, message));
      }
      return next(error);
    }
  };
};
