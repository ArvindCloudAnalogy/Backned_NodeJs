import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import cors from "cors";



const app = express();

app.use(express.json({limit:"10MB"}));
app.use(cors);
app.use('/api/status')







export default app;