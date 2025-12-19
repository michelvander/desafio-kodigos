
import { AuthService } from "../services/AuthService";

export class AuthController {
  async register(req: any, res: any) {
    const service = new AuthService();
    res.json(await service.register(req.body));
  }
  async login(req: any, res: any) {
    const service = new AuthService();
    res.json(await service.login(req.body));
  }
}
