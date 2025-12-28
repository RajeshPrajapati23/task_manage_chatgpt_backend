import { Router } from "express";
import { auth } from "../middlewares/auth.js";
import { authorize } from "../middlewares/authorize.js";

const router = Router();

router.get(
  "/all",
  auth,
  authorize("674f859ce68e2a5acc76a111"),
  (req, res) => {
    res.json({ message: "Authorized user can see this" });
  }
);

export default router;
