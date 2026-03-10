import { Entity } from "./Entity.js";

interface SalesHistoryProps {
  productId: string;
  quantitySold: number;
  profit: number;
  date: Date;
}

export class SalesHistory extends Entity<SalesHistoryProps> {
  static create(props: SalesHistoryProps, id?: string): SalesHistory {
    return new SalesHistory(props, id);
  }

  get productId(): string {
    return this.props.productId;
  }

  get quantitySold(): number {
    return this.props.quantitySold;
  }

  get profit(): number {
    return this.props.profit;
  }

  get date(): Date {
    return this.props.date;
  }
}
