// Reusable Metric Card Component
(function (window) {
  'use strict';

  function renderMetricCard({ title, value, icon, color = 'blue', subtext = '', badge = '' }) {
    const colorMap = {
      blue: { bg: '#eff6ff', color: '#2563eb' },
      emerald: { bg: '#ecfdf5', color: '#059669' },
      amber: { bg: '#fffbeb', color: '#d97706' },
      red: { bg: '#fef2f2', color: '#dc2626' },
      purple: { bg: '#f5f3ff', color: '#7c3aed' }
    };

    const scheme = colorMap[color] || colorMap.blue;

    return `
      <div class="metric-card">
        <div class="metric-card-top">
          <span class="metric-title">${title}</span>
          <div class="metric-icon-box" style="background:${scheme.bg}; color:${scheme.color};">
            ${icon}
          </div>
        </div>
        <div class="metric-value">${value}</div>
        ${subtext ? `<div class="metric-sub">${subtext}</div>` : ''}
      </div>
    `;
  }

  window.MetricCard = {
    render: renderMetricCard
  };
})(window);
