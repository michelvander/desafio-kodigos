
import { prisma } from "../prisma/client";

export class UserRepository {
  create(data: any) {
    return prisma.user.create({ data });
  }
  
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  }
}
