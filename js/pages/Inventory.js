// Inventory Page Component
(function (window) {
  'use strict';

  let currentSearch = '';
  let currentStatusFilter = 'all';

  function renderInventory() {
    const store = window.SmartStockStore;
    const allProducts = store.getProducts();

    // Filter products
    const filtered = allProducts.filter(p => {
      const matchesSearch = !currentSearch || 
        p.sku.toLowerCase().includes(currentSearch.toLowerCase()) ||
        p.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(currentSearch.toLowerCase()) ||
        p.location.toLowerCase().includes(currentSearch.toLowerCase());

      const matchesStatus = currentStatusFilter === 'all' || 
        p.status.toLowerCase().replace(/\s+/g, '-') === currentStatusFilter.toLowerCase().replace(/\s+/g, '-');

      return matchesSearch && matchesStatus;
    });

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">Inventory Management</h1>
          <p class="page-subtitle">Track warehouse stock levels, bin locations, and replenishment thresholds</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="btn-add-product">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Add Product
          </button>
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
              id="inventory-search" 
              placeholder="Search by SKU, product, bin location..." 
              value="${currentSearch}"
            />
          </div>

          <select class="select-filter" id="inventory-status-filter">
            <option value="all" ${currentStatusFilter === 'all' ? 'selected' : ''}>All Statuses (${allProducts.length})</option>
            <option value="In Stock" ${currentStatusFilter === 'In Stock' ? 'selected' : ''}>In Stock</option>
            <option value="Low Stock" ${currentStatusFilter === 'Low Stock' ? 'selected' : ''}>Low Stock</option>
            <option value="Out of Stock" ${currentStatusFilter === 'Out of Stock' ? 'selected' : ''}>Out of Stock</option>
          </select>
        </div>

        <div style="font-size: 13px; color: var(--text-muted);">
          Showing <strong>${filtered.length}</strong> of <strong>${allProducts.length}</strong> items
        </div>
      </div>

      <!-- Inventory Table -->
      <div class="table-container">
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Location</th>
                <th>Available Stock</th>
                <th>Reorder Level</th>
                <th>Status</th>
                <th style="text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.length === 0 ? `
                <tr>
                  <td colspan="8" style="text-align: center; padding: 40px; color: var(--text-muted);">
                    No products found matching your search and filter criteria.
                  </td>
                </tr>
              ` : filtered.map(item => `
                <tr>
                  <td><span class="table-sku">${item.sku}</span></td>
                  <td>
                    <strong>${item.name}</strong>
                  </td>
                  <td><span style="color: var(--text-muted);">${item.category}</span></td>
                  <td><span class="table-location">${item.location}</span></td>
                  <td>
                    <strong style="font-size: 14px; color: ${item.stock === 0 ? '#dc2626' : item.stock <= item.reorderLevel ? '#d97706' : '#0f172a'};">
                      ${item.stock} units
                    </strong>
                  </td>
                  <td><span style="color: var(--text-muted);">${item.reorderLevel} units</span></td>
                  <td>${window.StatusBadge.render(item.status)}</td>
                  <td style="text-align: right;">
                    <button class="btn btn-secondary btn-sm btn-edit-product" data-sku="${item.sku}">
                      Edit
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function initInventory() {
    const searchInput = document.getElementById('inventory-search');
    const filterSelect = document.getElementById('inventory-status-filter');
    const btnAdd = document.getElementById('btn-add-product');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        window.AppRouter.refreshCurrentPage();
      });
    }

    if (filterSelect) {
      filterSelect.addEventListener('change', (e) => {
        currentStatusFilter = e.target.value;
        window.AppRouter.refreshCurrentPage();
      });
    }

    if (btnAdd) {
      btnAdd.addEventListener('click', () => openAddProductModal());
    }

    document.querySelectorAll('.btn-edit-product').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sku = e.currentTarget.getAttribute('data-sku');
        openEditProductModal(sku);
      });
    });
  }

  function openAddProductModal() {
    const content = `
      <form id="form-add-product">
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">SKU Code *</label>
            <input type="text" id="add-sku" class="form-control" placeholder="e.g. MON-32-4K" required />
          </div>
          <div class="form-group">
            <label class="form-label">Product Name *</label>
            <input type="text" id="add-name" class="form-control" placeholder="e.g. 32-inch 4K Curved Display" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="add-category" class="form-control">
              <option value="Peripherals">Peripherals</option>
              <option value="Displays">Displays</option>
              <option value="Storage">Storage</option>
              <option value="Accessories">Accessories</option>
              <option value="Audio">Audio</option>
              <option value="Cables">Cables</option>
              <option value="Power">Power</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Bin Location</label>
            <input type="text" id="add-location" class="form-control" placeholder="e.g. A-05-02" value="A-01-01" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Initial Stock Qty *</label>
            <input type="number" id="add-stock" class="form-control" min="0" value="20" required />
          </div>
          <div class="form-group">
            <label class="form-label">Reorder Level Threshold *</label>
            <input type="number" id="add-reorder" class="form-control" min="1" value="10" required />
          </div>
        </div>
      </form>
    `;

    const footer = `
      <button type="button" class="btn btn-secondary" onclick="window.Modal.close()">Cancel</button>
      <button type="button" class="btn btn-primary" id="btn-submit-add-product">Save Product</button>
    `;

    window.Modal.open({
      title: 'Add New Product to Inventory',
      contentHtml: content,
      footerHtml: footer,
      onOpen: (modalEl) => {
        const btnSave = modalEl.querySelector('#btn-submit-add-product');
        btnSave.addEventListener('click', () => {
          const sku = modalEl.querySelector('#add-sku').value.trim();
          const name = modalEl.querySelector('#add-name').value.trim();
          const category = modalEl.querySelector('#add-category').value;
          const location = modalEl.querySelector('#add-location').value.trim();
          const stock = parseInt(modalEl.querySelector('#add-stock').value, 10);
          const reorderLevel = parseInt(modalEl.querySelector('#add-reorder').value, 10);

          if (!sku || !name) {
            window.Toast.show('Please fill in required fields (SKU and Name)', 'danger');
            return;
          }

          const result = window.SmartStockStore.addProduct({
            sku,
            name,
            category,
            location,
            stock,
            reorderLevel
          });

          if (result.success) {
            window.Modal.close();
            window.Toast.show(`Product ${sku} added successfully!`, 'success');
            window.AppRouter.refreshCurrentPage();
          } else {
            window.Toast.show(result.message, 'danger');
          }
        });
      }
    });
  }

  function openEditProductModal(sku) {
    const product = window.SmartStockStore.getProduct(sku);
    if (!product) return;

    const content = `
      <form id="form-edit-product">
        <div class="form-group">
          <label class="form-label">SKU Code (Read Only)</label>
          <input type="text" class="form-control" value="${product.sku}" disabled style="background:#f1f5f9;" />
        </div>

        <div class="form-group">
          <label class="form-label">Product Name *</label>
          <input type="text" id="edit-name" class="form-control" value="${product.name}" required />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Category</label>
            <input type="text" id="edit-category" class="form-control" value="${product.category}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Bin Location</label>
            <input type="text" id="edit-location" class="form-control" value="${product.location}" required />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label class="form-label">Available Stock Qty *</label>
            <input type="number" id="edit-stock" class="form-control" min="0" value="${product.stock}" required />
          </div>
          <div class="form-group">
            <label class="form-label">Reorder Level Threshold *</label>
            <input type="number" id="edit-reorder" class="form-control" min="1" value="${product.reorderLevel}" required />
          </div>
        </div>
      </form>
    `;

    const footer = `
      <button type="button" class="btn btn-secondary" onclick="window.Modal.close()">Cancel</button>
      <button type="button" class="btn btn-primary" id="btn-submit-edit-product">Update Product</button>
    `;

    window.Modal.open({
      title: `Edit Product - ${product.sku}`,
      contentHtml: content,
      footerHtml: footer,
      onOpen: (modalEl) => {
        const btnSave = modalEl.querySelector('#btn-submit-edit-product');
        btnSave.addEventListener('click', () => {
          const name = modalEl.querySelector('#edit-name').value.trim();
          const category = modalEl.querySelector('#edit-category').value.trim();
          const location = modalEl.querySelector('#edit-location').value.trim();
          const stock = parseInt(modalEl.querySelector('#edit-stock').value, 10);
          const reorderLevel = parseInt(modalEl.querySelector('#edit-reorder').value, 10);

          if (!name) {
            window.Toast.show('Product name cannot be empty', 'danger');
            return;
          }

          const result = window.SmartStockStore.updateProduct(sku, {
            name,
            category,
            location,
            stock,
            reorderLevel
          });

          if (result.success) {
            window.Modal.close();
            window.Toast.show(`Product ${sku} updated successfully!`, 'success');
            window.AppRouter.refreshCurrentPage();
          } else {
            window.Toast.show(result.message, 'danger');
          }
        });
      }
    });
  }

  window.InventoryPage = {
    render: renderInventory,
    init: initInventory
  };
})(window);
