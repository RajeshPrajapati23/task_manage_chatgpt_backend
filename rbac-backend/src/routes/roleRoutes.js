import { Router } from "express";
import { createRole } from "../controllers/roleController.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

router.post("/", auth, createRole);

export default router;
