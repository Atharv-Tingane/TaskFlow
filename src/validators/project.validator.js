import { z } from "zod";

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

export{
    createProjectSchema,
    updateProjectSchema
}