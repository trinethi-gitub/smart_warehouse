// Exceptions Page Component
(function (window) {
  'use strict';

  function renderExceptions() {
    const store = window.SmartStockStore;
    const list = store.getExceptions();

    const openCount = list.filter(e => e.status === 'Open').length;
    const resolvedCount = list.filter(e => e.status === 'Resolved').length;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Warehouse Exceptions & Incidents</h1>
          <p class="page-subtitle">Track operational anomalies, stock discrepancies, and resolution logs</p>
        </div>
      </div>

      <!-- Exception KPIs -->
      <div class="cards-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom: 20px;">
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Open Exceptions</span>
          <div class="metric-value" style="font-size: 22px; color: #dc2626;">${openCount}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Resolved</span>
          <div class="metric-value" style="font-size: 22px; color: #059669;">${resolvedCount}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Total Logged</span>
          <div class="metric-value" style="font-size: 22px; color: #475569;">${list.length}</div>
        </div>
      </div>

      <!-- Exceptions Table -->
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Exception ID</th>
                <th>Order ID</th>
                <th>Incident Type</th>
                <th>Description</th>
                <th>Status</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${list.length === 0 ? `
                <tr>
                  <td colspan="6" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    No exceptions currently recorded.
                  </td>
                </tr>
              ` : list.map(exc => {
                let typeColor = '#dc2626';
                if (exc.type === 'Picking Error') typeColor = '#d97706';
                if (exc.type === 'Damaged Item') typeColor = '#7c3aed';

                return `
                  <tr>
                    <td><strong>${exc.id}</strong></td>
                    <td>
                      <span class="table-sku">${exc.orderId || 'N/A'}</span>
                    </td>
                    <td>
                      <span style="font-weight: 600; color: ${typeColor}; display: inline-flex; align-items: center; gap: 4px;">
                        <span>⚠️</span> ${exc.type}
                      </span>
                    </td>
                    <td>
                      <div style="max-width: 380px; font-size: 13px; color: #334155;">
                        ${exc.description}
                      </div>
                    </td>
                    <td>${window.StatusBadge.render(exc.status)}</td>
                    <td style="text-align: right;">
                      ${exc.status === 'Resolved' ? `
                        <span style="font-size: 12px; color: #059669; font-weight: 600;">✓ Resolved</span>
                      ` : `
                        <button class="btn btn-success btn-sm btn-resolve-exception" data-exc-id="${exc.id}">
                          Resolve
                        </button>
                      `}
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

  function initExceptions() {
    document.querySelectorAll('.btn-resolve-exception').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const excId = e.currentTarget.getAttribute('data-exc-id');
        const res = window.SmartStockStore.resolveException(excId);
        if (res.success) {
          window.Toast.show(`Exception ${excId} marked as Resolved!`, 'success');
          window.AppRouter.refreshCurrentPage();
        } else {
          window.Toast.show(res.message, 'danger');
        }
      });
    });
  }

  window.ExceptionsPage = {
    render: renderExceptions,
    init: initExceptions
  };
})(window);
