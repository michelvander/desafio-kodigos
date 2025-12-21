
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import osRoutes from "./routes/os.routes";
import path from "path";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/os", osRoutes);
app.use("/uploads", express.static(path.resolve("uploads")));
app.listen(3333, () => console.log("API running"));
