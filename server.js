import express from "express"
import cors from "cors"
import "dotenv/config";
import connectDB from "./config/db.js";
import userRouter from "./routes/User.routes.js";
import resumeRouter from "./routes/Resume.routes.js";
import aiRouter from "./routes/Ai.routes.js";


const app = express();
const PORT = process.env.PORT || 3000;
//// database connection

await connectDB();

app.use(express.json());
app.use(cors());



app.get('/',(req,res)=>{
    res.send("Server is Live...")
});
app.use('/api/v1/users',userRouter);
app.use('/api/v1/resumes', resumeRouter);
app.use('/api/v1/ai',aiRouter)



app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
});