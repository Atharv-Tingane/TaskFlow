import { User } from "../models/user.model.js";
import { Task } from "../models/task.model.js";
import { Project } from "../models/project.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const getDashboardStats = asyncHandler(async (req, res) => {

    const projects = await Project.find({
        $or: [
            { owner: req.user._id },
            { members: req.user._id }
        ]
    }).select("_id");

    const projectIds = projects.map(project => project._id);


    const stats = await Task.aggregate([
        {
            $match: {
                project: { $in: projectIds }
            }
        },
        {
            $group: {
                _id: null,

                // Total tasks
                totalTasks: {
                    $sum: 1
                },

                // Completed tasks
                completedTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", "completed"] },
                            1,
                            0
                        ]
                    }
                },

                // Todo tasks
                todoTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", "todo"] },
                            1,
                            0
                        ]
                    }
                },

                // In-progress tasks
                progressTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$status", "in-progress"] },
                            1,
                            0
                        ]
                    }
                },

                // High-priority tasks
                highPriorityTasks: {
                    $sum: {
                        $cond: [
                            { $eq: ["$priority", "high"] },
                            1,
                            0
                        ]
                    }
                },

                // Overdue tasks
                overdueTasks: {
                    $sum: {
                        $cond: [
                            {
                                $and: [
                                    { $ne: ["$dueDate", null] },
                                    { $lt: ["$dueDate", new Date()] },
                                    { $ne: ["$status", "completed"] }
                                ]
                            },
                            1,
                            0
                        ]
                    }
                }
            }
        }
    ]);

    // 4. Handle empty results
const { _id, ...dashboardStats } = stats[0] || {
    totalTasks: 0,
    completedTasks: 0,
    todoTasks: 0,
    progressTasks: 0,
    highPriorityTasks: 0,
    overdueTasks: 0
};

    // 5. Send response
    return res.status(200).json(
        new ApiResponse(
            200,
            {
                totalProjects: projects.length,
                ...dashboardStats
            },
            "Dashboard statistics fetched successfully"
        )
    );
});

export {
    getDashboardStats
}