import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import configModule from "./utils/config";
import gestureRoutes from "./routes/gesture";
import frameRoutes from "./routes/frame";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body);
  next();
});

app.use("/gesture", gestureRoutes);
app.use("/frame", frameRoutes);

app.get("/", (req: express.Request, res: express.Response) => res.send("Backend running"));

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Express error handler:", err);
  res.status(500).json({ error: "Server error", message: err?.message });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await configModule.connectDB();
  app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
  });
};

startServer();

export default app;
