
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import osRoutes from "./routes/os.routes";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/os", osRoutes);
app.listen(3333, () => console.log("API running"));
