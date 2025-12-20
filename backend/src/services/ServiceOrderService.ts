
import { ServiceOrderRepository } from "../repositories/ServiceOrderRepository";

export class ServiceOrderService {
  create(data:any) {
    return new ServiceOrderRepository().create( data );
  }
  list(userId: string) {
    return new ServiceOrderRepository().listByUser(userId);
  }
}
