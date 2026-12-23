import {
  addTenant,
  editTenant,
  getTenant,
} from "@/controllers/tenant.controller";
import express from "express";

const router = express.Router();

router.post("/", addTenant);
router.get("/:cognitoId", getTenant);
router.put("/:cognitoId", editTenant);

export { router as tenantRoutes };
