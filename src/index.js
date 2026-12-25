import mongoose from "mongoose";
import dotenv from "dotenv";
import {app} from "./app.js";
import connetDB from "./db/index.js";

dotenv.config();

const PORT = process.env.PORT || 8000;


connetDB()
.then(()=>{
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
 .catch((error) => {
        console.log("Database connection failed:", error);
    });