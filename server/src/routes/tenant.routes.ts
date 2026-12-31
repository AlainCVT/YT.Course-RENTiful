import express from "express";

import {
  addTenant,
  editTenant,
  getTenant,
} from "@/controllers/tenant.controller";

const router = express.Router();

router.post("/", addTenant);
router.get("/:cognitoId", getTenant);
router.put("/:cognitoId", editTenant);

export { router as tenantRoutes };
