import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject,
         getUserProjects,
         getProjectById,
         updateProject,
         deleteProject,
         addMemberToProject,
         removeMemberFromProject,
         updateProjectCoverImage } from "../controllers/project.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
import { createProjectSchema, updateProjectSchema } from "../validators/project.validator.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

// Project CRUD
router.route("/")
    .post(verifyJWT, validate(createProjectSchema), createProject)
    .get(verifyJWT, getUserProjects);

router.route("/:projectId")
    .get(verifyJWT, getProjectById)
    .patch(verifyJWT, validate(updateProjectSchema), updateProject)
    .delete(verifyJWT, deleteProject);

// Project members
router.route("/:projectId/members")
    .post(verifyJWT, addMemberToProject);

router.route("/:projectId/members/:memberId")
    .delete(verifyJWT, removeMemberFromProject);

router.route("/:projectId/cover")
    .patch(verifyJWT, upload.single("coverImage"), updateProjectCoverImage);

export default router;
// const router = Router();

// router.route("/").post(verifyJWT,validate(createProjectSchema), createProject);
// router.route("/").get(verifyJWT, getUserProjects);
// router.route("/").get(verifyJWT, getProjectById);
// router.route("/:projectId").patch(validate(updateProjectSchema),verifyJWT, updateProject);
// router.route("/:projectId").delete(verifyJWT, deleteProject);
// router.route("/:projectId/members").post(verifyJWT, addMemberToProject);
// router.route("/:projectId/members/:memberId").delete(verifyJWT, removeMemberFromProject);


// export default router