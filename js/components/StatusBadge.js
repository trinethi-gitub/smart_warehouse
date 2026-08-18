// Reusable Status Badge Component
(function (window) {
  'use strict';

  function renderStatusBadge(status) {
    if (!status) return '';
    const s = String(status).trim();
    const slug = s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    let dotColor = '#64748b';

    if (['in-stock', 'dispatched', 'ready', 'resolved', 'completed'].includes(slug)) {
      dotColor = '#10b981';
    } else if (['low-stock', 'picking', 'partially-allocated'].includes(slug)) {
      dotColor = '#f59e0b';
    } else if (['out-of-stock', 'delayed', 'open', 'high'].includes(slug)) {
      dotColor = '#ef4444';
    } else if (['allocated', 'packed'].includes(slug)) {
      dotColor = '#3b82f6';
    }

    return `
      <span class="badge badge-${slug}">
        <span style="width:6px; height:6px; border-radius:50%; background-color:${dotColor}; display:inline-block; margin-right:2px;"></span>
        ${s}
      </span>
    `;
  }

  function renderPriorityBadge(priority) {
    if (!priority) return '';
    const p = String(priority).trim();
    const cls = `priority-${p.toLowerCase()}`;
    let icon = '●';
    return `<span class="${cls}"><span style="font-size:10px;">${icon}</span> ${p}</span>`;
  }

  window.StatusBadge = {
    render: renderStatusBadge,
    renderPriority: renderPriorityBadge
  };
})(window);
