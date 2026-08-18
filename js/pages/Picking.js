// Picking Execution Page Component
(function (window) {
  'use strict';

  function renderPicking() {
    const store = window.SmartStockStore;
    const tasks = store.getPickingTasks();

    const pendingCount = tasks.filter(t => t.status === 'Pending').length;
    const inProgressCount = tasks.filter(t => t.status === 'Picking').length;
    const completedCount = tasks.filter(t => t.status === 'Completed').length;

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Warehouse Picking Operations</h1>
          <p class="page-subtitle">Assign picking tasks to floor staff and verify item collections</p>
        </div>
      </div>

      <!-- Quick Metrics -->
      <div class="cards-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); margin-bottom: 20px;">
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Pending Picks</span>
          <div class="metric-value" style="font-size: 22px; color: #d97706;">${pendingCount}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">In Progress</span>
          <div class="metric-value" style="font-size: 22px; color: #2563eb;">${inProgressCount}</div>
        </div>
        <div class="metric-card" style="padding: 14px 18px;">
          <span class="metric-title">Completed Picks</span>
          <div class="metric-value" style="font-size: 22px; color: #059669;">${completedCount}</div>
        </div>
      </div>

      <!-- Picking Tasks Table -->
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>Pick ID</th>
                <th>Order ID</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Assigned Picker</th>
                <th>Status</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${tasks.length === 0 ? `
                <tr>
                  <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    No picking tasks registered. Allocate an order to generate tasks.
                  </td>
                </tr>
              ` : tasks.map(task => `
                <tr>
                  <td><strong>${task.id}</strong></td>
                  <td>
                    <span class="table-sku">${task.orderId}</span>
                  </td>
                  <td><strong>${task.product}</strong></td>
                  <td>
                    <strong style="font-size: 14px;">${task.quantity} units</strong>
                  </td>
                  <td>
                    <span style="display:flex; align-items:center; gap:6px;">
                      <span style="width:22px; height:22px; border-radius:50%; background:#e2e8f0; display:inline-flex; align-items:center; justify-content:center; font-size:10px; font-weight:700;">
                        ${task.picker.split(' ').map(n => n[0]).join('')}
                      </span>
                      ${task.picker}
                    </span>
                  </td>
                  <td>${window.StatusBadge.render(task.status)}</td>
                  <td style="text-align: right;">
                    ${task.status === 'Completed' ? `
                      <span style="font-size: 12px; color: #059669; font-weight: 600;">✓ Picked</span>
                    ` : `
                      <button class="btn btn-success btn-sm btn-complete-pick" data-pick-id="${task.id}">
                        Mark Completed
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

  function initPicking() {
    document.querySelectorAll('.btn-complete-pick').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pickId = e.currentTarget.getAttribute('data-pick-id');
        const res = window.SmartStockStore.completePickingTask(pickId);
        if (res.success) {
          window.Toast.show(`Task ${pickId} marked as Completed!`, 'success');
          window.AppRouter.refreshCurrentPage();
        } else {
          window.Toast.show(res.message, 'danger');
        }
      });
    });
  }

  window.PickingPage = {
    render: renderPicking,
    init: initPicking
  };
})(window);
