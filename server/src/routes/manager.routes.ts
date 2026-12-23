import {
  addManager,
  editManager,
  getManager,
} from "@/controllers/manager.controller";
import express from "express";

const router = express.Router();

router.post("/", addManager);
router.get("/:cognitoId", getManager);
router.put("/:cognitoId", editManager);

export { router as managerRoutes };
