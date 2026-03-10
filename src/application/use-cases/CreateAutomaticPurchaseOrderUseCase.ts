import { PurchaseOrder } from "../../domain/entities/PurchaseOrder.js";
import { StockRepository } from "../../domain/repositories/StockRepository.js";
import { PurchaseOrderRepository } from "../../domain/repositories/PurchaseOrderRepository.js";
import { SupplierRepository } from "../../domain/repositories/SupplierRepository.js";

export class CreateAutomaticPurchaseOrderUseCase {
  constructor(
    private stockRepository: StockRepository,
    private purchaseOrderRepository: PurchaseOrderRepository,
    private supplierRepository: SupplierRepository,
  ) {}

  async execute(): Promise<PurchaseOrder[]> {
    const lowStockItems = await this.stockRepository.findLowStock();
    const suppliers = await this.supplierRepository.findAll();
    const orders: PurchaseOrder[] = [];

    if (suppliers.length === 0) {
      throw new Error("No suppliers available");
    }

    for (const stock of lowStockItems) {
      const quantityToOrder = stock.minimumQuantity * 2 - stock.currentQuantity;
      const supplier = suppliers[0];

      const order = PurchaseOrder.create({
        productId: stock.productId,
        supplierId: supplier.id,
        quantity: quantityToOrder,
      });

      await this.purchaseOrderRepository.create(order);
      orders.push(order);
    }

    return orders;
  }
}
