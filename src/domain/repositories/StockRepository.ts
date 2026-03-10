import { Stock } from "../entities/Stock.js";

export interface StockRepository {
  create(stock: Stock): Promise<void>;
  findByProductId(productId: string): Promise<Stock | null>;
  findAll(): Promise<Stock[]>;
  findLowStock(): Promise<Stock[]>;
  update(stock: Stock): Promise<void>;
}
