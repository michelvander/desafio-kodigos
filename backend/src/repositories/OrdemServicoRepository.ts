
import { prisma } from "../prisma/client";

export class OrdemServicoRepository {
  create(data: any) {
    return prisma.serviceOrder.create({ data });
  }

  listByUser(userId: string) {
    return prisma.serviceOrder.findMany({ where: { userId } });
  }
}
