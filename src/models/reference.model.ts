import { prisma } from "../config/db";

export interface CreateReferenceData {
  title: string;
}

export const findAllReferences = () => {
  return prisma.reference.findMany({
    orderBy: { id: "desc" },
  });
};

export const createReference = (data: CreateReferenceData) => {
  return prisma.reference.create({
    data,
  });
};
