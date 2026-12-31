import mongoose, {Schema} from "mongoose";

const ProjectSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            default: "",
            trim: true
        },

        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        members: [
            {
                type: Schema.Types.ObjectId,
                ref: "User"
            }
        ],

        coverImage: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

export const Project = mongoose.model("Project", ProjectSchema);