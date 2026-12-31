import express from "express";

import {
  addManager,
  editManager,
  getManager,
} from "@/controllers/manager.controller";

const router = express.Router();

router.post("/", addManager);
router.get("/:cognitoId", getManager);
router.put("/:cognitoId", editManager);

export { router as managerRoutes };
