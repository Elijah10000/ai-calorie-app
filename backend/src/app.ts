import express, { Express } from "express";
import cors from "cors";
import bodyParser from "body-parser";
import calorieRoutes from "./routes/calories";
import authRoutes from "./routes/auth";

const app: Express = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/auth", authRoutes);
app.use("/api/calories", calorieRoutes);

export default app;
