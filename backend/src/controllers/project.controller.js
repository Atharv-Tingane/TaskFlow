import mongoose from "mongoose";
import { User } from "../models/user.model.js";
import { Task } from "../models/task.model.js";
import { Project } from "../models/project.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { uploadOnCloudinary, safeUnlink } from "../utils/cloudinary.js";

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
    if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid Project ID");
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

const updateProject = asyncHandler(async (req, res) => {

    const { projectId } = req.params;
    if (!projectId) {
        throw new ApiError(400, "ProjectId required");
    }

    const { name, description } = req.body

    // At least one field must be provided
    if (name === undefined && description === undefined) {
        throw new ApiError(400, "At least one field is required");
    }

    // Validate name if provided
    if (name !== undefined && !name.trim()) {
        throw new ApiError(400, "Project name cannot be empty");
    }

    if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid Project ID");
}
    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project does not exist");
    }
    const isOwner = project.owner.toString() === req.user._id.toString();

    if (!isOwner) {
        throw new ApiError(403, "you are not authorized");
    }

     const updateFields = {};

    if (name !== undefined) {
        updateFields.name = name.trim();
    }

    if (description !== undefined) {
        updateFields.description = description.trim();
    }

    const updatedProject = await Project.findByIdAndUpdate(
        projectId,
        {
            $set: updateFields
        },
        { new: true, runValidators: true }
    );

    return res
        .status(200)
        .json(new ApiResponse(200, updatedProject, "project Updated successfully"))
})

const deleteProject = asyncHandler(async(req, res)=>{
    const { projectId } = req.params;

    if (!projectId) {
        throw new ApiError(400, "ProjectId required");
    }
    if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid Project ID");
}
     const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project does not exist");
    }
    const isOwner = project.owner.toString() === req.user._id.toString();

    if (!isOwner) {
        throw new ApiError(403, "you are not authorized");
    }
     await Task.deleteMany({ project: projectId });

    // Delete project
    const deletedProject = await Project.findByIdAndDelete(projectId);

    return res
        .status(200)
        .json(new ApiResponse(200, deletedProject, "Project deleted successfully"));
});

const addMemberToProject = asyncHandler(async (req, res) => {

    const { projectId } = req.params;
    const { userId } = req.body;

    if (!projectId) {
        throw new ApiError(400, "ProjectId required");
    }

    if (!mongoose.isValidObjectId(projectId)) {
        throw new ApiError(400, "Invalid Project ID");
    }

    if (!userId) {
        throw new ApiError(400, "userId required");
    }

    if (!mongoose.isValidObjectId(userId)) {
        throw new ApiError(400, "Invalid User ID");
    }

    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    // Check owner
    const isOwner = project.owner.toString() === req.user._id.toString();

    if (!isOwner) {
        throw new ApiError(403, "You are not authorized");
    }

    // Prevent adding the project owner as a member
    if (project.owner.toString() === userId.toString()) {
        throw new ApiError(400, "Project owner is already part of this project");
    }

    // Check whether user exists
    const user = await User.findById(userId);

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Check whether user is already a member
    const isMember = project.members.some(
        (memberId) => memberId.toString() === userId.toString()
    );

    if (isMember) {
        throw new ApiError(409, "User is already a member");
    }

    // Add member
    const updatedProject = await Project.findByIdAndUpdate(
        projectId,
        {
            $addToSet: {
                members: userId
            }
        },
        { new: true }
    );

    return res
        .status(200)
        .json(new ApiResponse(200, updatedProject, "Member added successfully"));
});

const removeMemberFromProject = asyncHandler(async (req, res) => {

    const { projectId, memberId } = req.params;

    if (!projectId || !memberId) {
        throw new ApiError(400, "ProjectId and MemberId are required");
    }

    // Find project
    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    // Check project owner
    const isOwner = project.owner.toString() === req.user._id.toString();

    if (!isOwner) {
        throw new ApiError(403, "You are not authorized");
    }

    // Check whether user is a member
    const isMember = project.members.some(
        (id) => id.toString() === memberId
    );

    if (!isMember) {
        throw new ApiError(404, "User is not a member of this project");
    }

    // Remove member
    const updatedProject = await Project.findByIdAndUpdate(
        projectId,
        {
            $pull: {
                members: memberId
            }
        },
        { new: true }
    );

    return res
        .status(200)
        .json(
            new ApiResponse(200, updatedProject, "Member removed successfully")
        );
});

const updateProjectCoverImage = asyncHandler(async (req, res) => {
    const { projectId } = req.params;
    const coverLocalPath = req.file?.path;

    if (!projectId || !mongoose.isValidObjectId(projectId)) {
        safeUnlink(coverLocalPath);
        throw new ApiError(400, "Invalid Project ID");
    }

    if (!coverLocalPath) {
        throw new ApiError(400, "Cover image file is required");
    }

    const project = await Project.findById(projectId);

    if (!project) {
        safeUnlink(coverLocalPath);
        throw new ApiError(404, "Project not found");
    }

    const isOwner = project.owner.toString() === req.user._id.toString();

    if (!isOwner) {
        safeUnlink(coverLocalPath);
        throw new ApiError(403, "Only the project owner can update the cover image");
    }

    const coverUpload = await uploadOnCloudinary(coverLocalPath, "taskflow/covers");

    if (!coverUpload?.secure_url) {
        safeUnlink(coverLocalPath);
        throw new ApiError(500, "Failed to upload cover image");
    }

    const updatedProject = await Project.findByIdAndUpdate(
        projectId,
        {
            $set: {
                coverImage: coverUpload.secure_url
            }
        },
        { new: true }
    );

    return res
        .status(200)
        .json(new ApiResponse(200, updatedProject, "Cover image updated successfully"));
});

export {
    createProject,
    getUserProjects,
    getProjectById,
    updateProject,
    deleteProject,
    addMemberToProject,
    removeMemberFromProject,
    updateProjectCoverImage
}