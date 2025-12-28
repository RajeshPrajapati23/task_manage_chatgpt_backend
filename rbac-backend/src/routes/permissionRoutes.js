import { Router } from "express";
import { createPermission } from "../controllers/permissionController.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

router.post("/", auth, createPermission);

export default router;
