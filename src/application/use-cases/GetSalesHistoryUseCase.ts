import { SalesHistory } from "../../domain/entities/SalesHistory.js";
import { SalesHistoryRepository } from "../../domain/repositories/SalesHistoryRepository.js";

interface GetSalesHistoryInput {
  startDate: Date;
  endDate: Date;
  topSellingLimit?: number;
}

interface GetSalesHistoryOutput {
  sales: SalesHistory[];
  totalQuantitySold: number;
  totalProfit: number;
  topSelling: SalesHistory[];
}

export class GetSalesHistoryUseCase {
  constructor(private salesHistoryRepository: SalesHistoryRepository) {}

  async execute(input: GetSalesHistoryInput): Promise<GetSalesHistoryOutput> {
    const sales = await this.salesHistoryRepository.findByDateRange(
      input.startDate,
      input.endDate,
    );

    const topSelling = await this.salesHistoryRepository.findTopSellingProducts(
      input.startDate,
      input.endDate,
      input.topSellingLimit ?? 10,
    );

    const totalQuantitySold = sales.reduce((sum, s) => sum + s.quantitySold, 0);
    const totalProfit = sales.reduce((sum, s) => sum + s.profit, 0);

    return { sales, totalQuantitySold, totalProfit, topSelling };
  }
}
