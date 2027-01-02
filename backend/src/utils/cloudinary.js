import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import "dotenv/config";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim()
});

const safeUnlink = (filePath) => {
    if (filePath && fs.existsSync(filePath)) {
        try {
            fs.unlinkSync(filePath);
        } catch {
            // Ignore temp cleanup errors
        }
    }
};

const uploadOnCloudinary = async (localFilePath, folder = "taskflow") => {
    try {
        if (!localFilePath) return null;
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "image",
            folder
        });
        safeUnlink(localFilePath);
        return response;
    } catch (error) {
        console.log("Cloudinary upload error:", {
            message: error.message,
            http_code: error.http_code,
            name: error.name
        });
        safeUnlink(localFilePath);
        return null;
    }
};

export { uploadOnCloudinary, safeUnlink };
