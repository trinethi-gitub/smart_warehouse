// Reusable Top Header Component
(function (window) {
  'use strict';

  const PAGE_TITLES = {
    dashboard: 'Warehouse Dashboard',
    inventory: 'Inventory Management',
    orders: 'Order Processing',
    picking: 'Picking Execution',
    dispatch: 'Dispatch Queue',
    exceptions: 'Warehouse Exceptions',
    analytics: 'Operations Analytics'
  };

  function renderHeader(activePage) {
    const pageName = PAGE_TITLES[activePage] || 'SmartStock';

    return `
      <header class="top-header">
        <div class="header-left">
          <button class="mobile-menu-toggle" id="mobile-menu-btn" title="Toggle Navigation">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
          <div class="page-breadcrumb">
            <span class="breadcrumb-root">SmartStock WMS</span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">${pageName}</span>
          </div>
        </div>

        <div class="header-right">
          <div class="header-badge">
            <span style="width:7px; height:7px; background:#2563eb; border-radius:50%;"></span>
            <span>Shift: Alpha (Active)</span>
          </div>

          <button class="btn-reset-data" id="btn-reset-mock" title="Reset all demo data back to initial sample state">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
            <span>Reset Demo Data</span>
          </button>
        </div>
      </header>
    `;
  }

  window.HeaderComponent = {
    render: renderHeader
  };
})(window);
