import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createTask } from "../controllers/task.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createTask);



export default router