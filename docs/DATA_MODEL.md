# Data Model

> **Status**: Implemented in Phase 1 (Foundation). Schema created via migrations in `database/migrations/`.

## Core Tables

### profiles (extends auth.users)
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK, FK -> auth.users |
| role | text | customer \| admin |
| name | text | |
| phone | text | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### categories
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| name | text | |
| slug | text | Unique |
| description | text | |
| image_url | text | |
| sort_order | integer | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### products
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| category_id | uuid | FK -> categories |
| name | text | |
| slug | text | Unique |
| description | text | |
| base_price | integer | Paise (INR) |
| images | text[] | URLs |
| is_active | boolean | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### product_variants
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| product_id | uuid | FK -> products |
| sku | text | Unique |
| attributes | jsonb | e.g., {"color": "red", "size": "M"} |
| price_override | integer | Optional, paise |
| images | text[] | URLs |
| is_active | boolean | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### stock
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| product_id | uuid | FK -> products |
| variant_id | uuid | FK -> product_variants (nullable) |
| quantity | integer | Current available, CHECK >= 0 |
| low_stock_threshold | integer | Alert threshold |
| updated_at | timestamptz | |
| UNIQUE(product_id, variant_id) | | Prevents duplicate stock rows |

### addresses
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK -> profiles |
| name | text | |
| phone | text | |
| line1 | text | |
| line2 | text | |
| city | text | |
| state | text | |
| pincode | text | 6-digit Indian pincode |
| is_default | boolean | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### orders
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| customer_id | uuid | FK -> profiles |
| status | text | pending, confirmed, processing, shipped, delivered, cancelled, returned |
| payment_method | text | cod \| online |
| payment_status | text | pending, paid, failed, refunded, partial |
| subtotal | integer | Paise |
| shipping_fee | integer | Paise |
| tax | integer | Paise (18% GST) |
| discount | integer | Paise |
| total | integer | Paise |
| shipping_address | jsonb | Snapshot at order time |
| notes | text | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### order_items
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| order_id | uuid | FK -> orders |
| product_id | uuid | FK -> products |
| variant_id | uuid | FK -> product_variants (nullable) |
| quantity | integer | CHECK > 0 |
| unit_price | integer | Paise (snapshot) |
| total_price | integer | Paise |
| created_at | timestamptz | |

### payments
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| order_id | uuid | FK -> orders |
| amount | integer | Paise |
| method | text | cod \| online |
| status | text | pending, paid, failed, refunded, partial |
| transaction_id | text | Gateway reference |
| gateway_response | jsonb | Full gateway response |
| paid_at | timestamptz | Nullable |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### shipments
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| order_id | uuid | FK -> orders |
| status | text | created, picked_up, in_transit, delivered, returned, failed |
| tracking_ref | text | Carrier tracking number |
| carrier | text | Delhivery, BlueDart, etc. |
| expected_date | timestamptz | |
| shipped_at | timestamptz | |
| delivered_at | timestamptz | |
| created_at | timestamptz | |
| updated_at | timestamptz | |

### order_status_history
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| order_id | uuid | FK -> orders |
| from_status | text | Nullable for initial status |
| to_status | text | |
| changed_by | uuid | FK -> profiles |
| reason | text | |
| created_at | timestamptz | |

### audit_log
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| actor | uuid | FK -> profiles |
| action | text | insert, update, delete, update_status, create, etc. |
| entity | text | Table name |
| entity_id | uuid | Record ID |
| details | jsonb | Old/new values or context |
| created_at | timestamptz | |

### approvals
| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| agent | text | Agent name (order_agent, inventory_agent, etc.) |
| action_type | text | verify_cod, cancel_order, create_po, send_reply, etc. |
| entity | text | Table name |
| entity_id | uuid | Record ID |
| proposal_json | jsonb | Full proposal details |
| status | text | pending, approved, rejected |
| decided_by | uuid | FK -> profiles (nullable) |
| decided_at | timestamptz | Nullable |
| created_at | timestamptz | |

## Mermaid ER Diagram

```mermaid
erDiagram
    PROFILES ||--o{ ADDRESSES : has
    PROFILES ||--o{ ORDERS : places
    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ PRODUCT_VARIANTS : has
    PRODUCTS ||--|| STOCK : tracks
    PRODUCT_VARIANTS ||--o| STOCK : tracks
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|| PAYMENTS : paid_by
    ORDERS ||--|| SHIPMENTS : shipped_via
    ORDERS ||--o{ ORDER_STATUS_HISTORY : tracks
    ORDERS }o--o{ APPROVALS : triggers
    PROFILES }o--o{ APPROVALS : decides
    AUDIT_LOG }o--o{ PROFILES : watches
    AUDIT_LOG }o--o{ ORDERS : watches
    AUDIT_LOG }o--o{ STOCK : watches
    AUDIT_LOG }o--o{ APPROVALS : watches
```

## RLS Policies (Implemented)

- **profiles**: Users read/update own; Admins read/update all
- **categories**: Public read active; Admins manage
- **products**: Public read active; Admins manage
- **product_variants**: Public read active; Admins manage
- **stock**: Admins only
- **addresses**: Users own; Admins all
- **orders**: Customers own; Admins all
- **order_items**: Customers own (via order); Admins all
- **payments**: Customers own (via order); Admins all
- **shipments**: Customers own (via order); Admins all
- **order_status_history**: Customers own (via order); Admins all
- **audit_log**: Admins only read; System inserts
- **approvals**: Admins only

## Key Database Functions (Implemented)

### `reserve_stock(product_id, variant_id, quantity)` -> boolean
Atomically decrements stock if sufficient quantity exists. Returns true on success, false on insufficient stock.

### `release_stock(product_id, variant_id, quantity)` -> void
Increments stock for cancellations/refunds.

### `create_order_with_stock(customer_id, items[], payment_method, shipping_address, ...)` -> order_id
Creates order, reserves stock for all items, creates order_items, initial status_history, and audit_log in a single transaction. Throws exception if any stock reservation fails.

### `update_order_status(order_id, new_status, changed_by, reason)` -> void
Updates order status, creates status_history entry, and audit_log entry.

### `get_low_stock()` -> SETOF
Returns products/variants where quantity <= low_stock_threshold.

### Audit Triggers
Automatic audit_log entries on INSERT/UPDATE/DELETE for: products, stock, orders, approvals.

## Implementation Notes

- All monetary values stored as **integer paise** (₹1 = 100 paise)
- Phone numbers stored in **E.164 format** (+91XXXXXXXXXX)
- Pincodes validated as **6-digit strings**
- Stock reservation uses **row-level locking** via `UPDATE ... WHERE quantity >= X` to prevent race conditions
- Order creation is **atomic** - either all items reserved and order created, or nothing
- RLS policies use `is_admin()` helper function checking `profiles.role = 'admin'`