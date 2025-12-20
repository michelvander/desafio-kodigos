
import { Router } from "express";
import { ServiceOrderController } from "../controllers/ServiceOrderController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { upload } from "../middlewares/uploadMiddleware";

const router = Router();
const controller = new ServiceOrderController();

// router.post("/", authMiddleware, controller.create);
router.get("/", authMiddleware, controller.list);
router.post("/", authMiddleware, upload.single("photo"), controller.create);

export default router;
