import { PurchaseOrder } from "../entities/PurchaseOrder.js";

export interface PurchaseOrderRepository {
  create(order: PurchaseOrder): Promise<void>;
  findById(id: string): Promise<PurchaseOrder | null>;
  findByProductId(productId: string): Promise<PurchaseOrder[]>;
  findAll(): Promise<PurchaseOrder[]>;
  update(order: PurchaseOrder): Promise<void>;
}
