import express from "express";
import cors from "cors";
import registerRoute from "./routes/auth/register.js";
import loginRoute from "./routes/auth/login.js";
import coursesRoute from "./routes/courses.js";

const app = express();
const PORT = process.env.PORT || 5000; 

app.use(cors({origin: "*", credentials: true}));
app.use(express.json());

app.use("/api/auth", registerRoute);
app.use("/api/auth", loginRoute);
app.use("/api/courses", coursesRoute);

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});