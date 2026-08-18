// Dispatch Page Component
(function (window) {
  'use strict';

  function renderDispatch() {
    const store = window.SmartStockStore;
    const records = store.getDispatchRecords();

    const readyCount = records.filter(r => r.status === 'Ready').length;
    const dispatchedCount = records.filter(r => r.status === 'Dispatched').length;
    const delayedCount = records.filter(r => r.status === 'Delayed').length;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Dispatch & Outbound Logistics</h1>
          <p class="page-subtitle">Manage staged packages, schedule carrier pickups, and confirm outgoing dispatches</p>
        </div>
      </div>

      <!-- Quick Metrics -->
      <div class="cards-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom: 20px;">
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Ready for Carrier</span>
          <div class="metric-value" style="font-size: 22px; color: #2563eb;">${readyCount}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Dispatched Today</span>
          <div class="metric-value" style="font-size: 22px; color: #059669;">${dispatchedCount}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Delayed / Blocked</span>
          <div class="metric-value" style="font-size: 22px; color: #dc2626;">${delayedCount}</div>
        </div>
      </div>

      <!-- Dispatch Records Table -->
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Package Container</th>
                <th>Status</th>
                <th>Dispatch Date</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${records.length === 0 ? `
                <tr>
                  <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    No dispatch records currently queued.
                  </td>
                </tr>
              ` : records.map(rec => `
                <tr>
                  <td>
                    <span class="table-sku">${rec.orderId}</span>
                  </td>
                  <td><strong>${rec.customer}</strong></td>
                  <td>
                    <span style="font-family: monospace; font-size: 12.5px; background: #f8fafc; padding: 3px 6px; border-radius: 4px; border: 1px solid var(--border-color);">
                      📦 ${rec.package}
                    </span>
                  </td>
                  <td>${window.StatusBadge.render(rec.status)}</td>
                  <td><span style="color: var(--text-muted);">${rec.dispatchDate || 'Pending'}</span></td>
                  <td style="text-align: right;">
                    ${rec.status === 'Dispatched' ? `
                      <span style="font-size: 12px; color: #059669; font-weight: 600;">✓ Dispatched</span>
                    ` : rec.status === 'Delayed' ? `
                      <a href="#/orders" class="btn btn-secondary btn-sm" style="color:#b91c1c;">
                        Check Stock
                      </a>
                    ` : `
                      <button class="btn btn-primary btn-sm btn-mark-dispatched" data-order-id="${rec.orderId}">
                        Mark as Dispatched
                      </button>
                    `}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function initDispatch() {
    document.querySelectorAll('.btn-mark-dispatched').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const orderId = e.currentTarget.getAttribute('data-order-id');
        const res = window.SmartStockStore.markAsDispatched(orderId);
        if (res.success) {
          window.Toast.show(`Order ${orderId} marked as Dispatched!`, 'success');
          window.AppRouter.refreshCurrentPage();
        } else {
          window.Toast.show(res.message, 'danger');
        }
      });
    });
  }

  window.DispatchPage = {
    render: renderDispatch,
    init: initDispatch
  };
})(window);
