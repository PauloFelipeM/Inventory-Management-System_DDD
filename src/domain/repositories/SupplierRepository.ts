import { Supplier } from "../entities/Supplier.js";

export interface SupplierRepository {
  create(supplier: Supplier): Promise<void>;
  findById(id: string): Promise<Supplier | null>;
  findAll(): Promise<Supplier[]>;
  update(supplier: Supplier): Promise<void>;
  delete(id: string): Promise<void>;
}
