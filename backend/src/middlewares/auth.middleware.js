import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const verifyJWT = asyncHandler(async (req, res, next) => {

    // 1. Extract access token
    try{
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")

        // 2. Check whether token exists
        if (!token) {
            throw new ApiError(401, "Unauthorized request")
        }
        
        // 3. Verify token using jwt.verify()
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    
        // 4. Find user using decoded token's _id
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")

          if (!user) {
            
            throw new ApiError(401, "Invalid Access Token")
        }
        
        // 5. Attach user to req.user
        req.user = user;

        // 6. Call next()
        next();
        
    }
    catch(error){
        throw new ApiError(401, error?.message || "Invalid access token")
    }
    

});
export { verifyJWT };