import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject,
         getUserProjects,
         getProjectById,
         updateProject,
         deleteProject,
         addMemberToProject,
         removeMemberFromProject } from "../controllers/project.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createProject);
router.route("/").get(verifyJWT, getUserProjects);
router.route("/").get(verifyJWT, getProjectById);
router.route("/:projectId").patch(verifyJWT, updateProject);
router.route("/:projectId").delete(verifyJWT, deleteProject);
router.route("/:projectId/members").post(verifyJWT, addMemberToProject);
router.route("/:projectId/members/:memberId").delete(verifyJWT, removeMemberFromProject);


export default router