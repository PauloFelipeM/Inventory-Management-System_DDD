import { StockRepository } from "../../domain/repositories/StockRepository.js";

interface SetMinimumStockInput {
  productId: string;
  minimumQuantity: number;
}

export class SetMinimumStockUseCase {
  constructor(private stockRepository: StockRepository) {}

  async execute(input: SetMinimumStockInput): Promise<void> {
    const stock = await this.stockRepository.findByProductId(input.productId);

    if (!stock) {
      throw new Error("Stock not found for this product");
    }

    stock.setMinimumQuantity(input.minimumQuantity);
    await this.stockRepository.update(stock);
  }
}
