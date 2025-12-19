
import { Router } from "express";
import { OrdemServicoController } from "../controllers/OrdemServicoController";
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();
const controller = new OrdemServicoController();

router.post("/", authMiddleware, controller.create);
router.get("/", authMiddleware, controller.list);

export default router;
