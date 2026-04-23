import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import {
  createReferenceService,
  getAllReferences,
} from "../services/reference.service";

export const getReferences = async (_req: Request, res: Response) => {
  const data = await getAllReferences();
  res.status(StatusCodes.OK).json({
    message: "References fetched successfully",
    data,
  });
};

export const createReferenceHandler = async (req: Request, res: Response) => {
  const created = await createReferenceService(req.body.title);
  res.status(StatusCodes.CREATED).json({
    message: "Reference created successfully",
    data: created,
  });
};
