import { Entity } from "./Entity.js";

interface SupplierProps {
  name: string;
  email: string;
  deliveryTimeInDays: number;
}

export class Supplier extends Entity<SupplierProps> {
  static create(props: SupplierProps, id?: string): Supplier {
    return new Supplier(props, id);
  }

  get name(): string {
    return this.props.name;
  }

  get email(): string {
    return this.props.email;
  }

  get deliveryTimeInDays(): number {
    return this.props.deliveryTimeInDays;
  }

  updateDeliveryTime(days: number): void {
    this.props.deliveryTimeInDays = days;
  }
}
