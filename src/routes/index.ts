import { Router } from "express";
import { referenceRouter } from "./reference.routes";

const router = Router();

router.use("/reference", referenceRouter);

export { router };
