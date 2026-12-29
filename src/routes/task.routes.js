import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createTask,
    getProjectTasks,
    getTaskById,
    updateTask,
    deleteTask
 } from "../controllers/task.controller.js";

const router = Router();

router.route("/").post(verifyJWT, createTask);
router.route("/:projectId").get(verifyJWT, getProjectTasks);
router.route("/:taskId").get(verifyJWT, getTaskById);
router.route("/taskId").patch(verifyJWT, updateTask);
router.route("/taskId").delete(verifyJWT, deleteTask);



export default router