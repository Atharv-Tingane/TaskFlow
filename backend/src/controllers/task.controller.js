import { User } from "../models/user.model.js";
import { Task } from "../models/task.model.js";
import { Project } from "../models/project.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import mongoose from "mongoose";

const createTask = asyncHandler(async (req, res) => {

    const { title, description, priority, projectId, assignedTo, dueDate } = req.body;

    if (!title || !title.trim() || !projectId) {
        throw new ApiError(400, "Title and projectId are required");
    }

    if (!mongoose.isValidObjectId(projectId)) {
    throw new ApiError(400, "Invalid Project ID");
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

const getProjectTasks = asyncHandler(async(req, res)=>{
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
        (id) => id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
        throw new ApiError(403, "You are not authorized");
    }
    // Filtering
   const { status, priority, assignedTo } = req.query;

const filter = {
    project: projectId
};

if (status) {
    filter.status = status;
}

if (priority) {
    filter.priority = priority;
}

if (assignedTo) {
    filter.assignedTo = assignedTo;
}
// Sorting
// Ascending = 1 & decending = -1
    const { sortBy, order } = req.query;
    const sortOptions = {};
    if (sortBy === "createdAt" || sortBy === "dueDate") {
        const sortOrder = order === "asc" ? 1 : -1;
        sortOptions[sortBy] = sortOrder;
    }
   else {
    sortOptions.createdAt = -1;
}

// Pagination
const page = Number(req.query.page) || 1;
const limit = Number(req.query.limit) || 10;

if (page < 1) {
    throw new ApiError(400, "Page must be at least 1");
}

if (limit < 1 || limit > 100) {
    throw new ApiError(400, "Limit must be between 1 and 100");
}

const skip = (page - 1) * limit;

const tasks = await Task.find(filter)
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

const totalTasks = await Task.countDocuments(filter);
const totalPages = Math.ceil(totalTasks / limit);

const hasNextPage = page < totalPages;
const hasPrevPage = page > 1;

return res.status(200).json(
    new ApiResponse(
        200,
        {
            tasks,
            pagination: {
                totalTasks,
                currentPage: page,
                limit,
                totalPages,
                hasNextPage,
                hasPrevPage
            }
        },
        "Tasks fetched successfully"
    )
);

});

const getTaskById = asyncHandler(async (req, res) => {

    const { taskId } = req.params;

    if (!taskId) {
        throw new ApiError(400, "TaskId required");
    }

    if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid Task ID");
}

    // Find task
    const task = await Task.findById(taskId);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Find associated project
    const project = await Project.findById(task.project);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    // Check owner
    const isOwner = project.owner.toString() === req.user._id.toString();

    // Check member
    const isMember = project.members.some(
        (id) => id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
        throw new ApiError(403, "You are not authorized");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, task, "Task fetched successfully"));
});

const updateTask = asyncHandler(async(req, res)=>{
     const { taskId } = req.params;

    if (!taskId) {
        throw new ApiError(400, "TaskId required");
    }

    if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid Task ID");
   }
    // Find task
    const task = await Task.findById(taskId);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Find associated project
    const project = await Project.findById(task.project);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }
    const isOwner = project.owner.toString() === req.user._id.toString();

    // Check member
    const isMember = project.members.some(
        (id) => id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
        throw new ApiError(403, "You are not authorized");
    }
    const { title, description, status, priority, dueDate, assignedTo } = req.body;

const updateFields = {};

// 5. Update only the fields supplied in the request body

if (title !== undefined) {
    if (!title.trim()) {
        throw new ApiError(400, "Title cannot be empty");
    }
    updateFields.title = title.trim();
}

if (description !== undefined) {
    updateFields.description = description.trim();
}

if (status !== undefined) {
    updateFields.status = status;
}

if (priority !== undefined) {
    updateFields.priority = priority;
}

if (dueDate !== undefined) {
    updateFields.dueDate = dueDate;
}

// 6 & 7. Validate assignedTo and allow null to unassign

if (assignedTo !== undefined) {
    if (assignedTo === null) {
        updateFields.assignedTo = null;
    } else {
        const assignedUser = await User.findById(assignedTo);

        if (!assignedUser) {
            throw new ApiError(404, "Assigned user not found");
        }

        const isAssignedMember = project.members.some(
            (id) => id.toString() === assignedTo.toString()
        );

        const isAssignedOwner =
            project.owner.toString() === assignedTo.toString();

        if (!isAssignedMember && !isAssignedOwner) {
            throw new ApiError(
                400,
                "Assigned user does not belong to this project"
            );
        }

        updateFields.assignedTo = assignedTo;
    }
}

if (Object.keys(updateFields).length === 0) {
    throw new ApiError(400, "No fields provided for update");
}

// 8. Return the updated task

const updatedTask = await Task.findByIdAndUpdate(
    taskId,
    { $set: updateFields },
    { new: true, runValidators: true }
);

return res.status(200).json(
    new ApiResponse(200, updatedTask, "Task updated successfully")
);
})

const deleteTask = asyncHandler(async(req, res)=>{
         const { taskId } = req.params;

    if (!taskId) {
        throw new ApiError(400, "TaskId required");
    }
if (!mongoose.isValidObjectId(taskId)) {
    throw new ApiError(400, "Invalid Task ID");
}
    // Find task
    const task = await Task.findById(taskId);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Find associated project
    const project = await Project.findById(task.project);

    if (!project) {
        throw new ApiError(404, "Project not found");
    }

    const isOwner = project.owner.toString() === req.user._id.toString();

    const isMember = project.members.some(
        (id) => id.toString() === req.user._id.toString()
    );

    if (!isOwner && !isMember) {
        throw new ApiError(403, "You are not authorized");
    }
    const deletedTask = await Task.findByIdAndDelete(taskId);

    return res
    .status(200)
    .json(new ApiResponse(200, deletedTask, "Task deleted successfully"))

})

export {
    createTask,
    getProjectTasks,
    getTaskById,
    updateTask,
    deleteTask
}