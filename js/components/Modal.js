// Reusable Modal Component
(function (window) {
  'use strict';

  class ModalManager {
    constructor() {
      this.activeModal = null;
      this.init();
    }

    init() {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.activeModal) {
          this.close();
        }
      });
    }

    open({ title, contentHtml, footerHtml = '', onOpen = null, size = 'default' }) {
      this.close(); // Close any existing

      const modalOverlay = document.createElement('div');
      modalOverlay.className = 'modal-overlay';
      modalOverlay.id = 'active-modal-overlay';

      const maxWidth = size === 'large' ? '760px' : '580px';

      modalOverlay.innerHTML = `
        <div class="modal-box" style="max-width: ${maxWidth};" onclick="event.stopPropagation()">
          <div class="modal-header">
            <h3 class="modal-title">${title}</h3>
            <button class="modal-close-btn" id="modal-close-x" aria-label="Close modal">&times;</button>
          </div>
          <div class="modal-body" id="modal-body-container">
            ${contentHtml}
          </div>
          ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
        </div>
      `;

      document.body.appendChild(modalOverlay);

      // Handle backdrop click
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
          this.close();
        }
      });

      // Handle close button
      const closeBtn = modalOverlay.querySelector('#modal-close-x');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => this.close());
      }

      // Smooth trigger active class
      requestAnimationFrame(() => {
        modalOverlay.classList.add('active');
      });

      this.activeModal = modalOverlay;

      if (typeof onOpen === 'function') {
        onOpen(modalOverlay);
      }
    }

    close() {
      if (!this.activeModal) return;
      const modal = this.activeModal;
      modal.classList.remove('active');
      setTimeout(() => {
        if (modal.parentNode) {
          modal.parentNode.removeChild(modal);
        }
      }, 200);
      this.activeModal = null;
    }
  }

  window.Modal = new ModalManager();

  // Simple Toast Helper
  window.Toast = {
    show(message, type = 'info', duration = 3000) {
      let container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }

      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <span>${message}</span>
      `;

      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.2s ease';
        setTimeout(() => {
          if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
          }
        }, 200);
      }, duration);
    }
  };
})(window);
