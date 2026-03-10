import { Notification } from "../../domain/entities/Notification.js";
import { StockRepository } from "../../domain/repositories/StockRepository.js";
import { NotificationRepository } from "../../domain/repositories/NotificationRepository.js";

export class SendLowStockAlertUseCase {
  constructor(
    private stockRepository: StockRepository,
    private notificationRepository: NotificationRepository,
  ) {}

  async execute(): Promise<number> {
    const lowStockItems = await this.stockRepository.findLowStock();
    let alertsSent = 0;

    for (const stock of lowStockItems) {
      const emailNotification = Notification.create({
        recipient: "stock-manager",
        channel: "email",
        message: `Low stock alert: product ${stock.productId} has ${stock.currentQuantity} units (minimum: ${stock.minimumQuantity})`,
      });

      const systemNotification = Notification.create({
        recipient: "stock-manager",
        channel: "system",
        message: `Low stock alert: product ${stock.productId} has ${stock.currentQuantity} units (minimum: ${stock.minimumQuantity})`,
      });

      await this.notificationRepository.create(emailNotification);
      await this.notificationRepository.create(systemNotification);
      alertsSent += 2;
    }

    return alertsSent;
  }
}
