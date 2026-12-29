import { User } from "../models/user.model.js";
import { Task } from "../models/task.model.js";
import { Project } from "../models/project.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const createTask = asyncHandler(async (req, res) => {

    const { title, description, priority, projectId, assignedTo, dueDate } = req.body;

    if (!title || !title.trim() || !projectId) {
        throw new ApiError(400, "Title and projectId are required");
    }

    // Find project
    const project = await Project.findById(projectId);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    // Check whether logged-in user is owner or member
    const isOwner = project.owner.toString() === req.user._id.toString();

    const isMember = project.members.some(
        (id) => id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
        throw new ApiError(403, "You are not authorized");
    }

    // Check assigned user if provided
    if (assignedTo) {
        const user = await User.findById(assignedTo);

        if (!user) {
            throw new ApiError(404, "Assigned user not found");
        }

        const isAssignedMember = project.members.some(
            (id) => id.toString() === assignedTo
        );

        const isAssignedOwner = project.owner.toString() === assignedTo;

        if (!isAssignedMember && !isAssignedOwner) {
            throw new ApiError(400, "Assigned user does not belong to this project");
        }
    }

    const task = await Task.create({
        title,
        description,
        priority,
        dueDate,
        project: projectId,
        assignedTo: assignedTo || null,
        createdBy: req.user._id
    });

    return res
        .status(201)
        .json(new ApiResponse(201, task, "Task created successfully"));
});

export {
    createTask,
}