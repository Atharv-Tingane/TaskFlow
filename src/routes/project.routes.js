import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject,
         getUserProjects,
         getProjectById,
        updateProject } from "../controllers/project.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createProject);
router.route("/").get(verifyJWT, getUserProjects);
router.route("/").get(verifyJWT, getProjectById);
router.route("/:projectId").patch(verifyJWT, updateProject);


export default router