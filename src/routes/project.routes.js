import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject, getUserProjects } from "../controllers/project.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createProject);
router.route("/").get(verifyJWT, getUserProjects)

export default router