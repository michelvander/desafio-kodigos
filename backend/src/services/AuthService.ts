
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepository } from "../repositories/UserRepository";

export class AuthService {
  async register(data: any) {
    data.password = await bcrypt.hash(data.password, 10);
    return new UserRepository().create(data);
  }
  async login(data: any) {
    const user = await new UserRepository().findByEmail(data.email);
    if (!user || !(await bcrypt.compare(data.password, user.password))) {
      throw new Error("Invalid credentials");
    }
    return { token: jwt.sign({}, "secret", { subject: user.id }) };
  }
}
