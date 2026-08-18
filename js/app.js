// SmartStock - Application Controller & Router
(function (window) {
  'use strict';

  class AppRouter {
    constructor() {
      this.currentPage = 'dashboard';
      this.pages = {
        dashboard: window.DashboardPage,
        inventory: window.InventoryPage,
        orders: window.OrdersPage,
        picking: window.PickingPage,
        dispatch: window.DispatchPage,
        exceptions: window.ExceptionsPage,
        analytics: window.AnalyticsPage
      };

      this.init();
    }

    init() {
      // Hash change listener
      window.addEventListener('hashchange', () => this.handleRoute());
      
      // Store subscription for reactivity
      window.SmartStockStore.subscribe(() => {
        this.renderShell();
        this.renderCurrentPage();
      });

      // Handle initial route
      this.handleRoute();
    }

    handleRoute() {
      const hash = window.location.hash.replace(/^#\/?/, '').trim();
      const targetPage = this.pages[hash] ? hash : 'dashboard';

      if (window.location.hash !== `#/${targetPage}`) {
        window.location.hash = `#/${targetPage}`;
        return;
      }

      this.currentPage = targetPage;
      this.renderShell();
      this.renderCurrentPage();

      // Scroll to top on page change
      window.scrollTo(0, 0);

      // Close mobile sidebar if open
      const sidebar = document.getElementById('app-sidebar');
      if (sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
      }
    }

    renderShell() {
      const sidebarContainer = document.getElementById('sidebar-mount');
      const headerContainer = document.getElementById('header-mount');

      if (sidebarContainer) {
        sidebarContainer.innerHTML = window.SidebarComponent.render(this.currentPage);
      }

      if (headerContainer) {
        headerContainer.innerHTML = window.HeaderComponent.render(this.currentPage);
      }

      this.bindShellEvents();
    }

    bindShellEvents() {
      // Mobile menu button
      const menuBtn = document.getElementById('mobile-menu-btn');
      const sidebar = document.getElementById('app-sidebar');
      if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          sidebar.classList.toggle('open');
        });
      }

      // Reset mock data button
      const btnReset = document.getElementById('btn-reset-mock');
      if (btnReset) {
        btnReset.addEventListener('click', () => {
          if (confirm('Reset all warehouse data back to initial mock state?')) {
            window.SmartStockStore.resetToDefaults(true);
            window.Toast.show('Warehouse data restored to defaults', 'info');
          }
        });
      }
    }

    renderCurrentPage() {
      const contentMount = document.getElementById('page-content-mount');
      if (!contentMount) return;

      const page = this.pages[this.currentPage];
      if (page) {
        contentMount.innerHTML = page.render();
        if (typeof page.init === 'function') {
          page.init();
        }
      }
    }

    refreshCurrentPage() {
      this.renderShell();
      this.renderCurrentPage();
    }
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('app-sidebar');
    const menuBtn = document.getElementById('mobile-menu-btn');
    if (sidebar && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && (!menuBtn || !menuBtn.contains(e.target))) {
        sidebar.classList.remove('open');
      }
    }
  });

  // Start app on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    window.AppRouter = new AppRouter();
  });
})(window);
