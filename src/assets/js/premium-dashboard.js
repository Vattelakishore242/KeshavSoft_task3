class PremiumDashboard {
  constructor() {
    this.data = null;
    this.charts = {};
    this.animations = new Map();
    this.init();
  }

  async init() {
    try {
      await this.loadData();
      await this.renderWithAnimations();
      this.setupInteractions();
      this.startRealTimeUpdates();
    } catch (error) {
      console.error('Dashboard initialization failed:', error);
      this.showErrorState();
    }
  }

  async loadData() {
    // Show loading state
    this.showLoadingState();
    
  // Simulate small API delay for development convenience (reduced from 1000ms)
  await new Promise(resolve => setTimeout(resolve, 100));
    
    const response = await fetch('./assets/data.json');
    
    this.data = await response.json();
  }

  async renderWithAnimations() {
    // Render components with staggered animations
    await this.renderMetrics();
    await this.delay(200);
    await this.renderActivityFeed();
    await this.delay(200);
    await this.renderChart();
    await this.delay(200);
    await this.renderTopProducts();
    
    this.hideLoadingState();
  }

  async renderMetrics() {
    const container = document.getElementById('metrics-container');
    if (!container) return;

    container.innerHTML = this.data.dashboard.metrics.map((metric, index) => `
      <div class="col-lg-3 col-md-6 mb-4">
        <div class="metric-card interactive" 
             style="--gradient: ${metric.gradient}; animation-delay: ${index * 100}ms"
             data-metric="${metric.id}">
          <div class="metric-icon">${metric.icon}</div>
          <div class="metric-value" data-value="${metric.value}">${metric.value}</div>
          <div class="metric-label">${metric.title}</div>
          <div class="d-flex justify-content-between align-items-center">
            <span class="metric-change ${metric.changeType === 'increase' ? 'positive' : 'negative'}">
              ${metric.change}
            </span>
            <small class="text-muted">${metric.description}</small>
          </div>
        </div>
      </div>
    `).join('');

    // Animate metric values counting up
    this.animateCounters();
  }

  animateCounters() {
    const counters = document.querySelectorAll('[data-value]');
    
    counters.forEach(counter => {
      const target = counter.dataset.value;
      const numericValue = parseInt(target.replace(/[^0-9]/g, ''));
      const prefix = target.match(/[^0-9]/g)?.join('') || '';
      
      this.animateValue(counter, 0, numericValue, 2000, (value) => {
        counter.textContent = prefix + this.formatNumber(value);
      });
    });
  }

  animateValue(element, start, end, duration, callback) {
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const current = start + (end - start) * easeOutQuart;
      
      callback(Math.floor(current));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  async renderActivityFeed() {
    const container = document.getElementById('activity-feed');
    if (!container) return;

    container.innerHTML = `
      <div class="activity-feed">
        <div class="activity-header">
          <h3>Recent Activity</h3>
        </div>
        ${this.data.dashboard.recentActivity.map((activity, index) => `
          <div class="activity-item" style="animation-delay: ${index * 100}ms">
            <div class="activity-avatar">
              <img src="${activity.avatar}" alt="${activity.user}" loading="lazy">
              <div class="activity-type ${activity.type}"></div>
            </div>
            <div class="activity-content">
              <p class="activity-text">
                <span class="user-name">${activity.user}</span>
                <span class="action">${activity.action}</span>
                <span class="item">${activity.item}</span>
              </p>
              <p class="activity-time">${activity.time}</p>
            </div>
            ${activity.amount ? `<div class="activity-amount">${activity.amount}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  async renderChart() {
    const container = document.getElementById('sales-chart-container');
    if (!container) return;

    container.innerHTML = `
      <div class="chart-container">
        <div class="chart-header">
          <h3>Revenue Analytics</h3>
          <div class="chart-period">
            <button class="active" data-period="12m">12M</button>
            <button data-period="6m">6M</button>
            <button data-period="3m">3M</button>
            <button data-period="1m">1M</button>
          </div>
        </div>
        <div style="position: relative; height: 300px;">
          <canvas id="revenue-chart"></canvas>
        </div>
      </div>
    `;

    this.initializeChart();
  }

  initializeChart() {
    const ctx = document.getElementById('revenue-chart');
    if (!ctx || typeof Chart === 'undefined') return;

    const chartData = this.data.dashboard.salesChart;
    
    this.charts.revenue = new Chart(ctx, {
      type: 'line',
      data: {
        labels: chartData.labels,
        datasets: chartData.datasets.map(dataset => ({
          label: dataset.label,
          data: dataset.data,
          borderColor: dataset.color,
          backgroundColor: dataset.color + '20',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: dataset.color,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 20,
              font: {
                family: 'Inter',
                size: 12,
                weight: '500'
              }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleColor: '#fff',
            bodyColor: '#fff',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderWidth: 1,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return `${context.dataset.label}: $${context.parsed.y.toLocaleString()}`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: false
            },
            ticks: {
              font: {
                family: 'Inter',
                size: 11
              }
            }
          },
          y: {
            grid: {
              color: 'rgba(0, 0, 0, 0.05)'
            },
            ticks: {
              font: {
                family: 'Inter',
                size: 11
              },
              callback: function(value) {
                return '$' + (value / 1000) + 'K';
              }
            }
          }
        },
        interaction: {
          intersect: false,
          mode: 'index'
        },
        animation: {
          duration: 2000,
          easing: 'easeOutQuart'
        }
      }
    });
  }

  async renderTopProducts() {
    const container = document.getElementById('top-products');
    if (!container) return;

    container.innerHTML = `
      <div class="row">
        <div class="col-12 mb-3">
          <h3>Top Performing Products</h3>
        </div>
        ${this.data.dashboard.topProducts.map((product, index) => `
          <div class="col-lg-4 col-md-6 mb-4">
            <div class="product-card interactive" style="animation-delay: ${index * 150}ms">
              <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
              <div class="product-content">
                <h4 class="product-name">${product.name}</h4>
                <div class="product-stats">
                  <div class="stat">
                    <div class="stat-value">${product.sales}</div>
                    <div class="stat-label">Sales</div>
                  </div>
                  <div class="stat">
                    <div class="stat-value">${product.revenue}</div>
                    <div class="stat-label">Revenue</div>
                  </div>
                </div>
                <div class="product-growth">↗ ${product.growth}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  setupInteractions() {
    // Metric card interactions
    document.querySelectorAll('.metric-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const metricId = card.dataset.metric;
        this.showMetricDetails(metricId);
      });
    });

    // Chart period buttons
    document.querySelectorAll('[data-period]').forEach(button => {
      button.addEventListener('click', (e) => {
        document.querySelectorAll('[data-period]').forEach(b => b.classList.remove('active'));
        button.classList.add('active');
        this.updateChartPeriod(button.dataset.period);
      });
    });

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'r' && e.ctrlKey) {
        e.preventDefault();
        this.refreshDashboard();
      }
    });
  }

  showMetricDetails(metricId) {
    const metric = this.data.dashboard.metrics.find(m => m.id === metricId);
    if (!metric) return;

    // Create modal or detailed view
    this.showModal(`
      <div class="metric-detail-modal">
        <h2>${metric.title} Details</h2>
        <div class="metric-detail-content">
          <div class="current-value">${metric.value}</div>
          <div class="change-indicator ${metric.changeType}">${metric.change}</div>
          <p>Detailed analytics and insights for ${metric.title.toLowerCase()} would be displayed here.</p>
        </div>
      </div>
    `);
  }

  showModal(content) {
    const modal = document.createElement('div');
    modal.className = 'premium-modal';
    modal.innerHTML = `
      <div class="modal-backdrop" onclick="this.parentElement.remove()"></div>
      <div class="modal-content">
        <button class="modal-close" onclick="this.closest('.premium-modal').remove()">×</button>
        ${content}
      </div>
    `;
    document.body.appendChild(modal);
  }

  startRealTimeUpdates() {
    // Simulate real-time data updates
    setInterval(() => {
      this.updateMetricsWithAnimation();
    }, 30000); // Update every 30 seconds
  }

  updateMetricsWithAnimation() {
    // Simulate small changes in metrics
    this.data.dashboard.metrics.forEach(metric => {
      const change = (Math.random() - 0.5) * 0.1; // ±5% change
      const currentValue = parseFloat(metric.value.replace(/[^0-9.]/g, ''));
      const newValue = currentValue * (1 + change);
      
      // Update the display with animation
      const element = document.querySelector(`[data-metric="${metric.id}"] .metric-value`);
      if (element) {
        this.animateValue(element, currentValue, newValue, 1000, (value) => {
          const prefix = metric.value.match(/[^0-9.]/g)?.join('') || '';
          element.textContent = prefix + this.formatNumber(value);
        });
      }
    });
  }

  showLoadingState() {
    const loadingHTML = `
      <div class="loading-overlay">
        <div class="loading-spinner">
          <div class="spinner-ring"></div>
          <div class="loading-text">Loading your dashboard...</div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', loadingHTML);
  }

  hideLoadingState() {
    const overlay = document.querySelector('.loading-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    }
  }

  showErrorState() {
    const errorHTML = `
      <div class="error-state">
        <div class="error-icon">⚠️</div>
        <h3>Oops! Something went wrong</h3>
        <p>We couldn't load your dashboard data. Please try again.</p>
        <button class="btn-retry" onclick="location.reload()">Retry</button>
      </div>
    `;
    document.getElementById('main-content').innerHTML = errorHTML;
  }

  async refreshDashboard() {
    await this.loadData();
    await this.renderWithAnimations();
    this.showNotification('Dashboard refreshed successfully!', 'success');
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-icon">${type === 'success' ? '✅' : 'ℹ️'}</span>
        <span class="notification-message">${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }

  updateChartPeriod(period) {
    // Update chart data based on selected period
    if (this.charts.revenue) {
      // Simulate different data for different periods
      const periodData = this.generatePeriodData(period);
      this.charts.revenue.data.labels = periodData.labels;
      this.charts.revenue.data.datasets.forEach((dataset, index) => {
        dataset.data = periodData.datasets[index].data;
      });
      this.charts.revenue.update('active');
    }
  }

  generatePeriodData(period) {
    const periods = {
      '1m': { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], dataPoints: 4 },
      '3m': { labels: ['Month 1', 'Month 2', 'Month 3'], dataPoints: 3 },
      '6m': { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], dataPoints: 6 },
      '12m': { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], dataPoints: 12 }
    };
    
    const config = periods[period];
    return {
      labels: config.labels,
      datasets: [
        {
          data: Array.from({ length: config.dataPoints }, () => 
            Math.floor(Math.random() * 100000) + 50000
          )
        },
        {
          data: Array.from({ length: config.dataPoints }, () => 
            Math.floor(Math.random() * 50000) + 25000
          )
        }
      ]
    };
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new PremiumDashboard();
});

// Add service worker for offline functionality
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(registration => console.log('SW registered'))
    .catch(error => console.log('SW registration failed'));
}
