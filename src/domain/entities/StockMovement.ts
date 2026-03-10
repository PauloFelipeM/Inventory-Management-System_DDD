import { Entity } from "./Entity.js";

type MovementType = "in" | "out";

interface StockMovementProps {
  productId: string;
  quantity: number;
  type: MovementType;
  date: Date;
}

export class StockMovement extends Entity<StockMovementProps> {
  static createEntry(productId: string, quantity: number, id?: string): StockMovement {
    return new StockMovement(
      { productId, quantity, type: "in", date: new Date() },
      id,
    );
  }

  static createExit(productId: string, quantity: number, id?: string): StockMovement {
    return new StockMovement(
      { productId, quantity, type: "out", date: new Date() },
      id,
    );
  }

  get productId(): string {
    return this.props.productId;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get type(): MovementType {
    return this.props.type;
  }

  get date(): Date {
    return this.props.date;
  }
}
