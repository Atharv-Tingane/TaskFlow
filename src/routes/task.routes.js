import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createTaskSchema,
    updateTaskSchema
 } from "../validators/task.validator.js";
import { createTask,
    getProjectTasks,
    getTaskById,
    updateTask,
    deleteTask
 } from "../controllers/task.controller.js";

const router = Router();

router.route("/").post(validate(createTaskSchema),verifyJWT, createTask);
router.route("/:projectId").get(verifyJWT, getProjectTasks);
router.route("/:taskId").get(verifyJWT, getTaskById);
router.route("/taskId").patch(validate(updateTaskSchema),verifyJWT, updateTask);
router.route("/taskId").delete(verifyJWT, deleteTask);



export default router