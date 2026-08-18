// Dashboard Page Component
(function (window) {
  'use strict';

  function renderDashboard() {
    const store = window.SmartStockStore;
    const metrics = store.getMetrics();
    const alerts = store.getCriticalAlerts();

    // Metric Icons SVG
    const icons = {
      products: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
      orders: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
      lowStock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      pending: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      dispatch: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`
    };

    // Calculate percentage widths for order breakdown bar
    const total = metrics.totalOrders || 1;
    const pNew = (metrics.statusCounts.New / total) * 100;
    const pAlloc = (metrics.statusCounts.Allocated / total) * 100;
    const pPick = (metrics.statusCounts.Picking / total) * 100;
    const pPack = (metrics.statusCounts.Packed / total) * 100;
    const pDisp = (metrics.statusCounts.Dispatched / total) * 100;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Warehouse Dashboard</h1>
          <p class="page-subtitle">Real-time inventory levels, order flow, and critical alerts</p>
        </div>
        <div class="page-actions">
          <a href="#/inventory" class="btn btn-secondary btn-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
            Manage Stock
          </a>
          <a href="#/orders" class="btn btn-primary btn-sm">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/></svg>
            Process Orders
          </a>
        </div>
      </div>

      <!-- 5 Metric Cards -->
      <div class="cards-grid">
        ${window.MetricCard.render({
          title: 'Total Products',
          value: metrics.totalProducts,
          icon: icons.products,
          color: 'blue',
          subtext: 'Catalog SKUs tracked'
        })}
        ${window.MetricCard.render({
          title: 'Total Orders',
          value: metrics.totalOrders,
          icon: icons.orders,
          color: 'purple',
          subtext: 'Active pipeline'
        })}
        ${window.MetricCard.render({
          title: 'Low Stock Items',
          value: metrics.lowStockItems,
          icon: icons.lowStock,
          color: metrics.lowStockItems > 0 ? 'amber' : 'emerald',
          subtext: `${metrics.outOfStockItems} zero stock items`
        })}
        ${window.MetricCard.render({
          title: 'Pending Orders',
          value: metrics.pendingOrders,
          icon: icons.pending,
          color: 'blue',
          subtext: 'Awaiting completion'
        })}
        ${window.MetricCard.render({
          title: 'Orders Ready for Dispatch',
          value: metrics.ordersReadyForDispatch,
          icon: icons.dispatch,
          color: 'emerald',
          subtext: 'Staged in loading dock'
        })}
      </div>

      <!-- Dashboard Main Sections -->
      <div class="dashboard-sections">
        <!-- Critical Alerts Section -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:#ef4444; box-shadow: 0 0 6px #ef4444;"></span>
              Critical Alerts
            </h2>
            <span class="badge badge-out-of-stock">${alerts.length} Active</span>
          </div>

          <div class="critical-alerts-list">
            ${alerts.length === 0 ? `
              <div style="padding: 24px; text-align: center; color: var(--text-muted);">
                <p>No critical warehouse alerts at this time. All systems operational.</p>
              </div>
            ` : alerts.map(alert => `
              <div class="alert-item ${alert.type}">
                <div class="alert-icon">
                  ${alert.type === 'danger' ? '⚠️' : alert.type === 'warning' ? '⚡' : 'ℹ️'}
                </div>
                <div class="alert-content">
                  <div class="alert-title-row">
                    <span class="alert-title">${alert.title}</span>
                    <span class="badge ${alert.type === 'danger' ? 'badge-out-of-stock' : alert.type === 'warning' ? 'badge-low-stock' : 'badge-allocated'}">
                      ${alert.badge}
                    </span>
                  </div>
                  <div class="alert-desc">${alert.detail}</div>
                </div>
                <div>
                  <a href="#/${alert.targetPage}" class="alert-btn">Inspect &rarr;</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Order Status Summary Section -->
        <div class="card">
          <div class="card-header">
            <h2 class="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
              Order Status Summary
            </h2>
            <span style="font-size:12px; color:var(--text-muted);">Fulfillment: <strong>${metrics.fulfillmentRate}%</strong></span>
          </div>

          <p style="font-size:13px; color:var(--text-muted);">Pipeline distribution across fulfillment stages:</p>

          <!-- Visual Progress Bar -->
          <div class="status-progress-track" title="Order Flow Breakdown">
            <div class="progress-segment" style="width: ${pNew}%; background-color: #94a3b8;" title="New: ${metrics.statusCounts.New}"></div>
            <div class="progress-segment" style="width: ${pAlloc}%; background-color: #3b82f6;" title="Allocated: ${metrics.statusCounts.Allocated}"></div>
            <div class="progress-segment" style="width: ${pPick}%; background-color: #f59e0b;" title="Picking: ${metrics.statusCounts.Picking}"></div>
            <div class="progress-segment" style="width: ${pPack}%; background-color: #8b5cf6;" title="Packed: ${metrics.statusCounts.Packed}"></div>
            <div class="progress-segment" style="width: ${pDisp}%; background-color: #10b981;" title="Dispatched: ${metrics.statusCounts.Dispatched}"></div>
          </div>

          <!-- Status Counts Grid -->
          <div class="status-summary-grid">
            <div class="status-summary-box">
              <div class="status-summary-count" style="color:#64748b;">${metrics.statusCounts.New}</div>
              <div class="status-summary-label">New</div>
            </div>
            <div class="status-summary-box">
              <div class="status-summary-count" style="color:#2563eb;">${metrics.statusCounts.Allocated}</div>
              <div class="status-summary-label">Allocated</div>
            </div>
            <div class="status-summary-box">
              <div class="status-summary-count" style="color:#d97706;">${metrics.statusCounts.Picking}</div>
              <div class="status-summary-label">Picking</div>
            </div>
            <div class="status-summary-box">
              <div class="status-summary-count" style="color:#7c3aed;">${metrics.statusCounts.Packed}</div>
              <div class="status-summary-label">Packed</div>
            </div>
            <div class="status-summary-box">
              <div class="status-summary-count" style="color:#059669;">${metrics.statusCounts.Dispatched}</div>
              <div class="status-summary-label">Dispatched</div>
            </div>
          </div>

          <div style="margin-top: 20px; padding: 14px; background: #f8fafc; border-radius: 8px; border: 1px dashed var(--border-color); display: flex; align-items: center; justify-content: space-between;">
            <div>
              <div style="font-size:13px; font-weight:600;">Basic Inventory Allocation Engine</div>
              <div style="font-size:12px; color:var(--text-muted);">Orders can be auto-allocated with rule-based stock deduction.</div>
            </div>
            <a href="#/orders" class="btn btn-primary btn-sm">Run Allocation &rarr;</a>
          </div>
        </div>
      </div>
    `;
  }

  function initDashboard() {
    // Event listeners if any
  }

  window.DashboardPage = {
    render: renderDashboard,
    init: initDashboard
  };
})(window);
