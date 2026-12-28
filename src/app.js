import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend is running");
});



import userRouter from './routes/user.routes.js'
import projectRouter from "./routes/project.routes.js";


app.use("/api/v1/users", userRouter)
app.use("/api/v1/projects", projectRouter);

export  {app};