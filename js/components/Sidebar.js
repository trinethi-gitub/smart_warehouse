// Reusable Sidebar Component
(function (window) {
  'use strict';

  const ICONS = {
    dashboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
    inventory: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    orders: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    picking: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    dispatch: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
    exceptions: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    analytics: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`
  };

  function renderSidebar(activePage) {
    const store = window.SmartStockStore;
    const metrics = store ? store.getMetrics() : { lowStockItems: 0, pendingOrders: 0 };
    const exceptions = store ? store.getExceptions().filter(e => e.status === 'Open').length : 0;
    const readyDispatch = store ? store.getDispatchRecords().filter(d => d.status === 'Ready').length : 0;

    const navItems = [
      { id: 'dashboard', label: 'Dashboard', icon: ICONS.dashboard },
      { id: 'inventory', label: 'Inventory', icon: ICONS.inventory, badge: metrics.lowStockItems > 0 ? metrics.lowStockItems : null, badgeClass: 'alert' },
      { id: 'orders', label: 'Orders', icon: ICONS.orders, badge: metrics.pendingOrders > 0 ? metrics.pendingOrders : null },
      { id: 'picking', label: 'Picking', icon: ICONS.picking },
      { id: 'dispatch', label: 'Dispatch', icon: ICONS.dispatch, badge: readyDispatch > 0 ? readyDispatch : null },
      { id: 'exceptions', label: 'Exceptions', icon: ICONS.exceptions, badge: exceptions > 0 ? exceptions : null, badgeClass: 'alert' },
      { id: 'analytics', label: 'Analytics', icon: ICONS.analytics }
    ];

    return `
      <aside class="sidebar" id="app-sidebar">
        <div class="sidebar-header">
          <div class="brand-logo-icon">SS</div>
          <div>
            <div class="brand-name">SmartStock</div>
          </div>
          <span class="brand-badge">WMS v1.0</span>
        </div>

        <div class="sidebar-nav">
          <div class="nav-section-title">Operations Menu</div>
          ${navItems.map(item => `
            <a href="#/${item.id}" class="nav-item ${activePage === item.id ? 'active' : ''}" data-page="${item.id}">
              <span class="nav-icon">${item.icon}</span>
              <span>${item.label}</span>
              ${item.badge ? `<span class="nav-count ${item.badgeClass || ''}">${item.badge}</span>` : ''}
            </a>
          `).join('')}
        </div>

        <div class="sidebar-footer">
          <div class="warehouse-info">
            <span class="wh-name">Warehouse Hub 01</span>
            <span class="wh-status"><span class="status-dot"></span> System Live</span>
          </div>
        </div>
      </aside>
    `;
  }

  window.SidebarComponent = {
    render: renderSidebar
  };
})(window);
