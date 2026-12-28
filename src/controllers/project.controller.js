import { User } from "../models/user.model.js";
import { Project } from "../models/project.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const createProject = asyncHandler(async (req, res) => {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
        throw new ApiError(400, "Project name is required");
    }

    const project = await Project.create({
        name,
        description,
        owner: req.user._id
    });

    return res
        .status(201)
        .json(new ApiResponse(201, project, "Project created successfully"));
});

const getUserProjects = asyncHandler(async (req, res) => {

    const userId = req.user._id;

    const projects = await Project.find({
        $or: [
            { owner: userId },
            { members: userId }
        ]
    });

    return res
        .status(200)
        .json(new ApiResponse(200, projects, "Projects fetched successfully"));
});


const getProjectById = asyncHandler(async (req, res) => {

    const { projectId } = req.params;

    if (!projectId) {
        throw new ApiError(400, "ProjectId required");
    }

    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project does not exist");
    }

    const isOwner = project.owner.toString() === req.user._id.toString();

    const isMember = project.members.some(
        (memberId) => memberId.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
        throw new ApiError(403, "You are not authorized to access this project");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, project, "Project fetched successfully"));
});



export {
    createProject,
    getUserProjects,
    getProjectById,
}