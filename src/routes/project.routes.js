import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject,
         getUserProjects,
         getProjectById } from "../controllers/project.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createProject);
router.route("/").get(verifyJWT, getUserProjects);
router.route("/").get(verifyJWT, getProjectById);


export default router