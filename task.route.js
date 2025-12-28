import { Router } from "express";
import { Create_taks_controller } from "../controllers/task.controller.js";
import { validate_jwt_token } from "../middlewares/validate_jwt_token.js";
const router = Router();

router.post("/add", validate_jwt_token, Create_taks_controller);

export default router;
