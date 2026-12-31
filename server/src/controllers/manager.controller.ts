import { PrismaClient } from "@prisma/client";
import type { Request, Response } from "express";

import { getErrorMessage } from "@/utils/errors";

const prisma = new PrismaClient();

export const addManager = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { cognitoId, name, email, phoneNumber } = req.body;

    const manager = await prisma.manager.create({
      data: {
        cognitoId,
        name,
        email,
        phoneNumber,
      },
    });

    res.status(201).json(manager);
  } catch (error) {
    res.status(500).json(getErrorMessage("POST", "manager", error));
  }
};

export const getManager = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const cognitoId = req.params.cognitoId as string;

    const manager = await prisma.manager.findUnique({
      where: { cognitoId },
    });

    if (manager) {
      res.json(manager);
    } else {
      res
        .status(404)
        .json(getErrorMessage("GET", "manager", "manager not found"));
    }
  } catch (error) {
    res.status(500).json(getErrorMessage("GET", "manager", error));
  }
};

export const editManager = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const cognitoId = req.params.cognitoId as string;
    const { name, email, phoneNumber } = req.body;

    const manager = await prisma.manager.update({
      where: { cognitoId },
      data: {
        name,
        email,
        phoneNumber,
      },
    });

    res.json(manager);
  } catch (error) {
    res.status(500).json(getErrorMessage("PUT", "manager", error));
  }
};
