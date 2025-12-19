
import { OrdemServicoService } from "../services/OrdemServicoService";

export class OrdemServicoController {
  async create(req: any, res: any) {
    const service = new OrdemServicoService();
    res.json(await service.create(req.body.descricao, req.userId));
  }
  async list(req: any, res: any) {
    const service = new OrdemServicoService();
    res.json(await service.list(req.userId));
  }
}
