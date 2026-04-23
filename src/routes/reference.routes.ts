import { Router } from "express";
import {
  createReferenceHandler,
  getReferences,
} from "../controllers/reference.controller";
import { validate } from "../middlewares/validate";
import { createReferenceSchema } from "../validations/reference.validation";
import { asyncHandler } from "../utils/async-handler";

const referenceRouter = Router();

referenceRouter.get("/", asyncHandler(getReferences));
referenceRouter.post(
  "/",
  validate(createReferenceSchema),
  asyncHandler(createReferenceHandler),
);

export { referenceRouter };
