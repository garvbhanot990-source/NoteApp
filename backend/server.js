import "dotenv/config";
import { connectDB } from "./src/config/db.js";
import express from "express";
import cors from "cors";
import noteRoutes from "./src/routes/noteRoutes.js";

const app=express();
const PORT=process.env.PORT || 4000;
await connectDB();

app.use(cors({origin:"http://localhost:5173"}))
app.use(express.json())
app.get("/api/health",(req,res)=>{
    res.json({message: "server is working"})
});
app.use("/api/notes",noteRoutes)

app.listen(PORT,()=>{
    console.log(`Server is running on Port ${PORT}`)
})