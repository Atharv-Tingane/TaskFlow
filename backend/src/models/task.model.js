import mongoose, { Schema } from "mongoose";

const TaskSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150
        },

        description: {
            type: String,
            default: "",
            trim: true
        },

        status: {
            type: String,
            enum: ["todo", "in-progress", "completed"],
            default: "todo"
        },

        priority: {
            type: String,
            enum: ["low", "medium", "high"],
            default: "medium"
        },

        project: {
            type: Schema.Types.ObjectId,
            ref: "Project",
            required: true
        },

        assignedTo: {
            type: Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        createdBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        dueDate: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

export const Task = mongoose.model("Task", TaskSchema);

