import { StockMovement } from "../entities/StockMovement.js";

export interface StockMovementRepository {
  create(movement: StockMovement): Promise<void>;
  findByProductId(productId: string): Promise<StockMovement[]>;
  findByDateRange(start: Date, end: Date): Promise<StockMovement[]>;
}
