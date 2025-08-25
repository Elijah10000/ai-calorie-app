import 'dotenv/config';
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import calorieRoutes from "./routes/calories";
import authRoutes from "./routes/auth";

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/auth", authRoutes);
app.use("/api/calories", calorieRoutes);

if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 8080;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

export default app;
