// Orders Page & Basic Inventory Allocation Component
(function (window) {
  'use strict';

  let currentSearch = '';
  let currentPriorityFilter = 'all';
  let currentStatusFilter = 'all';

  function renderOrders() {
    const store = window.SmartStockStore;
    const allOrders = store.getOrders();

    // Filter logic
    const filtered = allOrders.filter(o => {
      const matchesSearch = !currentSearch ||
        o.id.toLowerCase().includes(currentSearch.toLowerCase()) ||
        o.customer.toLowerCase().includes(currentSearch.toLowerCase()) ||
        o.items.some(i => i.name.toLowerCase().includes(currentSearch.toLowerCase()) || i.sku.toLowerCase().includes(currentSearch.toLowerCase()));

      const matchesPriority = currentPriorityFilter === 'all' ||
        o.priority.toLowerCase() === currentPriorityFilter.toLowerCase();

      const matchesStatus = currentStatusFilter === 'all' ||
        o.status.toLowerCase().replace(/\s+/g, '-') === currentStatusFilter.toLowerCase().replace(/\s+/g, '-');

      return matchesSearch && matchesPriority && matchesStatus;
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Order Processing & Fulfillment</h1>
          <p class="page-subtitle">Inspect orders, check stock levels, and execute inventory allocation rules</p>
        </div>
      </div>

      <!-- Filter and Search Bar -->
      <div class="filter-bar">
        <div class="filter-group">
          <div class="search-input-wrap">
            <span class="search-icon-inside">🔍</span>
            <input 
              type="text" 
              class="search-input" 
              id="orders-search" 
              placeholder="Search by Order ID, customer, SKU..." 
              value="${currentSearch}"
            />
          </div>

          <select class="select-filter" id="orders-priority-filter">
            <option value="all" ${currentPriorityFilter === 'all' ? 'selected' : ''}>All Priorities</option>
            <option value="High" ${currentPriorityFilter === 'High' ? 'selected' : ''}>High Priority</option>
            <option value="Medium" ${currentPriorityFilter === 'Medium' ? 'selected' : ''}>Medium Priority</option>
            <option value="Low" ${currentPriorityFilter === 'Low' ? 'selected' : ''}>Low Priority</option>
          </select>

          <select class="select-filter" id="orders-status-filter">
            <option value="all" ${currentStatusFilter === 'all' ? 'selected' : ''}>All Statuses (${allOrders.length})</option>
            <option value="New" ${currentStatusFilter === 'New' ? 'selected' : ''}>New</option>
            <option value="Allocated" ${currentStatusFilter === 'Allocated' ? 'selected' : ''}>Allocated</option>
            <option value="Picking" ${currentStatusFilter === 'Picking' ? 'selected' : ''}>Picking</option>
            <option value="Packed" ${currentStatusFilter === 'Packed' ? 'selected' : ''}>Packed</option>
            <option value="Dispatched" ${currentStatusFilter === 'Dispatched' ? 'selected' : ''}>Dispatched</option>
          </select>
        </div>

        <div style="font-size: 13px; color: var(--text-muted);">
          Showing <strong>${filtered.length}</strong> of <strong>${allOrders.length}</strong> orders
        </div>
      </div>

      <!-- Orders Table -->
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items Ordered</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Date</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `
                <tr>
                  <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    No orders match your filter criteria.
                  </td>
                </tr>
              ` : filtered.map(order => {
                const totalQty = order.items.reduce((sum, it) => sum + it.requiredQty, 0);
                const itemsSummary = order.items.map(it => `${it.name} (x${it.requiredQty})`).join(', ');

                return `
                  <tr>
                    <td><strong>${order.id}</strong></td>
                    <td><strong>${order.customer}</strong></td>
                    <td>
                      <div style="max-width: 260px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${itemsSummary}">
                        ${itemsSummary}
                      </div>
                      <small style="color: var(--text-muted);">${order.items.length} line item(s), ${totalQty} units</small>
                    </td>
                    <td>${window.StatusBadge.renderPriority(order.priority)}</td>
                    <td>${window.StatusBadge.render(order.status)}</td>
                    <td><span style="color: var(--text-muted);">${order.date}</span></td>
                    <td style="text-align: right;">
                      <button class="btn btn-primary btn-sm btn-view-order" data-order-id="${order.id}">
                        View & Allocate
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function initOrders() {
    const searchInput = document.getElementById('orders-search');
    const prioritySelect = document.getElementById('orders-priority-filter');
    const statusSelect = document.getElementById('orders-status-filter');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        window.AppRouter.refreshCurrentPage();
      });
    }

    if (prioritySelect) {
      prioritySelect.addEventListener('change', (e) => {
        currentPriorityFilter = e.target.value;
        window.AppRouter.refreshCurrentPage();
      });
    }

    if (statusSelect) {
      statusSelect.addEventListener('change', (e) => {
        currentStatusFilter = e.target.value;
        window.AppRouter.refreshCurrentPage();
      });
    }

    document.querySelectorAll('.btn-view-order').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const orderId = e.currentTarget.getAttribute('data-order-id');
        openOrderModal(orderId);
      });
    });
  }

  // --- Core Requirement 5: Basic Inventory Allocation View & Execution ---
  function openOrderModal(orderId) {
    const store = window.SmartStockStore;
    const order = store.getOrder(orderId);
    if (!order) return;

    function renderModalContent() {
      // Refresh order and product records
      const freshOrder = store.getOrder(orderId);
      
      const lineItemsHtml = freshOrder.items.map(item => {
        const product = store.getProduct(item.sku);
        const availableStock = product ? product.stock : 0;
        const req = item.requiredQty;
        const alloc = item.allocatedQty !== undefined ? item.allocatedQty : (freshOrder.status === 'Allocated' ? req : 0);
        
        let allocStatus = item.allocationStatus;
        if (!allocStatus) {
          if (freshOrder.status === 'Allocated' || freshOrder.status === 'Picking' || freshOrder.status === 'Packed' || freshOrder.status === 'Dispatched') {
            allocStatus = 'Allocated';
          } else if (availableStock >= req) {
            allocStatus = 'Available for Allocation';
          } else if (availableStock > 0) {
            allocStatus = 'Partially Available';
          } else {
            allocStatus = 'Out of Stock';
          }
        }

        let messageClass = 'success';
        let msg = `Required: ${req} | Available: ${availableStock} | Allocated: ${alloc} | Status: ${allocStatus}`;

        if (allocStatus === 'Partially Allocated' || allocStatus === 'Partially Available') {
          messageClass = 'partial';
        } else if (allocStatus === 'Out of Stock') {
          messageClass = 'out';
        }

        return `
          <div class="allocation-item-row">
            <div class="allocation-item-header">
              <span>${item.name} <span class="table-sku">${item.sku}</span></span>
              <span>${window.StatusBadge.render(allocStatus)}</span>
            </div>

            <div class="allocation-item-metrics">
              <div>Required Qty: <strong>${req}</strong></div>
              <div>Available Stock: <strong>${availableStock}</strong></div>
              <div>Allocated Qty: <strong>${alloc}</strong></div>
              <div>Bin Location: <strong>${product ? product.location : 'N/A'}</strong></div>
            </div>

            <div class="allocation-message ${messageClass}">
              ${msg}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div>
          <!-- Order Metadata Header -->
          <div class="allocation-summary-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <div>
                <span style="font-size:16px; font-weight:700; color:var(--text-main);">${freshOrder.id}</span>
                <span style="margin-left:8px;">${window.StatusBadge.renderPriority(freshOrder.priority)}</span>
              </div>
              <div>
                ${window.StatusBadge.render(freshOrder.status)}
              </div>
            </div>
            <div style="font-size:13px; color:var(--text-muted);">
              Customer: <strong>${freshOrder.customer}</strong> &bull; Date: <strong>${freshOrder.date}</strong>
            </div>
          </div>

          <!-- Allocation Decision Rule Explainer -->
          <div class="allocation-rule-box">
            <strong>⚡ Basic Allocation Rule:</strong><br/>
            &bull; IF available stock &ge; required quantity &rarr; <strong>Allocate full quantity</strong><br/>
            &bull; ELSE &rarr; <strong>Allocate available quantity &amp; mark order as Partially Allocated</strong>
          </div>

          <h4 style="font-size:14px; font-weight:700; margin-bottom:12px;">Order Items &amp; Stock Availability:</h4>
          <div>
            ${lineItemsHtml}
          </div>
        </div>
      `;
    }

    const footer = `
      <button type="button" class="btn btn-secondary" onclick="window.Modal.close()">Close</button>
      <button type="button" class="btn btn-primary" id="btn-run-allocation" ${order.status === 'Dispatched' ? 'disabled' : ''}>
        ⚡ Run Inventory Allocation
      </button>
    `;

    window.Modal.open({
      title: `Order Details & Inventory Allocation - ${order.id}`,
      contentHtml: renderModalContent(),
      footerHtml: footer,
      size: 'large',
      onOpen: (modalEl) => {
        const btnAllocate = modalEl.querySelector('#btn-run-allocation');
        if (btnAllocate) {
          btnAllocate.addEventListener('click', () => {
            const allocResult = window.SmartStockStore.allocateOrder(orderId);
            if (allocResult.success) {
              window.Toast.show(`Allocation completed: ${allocResult.orderStatus}`, 'success');
              // Update modal body content live
              const bodyContainer = modalEl.querySelector('#modal-body-container');
              if (bodyContainer) {
                bodyContainer.innerHTML = renderModalContent();
              }
              window.AppRouter.refreshCurrentPage();
            } else {
              window.Toast.show(allocResult.message, 'danger');
            }
          });
        }
      }
    });
  }

  window.OrdersPage = {
    render: renderOrders,
    init: initOrders,
    openOrderModal: openOrderModal
  };
})(window);
