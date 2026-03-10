import { Entity } from "./Entity.js";

interface ProductProps {
  name: string;
  size?: string;
  color?: string;
  attributes: Record<string, string>;
}

export class Product extends Entity<ProductProps> {
  static create(props: ProductProps, id?: string): Product {
    return new Product(props, id);
  }

  get name(): string {
    return this.props.name;
  }

  get size(): string | undefined {
    return this.props.size;
  }

  get color(): string | undefined {
    return this.props.color;
  }

  get attributes(): Record<string, string> {
    return { ...this.props.attributes };
  }

  update(props: Partial<ProductProps>): void {
    this.props = { ...this.props, ...props };
  }
}
