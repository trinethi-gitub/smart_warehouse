// Analytics Page Component
(function (window) {
  'use strict';

  function renderAnalytics() {
    const store = window.SmartStockStore;
    const metrics = store.getMetrics();
    const products = store.getProducts();
    const orders = store.getOrders();

    // Category stock distribution
    const categoryMap = {};
    products.forEach(p => {
      categoryMap[p.category] = (categoryMap[p.category] || 0) + p.stock;
    });

    const categories = Object.keys(categoryMap);
    const maxCategoryStock = Math.max(...Object.values(categoryMap), 1);

    // Priority counts
    const priorityCounts = {
      High: orders.filter(o => o.priority === 'High').length,
      Medium: orders.filter(o => o.priority === 'Medium').length,
      Low: orders.filter(o => o.priority === 'Low').length
    };

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Warehouse Performance Analytics</h1>
          <p class="page-subtitle">Visual summaries of fulfillment efficiency, stock distribution, and pipeline health</p>
        </div>
      </div>

      <!-- Core 5 Metrics as specified -->
      <div class="kpi-stat-grid">
        <div class="kpi-stat-box">
          <div class="kpi-title">Total Orders</div>
          <div class="kpi-num">${metrics.totalOrders}</div>
          <small style="color:var(--text-muted);">Lifetime order volume</small>
        </div>

        <div class="kpi-stat-box">
          <div class="kpi-title">Completed Orders</div>
          <div class="kpi-num" style="color: #059669;">${metrics.completedOrders}</div>
          <small style="color:var(--text-muted);">Dispatched successfully</small>
        </div>

        <div class="kpi-stat-box">
          <div class="kpi-title">Pending Orders</div>
          <div class="kpi-num" style="color: #2563eb;">${metrics.pendingOrders}</div>
          <small style="color:var(--text-muted);">In fulfillment queue</small>
        </div>

        <div class="kpi-stat-box">
          <div class="kpi-title">Low Stock Products</div>
          <div class="kpi-num" style="color: #dc2626;">${metrics.lowStockItems}</div>
          <small style="color:var(--text-muted);">${metrics.outOfStockItems} out of stock</small>
        </div>

        <div class="kpi-stat-box" style="background: #eff6ff; border-color: #bfdbfe;">
          <div class="kpi-title" style="color: #1e40af;">Fulfillment Rate</div>
          <div class="kpi-num" style="color: #1d4ed8;">${metrics.fulfillmentRate}%</div>
          <small style="color: #3b82f6;">Completed vs Total</small>
        </div>
      </div>

      <!-- Visual Summaries Grid -->
      <div class="dashboard-sections">
        <!-- Stock Volume by Category -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
              Available Stock by Category
            </h3>
          </div>

          <div style="margin-top: 12px;">
            ${categories.map(cat => {
              const stock = categoryMap[cat];
              const pct = Math.round((stock / maxCategoryStock) * 100);
              return `
                <div class="chart-bar-row">
                  <div class="chart-bar-label">${cat}</div>
                  <div class="chart-bar-wrapper">
                    <div class="chart-bar-fill" style="width: ${pct}%; background: #3b82f6;"></div>
                  </div>
                  <div class="chart-bar-value">${stock}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Order Pipeline by Priority & Stage -->
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V10"/><path d="M18 20V4"/><path d="M6 20v-4"/></svg>
              Order Priority Distribution
            </h3>
          </div>

          <div style="margin-top: 12px;">
            <div class="chart-bar-row">
              <div class="chart-bar-label" style="color: #b91c1c; font-weight: 600;">● High Priority</div>
              <div class="chart-bar-wrapper">
                <div class="chart-bar-fill" style="width: ${(priorityCounts.High / (orders.length || 1)) * 100}%; background: #ef4444;"></div>
              </div>
              <div class="chart-bar-value">${priorityCounts.High}</div>
            </div>

            <div class="chart-bar-row">
              <div class="chart-bar-label" style="color: #d97706; font-weight: 600;">● Medium Priority</div>
              <div class="chart-bar-wrapper">
                <div class="chart-bar-fill" style="width: ${(priorityCounts.Medium / (orders.length || 1)) * 100}%; background: #f59e0b;"></div>
              </div>
              <div class="chart-bar-value">${priorityCounts.Medium}</div>
            </div>

            <div class="chart-bar-row">
              <div class="chart-bar-label" style="color: #059669; font-weight: 600;">● Low Priority</div>
              <div class="chart-bar-wrapper">
                <div class="chart-bar-fill" style="width: ${(priorityCounts.Low / (orders.length || 1)) * 100}%; background: #10b981;"></div>
              </div>
              <div class="chart-bar-value">${priorityCounts.Low}</div>
            </div>
          </div>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 1px solid var(--border-color);">
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:600; margin-bottom: 8px;">
              <span>Warehouse Stock Health Index:</span>
              <span style="color:${metrics.outOfStockItems > 0 ? '#b91c1c' : '#059669'};">
                ${Math.round(((products.length - metrics.lowStockItems) / (products.length || 1)) * 100)}% Optimal
              </span>
            </div>
            <div style="font-size:12px; color:var(--text-muted);">
              Calculated based on ratio of in-stock items above reorder thresholds vs low/out-of-stock items.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function initAnalytics() {
    //
  }

  window.AnalyticsPage = {
    render: renderAnalytics,
    init: initAnalytics
  };
})(window);
