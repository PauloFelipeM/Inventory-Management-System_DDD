import { Entity } from "./Entity.js";

interface StockProps {
  productId: string;
  currentQuantity: number;
  minimumQuantity: number;
}

export class Stock extends Entity<StockProps> {
  static create(props: StockProps, id?: string): Stock {
    return new Stock(props, id);
  }

  get productId(): string {
    return this.props.productId;
  }

  get currentQuantity(): number {
    return this.props.currentQuantity;
  }

  get minimumQuantity(): number {
    return this.props.minimumQuantity;
  }

  isLow(): boolean {
    return this.props.currentQuantity <= this.props.minimumQuantity;
  }

  increment(quantity: number): void {
    this.props.currentQuantity += quantity;
  }

  decrement(quantity: number): void {
    if (this.props.currentQuantity - quantity < 0) {
      throw new Error("Insufficient stock");
    }
    this.props.currentQuantity -= quantity;
  }

  setMinimumQuantity(quantity: number): void {
    this.props.minimumQuantity = quantity;
  }
}
