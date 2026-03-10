import { Entity } from "./Entity.js";

type PurchaseOrderStatus = "pending" | "sent" | "delivered" | "cancelled";

interface PurchaseOrderProps {
  productId: string;
  supplierId: string;
  quantity: number;
  status: PurchaseOrderStatus;
  createdAt: Date;
}

export class PurchaseOrder extends Entity<PurchaseOrderProps> {
  static create(
    props: Omit<PurchaseOrderProps, "status" | "createdAt">,
    id?: string,
  ): PurchaseOrder {
    return new PurchaseOrder(
      {
        ...props,
        status: "pending",
        createdAt: new Date(),
      },
      id,
    );
  }

  get productId(): string {
    return this.props.productId;
  }

  get supplierId(): string {
    return this.props.supplierId;
  }

  get quantity(): number {
    return this.props.quantity;
  }

  get status(): PurchaseOrderStatus {
    return this.props.status;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  markAsSent(): void {
    this.props.status = "sent";
  }

  markAsDelivered(): void {
    this.props.status = "delivered";
  }

  cancel(): void {
    this.props.status = "cancelled";
  }
}
