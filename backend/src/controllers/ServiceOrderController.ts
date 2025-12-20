import { Request, Response } from "express";
import { ServiceOrderService } from "../services/ServiceOrderService";

export class ServiceOrderController {
  async create(req: Request & { userId?: string }, res: Response) {
    try {
      const {
        description,
        equipmentOk,
        areaClean,
        testPerformed
      } = req.body;

      if (!description) {
        return res.status(400).json({
          message: "Error on create os. Description is null"
        });
      }

      const photo = req.file?.filename;

      const service = new ServiceOrderService();

      const serviceOrder = await service.create({
        description: description,
        userId: req.userId!,
        fotoUrl: photo ? `/uploads/${photo}` : null,
        equipmentOk: equipmentOk === "true",
        areaClean: areaClean === "true",
        testPerformed: testPerformed === "true"
      });

      return res.status(201).json(serviceOrder);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Erro ao criar ordem de serviço"
      });
    }
  }

  async list(req: Request & { userId?: string }, res: Response) {
    try {
      const service = new ServiceOrderService();

      const ordens = await service.list(req.userId!);

      return res.json(ordens);
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        message: "Error on list service order"
      });
    }
  }
}