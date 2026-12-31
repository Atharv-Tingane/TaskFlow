import { z } from "zod";

const createTaskSchema = z.object({
    title: z.string()
        .trim()
        .min(1, "Title is required")
        .max(150, "Title cannot exceed 150 characters"),

    description: z.string()
        .optional(),

    priority: z.enum(["low", "medium", "high"])
        .optional(),

    projectId: z.string()
        .refine(value => /^[a-f\d]{24}$/i.test(value), {
            message: "Invalid Project ID"
        }),

    assignedTo: z.string()
        .refine(value => /^[a-f\d]{24}$/i.test(value), {
            message: "Invalid User ID"
        })
        .nullable()
        .optional(),

    dueDate: z.coerce.date()
        .nullable()
        .optional()
});

const updateTaskSchema = z.object({
    title: z.string()
        .trim()
        .min(1)
        .max(150)
        .optional(),

    description: z.string().optional(),

    status: z.enum(["todo", "in-progress", "completed"]).optional(),

    priority: z.enum(["low", "medium", "high"]).optional(),

    assignedTo: z.string()
        .refine(value => /^[a-f\d]{24}$/i.test(value), {
            message: "Invalid User ID"
        })
        .nullable()
        .optional(),

    dueDate: z.coerce.date().nullable().optional()
}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field is required for update"
});

const createProjectSchema = z.object({
    name :z.string()
    .trim()
        .min(1, "Project name is required")
        .max(100, "name cannot exceed 100 characters"),

description: z.string().trim().optional(),
})

const updateProjectSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "Project name cannot be empty")
        .max(100, "Project name cannot exceed 100 characters")
        .optional(),

    description: z.string()
        .trim()
        .optional(),

}).refine(data => Object.keys(data).length > 0, {
    message: "At least one field is required for update"
});

export { createTaskSchema,
    updateTaskSchema,
    createProjectSchema,
    updateProjectSchema
 };