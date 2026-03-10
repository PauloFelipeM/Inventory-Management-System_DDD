import { StockMovement } from "../../domain/entities/StockMovement.js";
import { Notification } from "../../domain/entities/Notification.js";
import { StockRepository } from "../../domain/repositories/StockRepository.js";
import { StockMovementRepository } from "../../domain/repositories/StockMovementRepository.js";
import { NotificationRepository } from "../../domain/repositories/NotificationRepository.js";

interface TrackStockMovementInput {
  productId: string;
  quantity: number;
  type: "in" | "out";
}

export class TrackStockMovementUseCase {
  constructor(
    private stockRepository: StockRepository,
    private stockMovementRepository: StockMovementRepository,
    private notificationRepository: NotificationRepository,
  ) {}

  async execute(input: TrackStockMovementInput): Promise<void> {
    const stock = await this.stockRepository.findByProductId(input.productId);

    if (!stock) {
      throw new Error("Stock not found for this product");
    }

    const movement =
      input.type === "in"
        ? StockMovement.createEntry(input.productId, input.quantity)
        : StockMovement.createExit(input.productId, input.quantity);

    if (input.type === "in") {
      stock.increment(input.quantity);
    } else {
      stock.decrement(input.quantity);
    }

    await this.stockMovementRepository.create(movement);
    await this.stockRepository.update(stock);

    if (stock.isLow()) {
      const notification = Notification.create({
        recipient: "stock-manager",
        channel: "system",
        message: `Low stock alert: product ${input.productId} has ${stock.currentQuantity} units (minimum: ${stock.minimumQuantity})`,
      });

      await this.notificationRepository.create(notification);
    }
  }
}
