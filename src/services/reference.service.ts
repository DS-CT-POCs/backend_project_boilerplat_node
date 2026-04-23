import { createReference, findAllReferences } from "../models/reference.model";

export const getAllReferences = async () => {
  const items = await findAllReferences();
  return { count: items.length, items };
};

export const createReferenceService = async (title: string) => {
  return createReference({ title });
};
