import { PrismaClient } from "@prisma/client";
import type { Request, Response } from "express";

import { getErrorMessage } from "@/utils/errors";

const prisma = new PrismaClient();

export const addTenant = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cognitoId, name, email, phoneNumber } = req.body;

    const tenant = await prisma.tenant.create({
      data: {
        cognitoId,
        name,
        email,
        phoneNumber,
      },
    });

    res.status(201).json(tenant);
  } catch (error) {
    res.status(500).json(getErrorMessage("POST", "tenant", error));
  }
};

export const getTenant = async (req: Request, res: Response): Promise<void> => {
  try {
    const cognitoId = req.params.cognitoId as string;

    const tenant = await prisma.tenant.findUnique({
      where: { cognitoId },
      include: {
        favorites: true,
      },
    });

    if (tenant) {
      res.json(tenant);
    } else {
      res
        .status(404)
        .json(getErrorMessage("POST", "tenant", "tenant not found"));
    }
  } catch (error) {
    res.status(500).json(getErrorMessage("GET", "tenant", error));
  }
};

export const editTenant = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const cognitoId = req.params.cognitoId as string;
    const { name, email, phoneNumber } = req.body;

    const tenant = await prisma.tenant.update({
      where: { cognitoId },
      data: {
        name,
        email,
        phoneNumber,
      },
    });

    res.json(tenant);
  } catch (error) {
    res.status(500).json(getErrorMessage("PUT", "tenant", error));
  }
};
