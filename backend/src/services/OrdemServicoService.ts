
import { OrdemServicoRepository } from "../repositories/OrdemServicoRepository";

export class OrdemServicoService {
  create(descricao: string, userId: string) {
    return new OrdemServicoRepository().create({ descricao, userId });
  }
  list(userId: string) {
    return new OrdemServicoRepository().listByUser(userId);
  }
}
