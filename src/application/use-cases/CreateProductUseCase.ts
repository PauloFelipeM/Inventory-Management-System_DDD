import { Product } from "../../domain/entities/Product.js";
import { Stock } from "../../domain/entities/Stock.js";
import { ProductRepository } from "../../domain/repositories/ProductRepository.js";
import { StockRepository } from "../../domain/repositories/StockRepository.js";

interface CreateProductInput {
  name: string;
  size?: string;
  color?: string;
  attributes?: Record<string, string>;
  initialQuantity: number;
  minimumQuantity: number;
}

interface CreateProductOutput {
  productId: string;
  stockId: string;
}

export class CreateProductUseCase {
  constructor(
    private productRepository: ProductRepository,
    private stockRepository: StockRepository,
  ) {}

  async execute(input: CreateProductInput): Promise<CreateProductOutput> {
    const product = Product.create({
      name: input.name,
      size: input.size,
      color: input.color,
      attributes: input.attributes ?? {},
    });

    const stock = Stock.create({
      productId: product.id,
      currentQuantity: input.initialQuantity,
      minimumQuantity: input.minimumQuantity,
    });

    await this.productRepository.create(product);
    await this.stockRepository.create(stock);

    return { productId: product.id, stockId: stock.id };
  }
}
