import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject } from "../controllers/project.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createProject);

export default router