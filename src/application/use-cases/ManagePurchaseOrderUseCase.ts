import { PurchaseOrderRepository } from "../../domain/repositories/PurchaseOrderRepository.js";
import { StockRepository } from "../../domain/repositories/StockRepository.js";

type Action = "send" | "deliver" | "cancel";

interface ManagePurchaseOrderInput {
  orderId: string;
  action: Action;
}

export class ManagePurchaseOrderUseCase {
  constructor(
    private purchaseOrderRepository: PurchaseOrderRepository,
    private stockRepository: StockRepository,
  ) {}

  async execute(input: ManagePurchaseOrderInput): Promise<void> {
    const order = await this.purchaseOrderRepository.findById(input.orderId);

    if (!order) {
      throw new Error("Purchase order not found");
    }

    switch (input.action) {
      case "send":
        order.markAsSent();
        break;
      case "deliver": {
        order.markAsDelivered();
        const stock = await this.stockRepository.findByProductId(order.productId);
        if (stock) {
          stock.increment(order.quantity);
          await this.stockRepository.update(stock);
        }
        break;
      }
      case "cancel":
        order.cancel();
        break;
    }

    await this.purchaseOrderRepository.update(order);
  }
}
