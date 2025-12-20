
import { prisma } from "../prisma/client";

export class ServiceOrderRepository {
  create(data: {
    description: string;
    userId: string;
    fotoUrl?: string | null;
    equipmentOk: boolean;
    areaClean: boolean;
    testPerformed: boolean;
  }) {
    return prisma.serviceOrder.create({
      data: {
        description: data.description,
        userId: data.userId,
        fotoUrl: data.fotoUrl ?? null,
        equipmentOk: data.equipmentOk,
        areaClean: data.areaClean,
        testPerformed: data.testPerformed
      }
    });
  }

  listByUser(userId: string) {
    return prisma.serviceOrder.findMany({ where: { userId } });
  }
}
