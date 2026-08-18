# SmartStock – Smart Warehouse Management System (WMS)

SmartStock is a simple, clean, and functional Warehouse Management System built for hackathon evaluation and operations simulation.

---

## 🚀 Key Features

### 1. Dashboard
- **5 Metric KPI Cards**:
  - Total Products
  - Total Orders
  - Low Stock Items
  - Pending Orders
  - Orders Ready for Dispatch
- **Critical Alerts**:
  - Real-time alerts for out of stock items, low stock thresholds, and delayed orders.
- **Order Status Summary**:
  - Visual breakdown across fulfillment stages (New, Allocated, Picking, Packed, Dispatched).

### 2. Inventory
- Catalog table with SKU, Product Name, Category, Bin Location, Available Stock, Reorder Level, and Status (`In Stock`, `Low Stock`, `Out of Stock`).
- Real-time search across SKUs, names, categories, and bin locations.
- Status filters.
- **Add Product** modal with stock threshold configuration.
- **Edit Product** action to modify stock counts and bin locations.

### 3. Orders
- Orders table with Order ID, Customer, Line Items, Priority (`High`, `Medium`, `Low`), Status, and Date.
- Search and filtering by Priority and Status.
- **View & Allocate** order detail view.

### 4. Basic Inventory Allocation Engine
- Core decision-making feature:
  - **Rule**:
    - `IF available stock >= required quantity`: Allocate full quantity, mark Order as `Allocated`.
    - `ELSE`: Allocate available quantity, mark Order as `Partially Allocated` and log shortage exception.
  - Generates clear allocation summary explaining the exact result:
    - `"Required: 10"`
    - `"Available: 7"`
    - `"Allocated: 7"`
    - `"Status: Partially Allocated"`
  - Automatically provisions warehouse picking tasks upon allocation.

### 5. Picking Operations
- Picking task tracker with Pick ID, Order ID, Product, Quantity, Picker, and Status (`Pending`, `Picking`, `Completed`).
- One-click **Mark Completed** action. Automatically stages orders into the packing/dispatch queue when all items are picked.

### 6. Dispatch Queue
- Outbound logistics queue with Order ID, Customer, Package container, Status (`Ready`, `Dispatched`, `Delayed`), and Dispatch Date.
- One-click **Mark as Dispatched** action.

### 7. Exceptions & Incidents
- Incident log with Exception ID, Order ID, Type (`Damaged Item`, `Missing Item`, `Insufficient Stock`, `Picking Error`), Description, and Status (`Open`, `Resolved`).
- **Resolve** button to close open incidents.

### 8. Analytics
- High-level KPIs: Total Orders, Completed Orders, Pending Orders, Low Stock Products, Fulfillment Rate (%).
- Visual summaries: Stock distribution by category and order distribution by priority.

---

## 💻 How to Run

### Option 1: Direct in Browser
Simply double-click `index.html` or open it in any web browser (Chrome, Edge, Firefox, Safari).

### Option 2: Local Python Server
Run the included python runner:
```bash
python start_server.py
```
Or with built-in python module:
```bash
python -m http.server 8080
```
Then visit [http://localhost:8080](http://localhost:8080).

---

## 🛠️ Architecture & Clean Code
- **Zero build step**: Works immediately on any machine with zero npm installations or build configurations.
- **Modular Component Structure**:
  - `js/store.js` – Reactive state store, mock dataset, and allocation engine.
  - `js/components/` – Reusable UI modules (`Sidebar.js`, `Header.js`, `MetricCard.js`, `StatusBadge.js`, `Modal.js`).
  - `js/pages/` – Domain pages (`Dashboard.js`, `Inventory.js`, `Orders.js`, `Picking.js`, `Dispatch.js`, `Exceptions.js`, `Analytics.js`).
  - `js/app.js` – Client-side router & event bus.
  - `css/styles.css` – Clean warehouse SaaS theme.
