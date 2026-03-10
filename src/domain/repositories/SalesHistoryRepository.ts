import { SalesHistory } from "../entities/SalesHistory.js";

export interface SalesHistoryRepository {
  create(sale: SalesHistory): Promise<void>;
  findByProductId(productId: string): Promise<SalesHistory[]>;
  findByDateRange(start: Date, end: Date): Promise<SalesHistory[]>;
  findTopSellingProducts(start: Date, end: Date, limit: number): Promise<SalesHistory[]>;
}
