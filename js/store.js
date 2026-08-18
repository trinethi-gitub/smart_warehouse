// SmartStock - Central Data Store & Business Logic

(function (window) {
  'use strict';

  const STORAGE_KEY = 'smartstock_wms_data_v1';

  const INITIAL_PRODUCTS = [
    { sku: 'WMS-001', name: 'Wireless Mouse Ergonomic', category: 'Peripherals', location: 'A-12-01', stock: 4, reorderLevel: 15, unitPrice: 24.99 },
    { sku: 'USB-HUB-04', name: '7-Port USB 3.0 Hub', category: 'Accessories', location: 'B-04-02', stock: 0, reorderLevel: 10, unitPrice: 19.50 },
    { sku: 'KB-MECH-09', name: 'Mechanical Keyboard RGB', category: 'Peripherals', location: 'A-14-03', stock: 45, reorderLevel: 10, unitPrice: 79.99 },
    { sku: 'MON-27-4K', name: '27-inch 4K UHD Monitor', category: 'Displays', location: 'C-01-01', stock: 18, reorderLevel: 5, unitPrice: 289.00 },
    { sku: 'CAB-HD-02', name: 'Ultra High-Speed HDMI Cable (2m)', category: 'Cables', location: 'B-08-01', stock: 85, reorderLevel: 20, unitPrice: 12.00 },
    { sku: 'HD-EXT-1T', name: '1TB Portable External SSD', category: 'Storage', location: 'A-03-04', stock: 6, reorderLevel: 12, unitPrice: 89.95 },
    { sku: 'HD-EXT-2T', name: '2TB Rugged External HDD', category: 'Storage', location: 'A-03-05', stock: 22, reorderLevel: 8, unitPrice: 65.00 },
    { sku: 'HEAD-ANC-7', name: 'Wireless Noise-Cancelling Headphones', category: 'Audio', location: 'C-05-02', stock: 31, reorderLevel: 10, unitPrice: 119.00 },
    { sku: 'WEBCAM-1080', name: 'HD Pro 1080p Stream Webcam', category: 'Peripherals', location: 'B-02-03', stock: 3, reorderLevel: 10, unitPrice: 45.00 },
    { sku: 'CHG-65W-GAN', name: '65W GaN Fast Charger Multi-Port', category: 'Power', location: 'B-10-01', stock: 60, reorderLevel: 15, unitPrice: 34.50 }
  ];

  const INITIAL_ORDERS = [
    {
      id: 'ORD-1001',
      customer: 'TechCorp Solutions',
      items: [
        { sku: 'KB-MECH-09', name: 'Mechanical Keyboard RGB', requiredQty: 5, allocatedQty: 5 }
      ],
      priority: 'High',
      status: 'Allocated',
      date: '2026-08-15'
    },
    {
      id: 'ORD-1002',
      customer: 'Apex Logistics',
      items: [
        { sku: 'CAB-HD-02', name: 'Ultra High-Speed HDMI Cable (2m)', requiredQty: 10, allocatedQty: 10 },
        { sku: 'CHG-65W-GAN', name: '65W GaN Fast Charger Multi-Port', requiredQty: 5, allocatedQty: 5 }
      ],
      priority: 'Medium',
      status: 'Picking',
      date: '2026-08-15'
    },
    {
      id: 'ORD-1003',
      customer: 'Metro Systems Inc',
      items: [
        { sku: 'MON-27-4K', name: '27-inch 4K UHD Monitor', requiredQty: 2, allocatedQty: 2 }
      ],
      priority: 'Low',
      status: 'Packed',
      date: '2026-08-16'
    },
    {
      id: 'ORD-1004',
      customer: 'Global Trade Logistics',
      items: [
        { sku: 'HEAD-ANC-7', name: 'Wireless Noise-Cancelling Headphones', requiredQty: 4, allocatedQty: 4 }
      ],
      priority: 'Medium',
      status: 'Dispatched',
      date: '2026-08-16'
    },
    {
      id: 'ORD-1005',
      customer: 'CyberDyne Labs',
      items: [
        { sku: 'USB-HUB-04', name: '7-Port USB 3.0 Hub', requiredQty: 8, allocatedQty: 0 }
      ],
      priority: 'High',
      status: 'New',
      date: '2026-08-17'
    },
    {
      id: 'ORD-1006',
      customer: 'Swift Retailers',
      items: [
        { sku: 'WMS-001', name: 'Wireless Mouse Ergonomic', requiredQty: 10, allocatedQty: 0 }
      ],
      priority: 'High',
      status: 'New',
      date: '2026-08-17'
    },
    {
      id: 'ORD-1007',
      customer: 'Nexus Cloud Hub',
      items: [
        { sku: 'HD-EXT-1T', name: '1TB Portable External SSD', requiredQty: 4, allocatedQty: 0 }
      ],
      priority: 'Medium',
      status: 'New',
      date: '2026-08-17'
    },
    {
      id: 'ORD-1008',
      customer: 'Vantage Healthware',
      items: [
        { sku: 'WEBCAM-1080', name: 'HD Pro 1080p Stream Webcam', requiredQty: 2, allocatedQty: 0 }
      ],
      priority: 'Low',
      status: 'New',
      date: '2026-08-18'
    },
    {
      id: 'ORD-1009',
      customer: 'Horizon Digital',
      items: [
        { sku: 'HD-EXT-2T', name: '2TB Rugged External HDD', requiredQty: 3, allocatedQty: 3 }
      ],
      priority: 'Medium',
      status: 'Packed',
      date: '2026-08-18'
    },
    {
      id: 'ORD-1010',
      customer: 'Omnitech Distribution',
      items: [
        { sku: 'CHG-65W-GAN', name: '65W GaN Fast Charger Multi-Port', requiredQty: 12, allocatedQty: 0 }
      ],
      priority: 'High',
      status: 'New',
      date: '2026-08-18'
    }
  ];

  const INITIAL_PICKING = [
    { id: 'PCK-801', orderId: 'ORD-1002', product: 'Ultra High-Speed HDMI Cable (2m)', quantity: 10, picker: 'Dave Miller', status: 'Picking' },
    { id: 'PCK-802', orderId: 'ORD-1002', product: '65W GaN Fast Charger Multi-Port', quantity: 5, picker: 'Dave Miller', status: 'Pending' },
    { id: 'PCK-803', orderId: 'ORD-1001', product: 'Mechanical Keyboard RGB', quantity: 5, picker: 'Sarah Jenkins', status: 'Completed' },
    { id: 'PCK-804', orderId: 'ORD-1003', product: '27-inch 4K UHD Monitor', quantity: 2, picker: 'Mike Tyson', status: 'Completed' },
    { id: 'PCK-805', orderId: 'ORD-1009', product: '2TB Rugged External HDD', quantity: 3, picker: 'Sarah Jenkins', status: 'Completed' }
  ];

  const INITIAL_DISPATCH = [
    { orderId: 'ORD-1003', customer: 'Metro Systems Inc', package: 'PKG-BOX-L (#2 items)', status: 'Ready', dispatchDate: '2026-08-18' },
    { orderId: 'ORD-1009', customer: 'Horizon Digital', package: 'PKG-BOX-M (#3 items)', status: 'Ready', dispatchDate: '2026-08-18' },
    { orderId: 'ORD-1004', customer: 'Global Trade Logistics', package: 'PKG-BOX-S (#4 items)', status: 'Dispatched', dispatchDate: '2026-08-16' },
    { orderId: 'ORD-1005', customer: 'CyberDyne Labs', package: 'PKG-BOX-M (Awaiting stock)', status: 'Delayed', dispatchDate: '2026-08-17' }
  ];

  const INITIAL_EXCEPTIONS = [
    { id: 'EXC-501', orderId: 'ORD-1005', type: 'Insufficient Stock', description: 'Required 8 units of USB-HUB-04 but available stock is 0. Order backlogged.', status: 'Open' },
    { id: 'EXC-502', orderId: 'ORD-1006', type: 'Insufficient Stock', description: 'Requested 10 units of WMS-001, only 4 units available in Bin A-12-01.', status: 'Open' },
    { id: 'EXC-503', orderId: 'ORD-1002', type: 'Damaged Item', description: '1 HDMI cable package crushed during rack retrieval. Replaced from reserve.', status: 'Resolved' },
    { id: 'EXC-504', orderId: 'ORD-1001', type: 'Picking Error', description: 'Picker initially scanned ANSI layout instead of ISO. Corrected before staging.', status: 'Resolved' }
  ];

  class Store {
    constructor() {
      this.listeners = [];
      this.load();
    }

    load() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          this.products = parsed.products || INITIAL_PRODUCTS;
          this.orders = parsed.orders || INITIAL_ORDERS;
          this.picking = parsed.picking || INITIAL_PICKING;
          this.dispatch = parsed.dispatch || INITIAL_DISPATCH;
          this.exceptions = parsed.exceptions || INITIAL_EXCEPTIONS;
          return;
        }
      } catch (e) {
        console.warn('Could not load from localStorage, initializing defaults', e);
      }
      this.resetToDefaults(false);
    }

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          products: this.products,
          orders: this.orders,
          picking: this.picking,
          dispatch: this.dispatch,
          exceptions: this.exceptions
        }));
      } catch (e) {
        console.error('Save error', e);
      }
      this.notify();
    }

    resetToDefaults(notify = true) {
      this.products = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
      this.orders = JSON.parse(JSON.stringify(INITIAL_ORDERS));
      this.picking = JSON.parse(JSON.stringify(INITIAL_PICKING));
      this.dispatch = JSON.parse(JSON.stringify(INITIAL_DISPATCH));
      this.exceptions = JSON.parse(JSON.stringify(INITIAL_EXCEPTIONS));
      if (notify) {
        this.save();
      }
    }

    subscribe(listener) {
      this.listeners.push(listener);
      return () => {
        this.listeners = this.listeners.filter(l => l !== listener);
      };
    }

    notify() {
      this.listeners.forEach(fn => {
        try {
          fn(this);
        } catch (err) {
          console.error('Listener error', err);
        }
      });
    }

    // --- Product Methods ---
    getProductStatus(product) {
      if (product.stock <= 0) return 'Out of Stock';
      if (product.stock <= product.reorderLevel) return 'Low Stock';
      return 'In Stock';
    }

    getProducts() {
      return this.products.map(p => ({
        ...p,
        status: this.getProductStatus(p)
      }));
    }

    getProduct(sku) {
      const p = this.products.find(item => item.sku === sku);
      if (!p) return null;
      return {
        ...p,
        status: this.getProductStatus(p)
      };
    }

    addProduct(productData) {
      const existing = this.products.find(p => p.sku.toUpperCase() === productData.sku.trim().toUpperCase());
      if (existing) {
        return { success: false, message: `Product with SKU ${productData.sku} already exists.` };
      }
      const newProduct = {
        sku: productData.sku.trim().toUpperCase(),
        name: productData.name.trim(),
        category: productData.category.trim() || 'General',
        location: productData.location.trim() || 'A-01-01',
        stock: parseInt(productData.stock, 10) || 0,
        reorderLevel: parseInt(productData.reorderLevel, 10) || 10,
        unitPrice: parseFloat(productData.unitPrice) || 0
      };
      this.products.push(newProduct);
      this.save();
      return { success: true, product: newProduct };
    }

    updateProduct(sku, updatedFields) {
      const index = this.products.findIndex(p => p.sku === sku);
      if (index === -1) return { success: false, message: 'Product not found' };

      this.products[index] = {
        ...this.products[index],
        name: updatedFields.name !== undefined ? updatedFields.name.trim() : this.products[index].name,
        category: updatedFields.category !== undefined ? updatedFields.category.trim() : this.products[index].category,
        location: updatedFields.location !== undefined ? updatedFields.location.trim() : this.products[index].location,
        stock: updatedFields.stock !== undefined ? parseInt(updatedFields.stock, 10) : this.products[index].stock,
        reorderLevel: updatedFields.reorderLevel !== undefined ? parseInt(updatedFields.reorderLevel, 10) : this.products[index].reorderLevel
      };
      this.save();
      return { success: true, product: this.products[index] };
    }

    // --- Order Methods ---
    getOrders() {
      return [...this.orders];
    }

    getOrder(orderId) {
      return this.orders.find(o => o.id === orderId) || null;
    }

    // --- Core Feature: Basic Inventory Allocation ---
    allocateOrder(orderId) {
      const order = this.orders.find(o => o.id === orderId);
      if (!order) return { success: false, message: 'Order not found' };

      if (order.status === 'Dispatched') {
        return { success: false, message: 'Order is already dispatched.' };
      }

      const results = [];
      let allFullyAllocated = true;
      let anyAllocated = false;

      order.items.forEach(item => {
        const product = this.products.find(p => p.sku === item.sku);
        const reqQty = item.requiredQty;
        const availableStock = product ? product.stock : 0;
        
        let allocatedThisTime = 0;
        let allocationStatus = 'Unallocated';
        let explanation = '';

        if (availableStock >= reqQty) {
          // Rule 1: Full allocation
          allocatedThisTime = reqQty;
          if (product) product.stock -= reqQty;
          allocationStatus = 'Allocated';
          explanation = `Required: ${reqQty} | Available: ${availableStock} | Allocated: ${allocatedThisTime} (Full allocation)`;
          anyAllocated = true;
        } else if (availableStock > 0) {
          // Rule 2: Partial allocation
          allocatedThisTime = availableStock;
          if (product) product.stock = 0;
          allocationStatus = 'Partially Allocated';
          explanation = `Required: ${reqQty} | Available: ${availableStock} | Allocated: ${allocatedThisTime} (Partially Allocated - Short by ${reqQty - availableStock})`;
          allFullyAllocated = false;
          anyAllocated = true;
        } else {
          // Rule 3: Zero stock
          allocatedThisTime = 0;
          allocationStatus = 'Out of Stock';
          explanation = `Required: ${reqQty} | Available: 0 | Allocated: 0 (Out of Stock)`;
          allFullyAllocated = false;
        }

        item.allocatedQty = allocatedThisTime;
        item.allocationStatus = allocationStatus;
        item.explanation = explanation;

        results.push({
          sku: item.sku,
          name: item.name,
          requiredQty: reqQty,
          availableQty: availableStock,
          allocatedQty: allocatedThisTime,
          status: allocationStatus,
          explanation: explanation
        });
      });

      // Update Order Status based on rules
      if (allFullyAllocated && anyAllocated) {
        order.status = 'Allocated';
        
        // Auto-generate picking task if not exists
        const existingPick = this.picking.find(p => p.orderId === order.id);
        if (!existingPick) {
          order.items.forEach(it => {
            if (it.allocatedQty > 0) {
              const pickId = `PCK-${Math.floor(800 + Math.random() * 199)}`;
              this.picking.push({
                id: pickId,
                orderId: order.id,
                product: it.name,
                quantity: it.allocatedQty,
                picker: 'Alex Carter',
                status: 'Pending'
              });
            }
          });
        }
      } else if (anyAllocated) {
        order.status = 'Partially Allocated';
        // Add exception record for shortage
        this.addException({
          orderId: order.id,
          type: 'Insufficient Stock',
          description: `Order ${order.id} partially allocated due to stock shortages.`,
          status: 'Open'
        });
      } else {
        order.status = 'New';
        this.addException({
          orderId: order.id,
          type: 'Insufficient Stock',
          description: `Order ${order.id} allocation failed. All requested items are out of stock.`,
          status: 'Open'
        });
      }

      this.save();
      return {
        success: true,
        orderStatus: order.status,
        results: results,
        summary: allFullyAllocated ? 'All requested items successfully allocated!' : 'Order partially allocated due to stock constraints.'
      };
    }

    // --- Picking Methods ---
    getPickingTasks() {
      return [...this.picking];
    }

    completePickingTask(pickId) {
      const task = this.picking.find(p => p.id === pickId);
      if (!task) return { success: false, message: 'Task not found' };

      task.status = 'Completed';

      // Check if all picking tasks for this order are completed
      const orderPicks = this.picking.filter(p => p.orderId === task.orderId);
      const allDone = orderPicks.every(p => p.status === 'Completed');

      if (allDone) {
        const order = this.orders.find(o => o.id === task.orderId);
        if (order && order.status !== 'Dispatched') {
          order.status = 'Packed';

          // Ensure entry exists in Dispatch list
          const existingDisp = this.dispatch.find(d => d.orderId === order.id);
          if (!existingDisp) {
            this.dispatch.push({
              orderId: order.id,
              customer: order.customer,
              package: `PKG-BOX-M (#${order.items.reduce((acc, it) => acc + (it.allocatedQty || it.requiredQty), 0)} items)`,
              status: 'Ready',
              dispatchDate: new Date().toISOString().split('T')[0]
            });
          } else if (existingDisp.status === 'Delayed') {
            existingDisp.status = 'Ready';
          }
        }
      } else {
        const order = this.orders.find(o => o.id === task.orderId);
        if (order && order.status === 'Allocated') {
          order.status = 'Picking';
        }
      }

      this.save();
      return { success: true, task };
    }

    // --- Dispatch Methods ---
    getDispatchRecords() {
      return [...this.dispatch];
    }

    markAsDispatched(orderId) {
      const rec = this.dispatch.find(d => d.orderId === orderId);
      if (!rec) return { success: false, message: 'Dispatch record not found' };

      rec.status = 'Dispatched';
      rec.dispatchDate = new Date().toISOString().split('T')[0];

      const order = this.orders.find(o => o.id === orderId);
      if (order) {
        order.status = 'Dispatched';
      }

      this.save();
      return { success: true, record: rec };
    }

    // --- Exceptions Methods ---
    getExceptions() {
      return [...this.exceptions];
    }

    addException({ orderId, type, description, status = 'Open' }) {
      const existing = this.exceptions.find(e => e.orderId === orderId && e.type === type && e.status === 'Open');
      if (existing) return existing;

      const excId = `EXC-${Math.floor(500 + Math.random() * 499)}`;
      const newExc = {
        id: excId,
        orderId,
        type,
        description,
        status
      };
      this.exceptions.unshift(newExc);
      return newExc;
    }

    resolveException(exceptionId) {
      const exc = this.exceptions.find(e => e.id === exceptionId);
      if (!exc) return { success: false, message: 'Exception not found' };

      exc.status = 'Resolved';
      this.save();
      return { success: true, exception: exc };
    }

    // --- Dashboard & Analytics Metrics ---
    getMetrics() {
      const products = this.getProducts();
      const orders = this.getOrders();
      const dispatch = this.getDispatchRecords();

      const totalProducts = products.length;
      const totalOrders = orders.length;
      
      const lowStockItems = products.filter(p => p.status === 'Low Stock' || p.status === 'Out of Stock').length;
      const outOfStockItems = products.filter(p => p.status === 'Out of Stock').length;
      
      const pendingOrders = orders.filter(o => ['New', 'Partially Allocated', 'Allocated', 'Picking'].includes(o.status)).length;
      const completedOrders = orders.filter(o => o.status === 'Dispatched').length;
      const readyForDispatch = orders.filter(o => o.status === 'Packed' || dispatch.some(d => d.orderId === o.id && d.status === 'Ready')).length;

      const fulfillmentRate = totalOrders > 0 
        ? Math.round((completedOrders / totalOrders) * 100) 
        : 0;

      // Status breakdown
      const statusCounts = {
        New: orders.filter(o => o.status === 'New').length,
        Allocated: orders.filter(o => o.status === 'Allocated' || o.status === 'Partially Allocated').length,
        Picking: orders.filter(o => o.status === 'Picking').length,
        Packed: orders.filter(o => o.status === 'Packed').length,
        Dispatched: completedOrders
      };

      return {
        totalProducts,
        totalOrders,
        lowStockItems,
        outOfStockItems,
        pendingOrders,
        completedOrders,
        ordersReadyForDispatch: readyForDispatch,
        fulfillmentRate,
        statusCounts
      };
    }

    getCriticalAlerts() {
      const alerts = [];
      const products = this.getProducts();
      const orders = this.getOrders();
      const dispatch = this.getDispatchRecords();

      // Check Out of Stock
      products.filter(p => p.stock === 0).forEach(p => {
        alerts.push({
          id: `alert-out-${p.sku}`,
          type: 'danger',
          badge: 'Out of Stock',
          title: `Out of stock: ${p.name}`,
          detail: `SKU: ${p.sku} | Location: ${p.location} | Available: 0 units`,
          targetPage: 'inventory',
          sku: p.sku
        });
      });

      // Check Low Stock
      products.filter(p => p.stock > 0 && p.stock <= p.reorderLevel).forEach(p => {
        alerts.push({
          id: `alert-low-${p.sku}`,
          type: 'warning',
          badge: 'Low Stock',
          title: `Low stock: ${p.name}`,
          detail: `SKU: ${p.sku} | Stock: ${p.stock} (Threshold: ${p.reorderLevel})`,
          targetPage: 'inventory',
          sku: p.sku
        });
      });

      // Check Delayed Orders
      dispatch.filter(d => d.status === 'Delayed').forEach(d => {
        alerts.push({
          id: `alert-delay-${d.orderId}`,
          type: 'danger',
          badge: 'Delayed Order',
          title: `Delayed order: ${d.orderId}`,
          detail: `Customer: ${d.customer} | Reason: Awaiting stock replenishment`,
          targetPage: 'dispatch',
          orderId: d.orderId
        });
      });

      // Check Open Exceptions
      this.exceptions.filter(e => e.status === 'Open').slice(0, 3).forEach(e => {
        alerts.push({
          id: `alert-exc-${e.id}`,
          type: 'info',
          badge: e.type,
          title: `Exception: ${e.id} (${e.orderId})`,
          detail: e.description,
          targetPage: 'exceptions',
          excId: e.id
        });
      });

      return alerts;
    }
  }

  // Expose global singleton
  window.SmartStockStore = new Store();
})(window);
