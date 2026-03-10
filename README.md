# Inventory Management System — DDD

A Domain-Driven Design (DDD) project for inventory management, built with TypeScript.

## Project Structure

```
src/
├── domain/                         # Core business rules (no external dependencies)
│   ├── entities/                   # Domain entities
│   │   ├── Entity.ts               # Base entity class (id + equality)
│   │   ├── Product.ts              # Product with name, size, color, attributes
│   │   ├── Stock.ts                # Stock levels and minimum quantity control
│   │   ├── StockMovement.ts        # Tracks in/out movements
│   │   ├── SalesHistory.ts         # Sales records with profit tracking
│   │   ├── PurchaseOrder.ts        # Purchase order lifecycle management
│   │   ├── Supplier.ts             # Supplier information and delivery times
│   │   └── Notification.ts         # Email and system notifications
│   └── repositories/               # Repository interfaces (contracts)
│       ├── ProductRepository.ts
│       ├── StockRepository.ts
│       ├── StockMovementRepository.ts
│       ├── SalesHistoryRepository.ts
│       ├── PurchaseOrderRepository.ts
│       ├── SupplierRepository.ts
│       └── NotificationRepository.ts
└── application/                    # Application layer (use cases / orchestration)
    └── use-cases/
        ├── CreateProductUseCase.ts
        ├── TrackStockMovementUseCase.ts
        ├── SetMinimumStockUseCase.ts
        ├── SendLowStockAlertUseCase.ts
        ├── GetSalesHistoryUseCase.ts
        ├── GetStockTrendsUseCase.ts
        ├── CreateAutomaticPurchaseOrderUseCase.ts
        └── ManagePurchaseOrderUseCase.ts
```

## Domain Entities

| Entity | Description |
|---|---|
| **Product** | Unique product with name, size, color, and custom attributes |
| **Stock** | Tracks current and minimum quantity for a product |
| **StockMovement** | Records each stock entry (in) and exit (out) |
| **SalesHistory** | Stores quantity sold, profit, and date per product |
| **PurchaseOrder** | Manages order lifecycle: pending → sent → delivered / cancelled |
| **Supplier** | Supplier contact info and delivery time |
| **Notification** | Alerts via email or system notification |

## Use Cases

| Use Case | Description |
|---|---|
| **CreateProduct** | Registers a new product with initial stock and minimum quantity |
| **TrackStockMovement** | Records stock in/out and triggers low-stock alerts automatically |
| **SetMinimumStock** | Defines the minimum stock threshold for a product |
| **SendLowStockAlert** | Scans all products and sends email + system alerts for low stock |
| **GetSalesHistory** | Retrieves sales data by period, including totals and top sellers |
| **GetStockTrends** | Analyzes stock movement trends over a date range |
| **CreateAutomaticPurchaseOrder** | Auto-generates purchase orders for products below minimum stock |
| **ManagePurchaseOrder** | Handles order actions: send, deliver (restocks automatically), cancel |

## Setup

```bash
npm install
npx tsc --noEmit   # type-check
npx tsc            # build to dist/
```

## Architecture

This project follows **Domain-Driven Design** principles:

- **Domain layer** — Contains entities and repository interfaces. No dependencies on frameworks or infrastructure.
- **Application layer** — Orchestrates domain objects through use cases. Depends only on domain interfaces.
- **Infrastructure layer** (not yet implemented) — Would contain concrete repository implementations (database, APIs, etc.).
