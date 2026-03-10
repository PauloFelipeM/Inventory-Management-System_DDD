import { StockMovement } from "../../domain/entities/StockMovement.js";
import { StockMovementRepository } from "../../domain/repositories/StockMovementRepository.js";

interface GetStockTrendsInput {
  startDate: Date;
  endDate: Date;
}

interface StockTrend {
  productId: string;
  totalIn: number;
  totalOut: number;
  netChange: number;
}

interface GetStockTrendsOutput {
  movements: StockMovement[];
  trends: StockTrend[];
}

export class GetStockTrendsUseCase {
  constructor(private stockMovementRepository: StockMovementRepository) {}

  async execute(input: GetStockTrendsInput): Promise<GetStockTrendsOutput> {
    const movements = await this.stockMovementRepository.findByDateRange(
      input.startDate,
      input.endDate,
    );

    const trendMap = new Map<string, StockTrend>();

    for (const movement of movements) {
      const existing = trendMap.get(movement.productId) ?? {
        productId: movement.productId,
        totalIn: 0,
        totalOut: 0,
        netChange: 0,
      };

      if (movement.type === "in") {
        existing.totalIn += movement.quantity;
      } else {
        existing.totalOut += movement.quantity;
      }
      existing.netChange = existing.totalIn - existing.totalOut;

      trendMap.set(movement.productId, existing);
    }

    return { movements, trends: Array.from(trendMap.values()) };
  }
}
