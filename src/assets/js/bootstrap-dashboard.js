class BootstrapDashboard {
    constructor() {
        this.data = null;
        this.charts = {};
        this.init();
    }

    async init() {
        try {
            this.showLoading();
            await this.loadData();
            await this.renderDashboard();
            this.setupInteractions();
            this.hideLoading();
            this.startAnimations();
        } catch (error) {
            console.error('Dashboard initialization failed:', error);
            this.hideLoading();
        }
    }

    async loadData() {
    // Simulate API call (reduced delay for faster dev feedback)
    await new Promise(resolve => setTimeout(resolve, 100));
        
        this.data = {
            stats: [
                {
                    title: 'Total Revenue',
                    value: '$2,847,392',
                    change: '+23.5%',
                    changeType: 'positive',
                    icon: 'bi-currency-dollar',
                    gradient: 'var(--gradient-primary)',
                    description: 'vs last month'
                },
                {
                    title: 'Active Users',
                    value: '184,291',
                    change: '+12.8%',
                    changeType: 'positive',
                    icon: 'bi-people',
                    gradient: 'var(--gradient-success)',
                    description: 'vs last month'
                },
                {
                    title: 'Conversion Rate',
                    value: '24.7%',
                    change: '+4.2%',
                    changeType: 'positive',
                    icon: 'bi-graph-up',
                    gradient: 'var(--gradient-info)',
                    description: 'vs last month'
                },
                {
                    title: 'Customer Satisfaction',
                    value: '98.2%',
                    change: '+1.1%',
                    changeType: 'positive',
                    icon: 'bi-heart',
                    gradient: 'var(--gradient-warning)',
                    description: 'vs last month'
                }
            ],
            activities: [
                {
                    user: 'Alex Rodriguez',
                    action: 'completed purchase',
                    item: 'Pro Plan Subscription',
                
                    amount: '$299',
                    time: '2 minutes ago',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=face',
                    type: 'purchase'
                },
                {
                    user: 'Emma Thompson',
                    action: 'joined team',
                    item: 'Marketing Department',
                    time: '15 minutes ago',
                    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=48&h=48&fit=crop&crop=face',
                    type: 'user'
                },
                {
                    user: 'Michael Chang',
                    action: 'uploaded file',
                    item: 'Q4_Report_Final.pdf',
                    time: '1 hour ago',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=48&h=48&fit=crop&crop=face',
                    type: 'file'
                },
                {
                    user: 'Sofia Garcia',
                    action: 'created project',
                    item: 'Mobile App Redesign',
                    time: '3 hours ago',
                    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=48&h=48&fit=crop&crop=face',
                    type: 'project'
                }
            ],
            products: [
                {
                    name: 'Premium Dashboard Pro',
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=40&h=40&fit=crop',
                    sales: 1247,
                    revenue: '$124,700',
                    growth: '+18%',
                    growthType: 'positive'
                },
                {
                    name: 'Analytics Suite',
                    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=40&h=40&fit=crop',
                    sales: 892,
                    revenue: '$89,200',
                    growth: '+12%',
                    growthType: 'positive'
                },
                {
                    name: 'Mobile App Builder',
                    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=40&h=40&fit=crop',
                    sales: 634,
                    revenue: '$63,400',
                    growth: '+8%',
                    growthType: 'positive'
                },
                {
                    name: 'Cloud Storage Pro',
                    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=40&h=40&fit=crop',
                    sales: 445,
                    revenue: '$44,500',
                    growth: '-2%',
                    growthType: 'negative'
                }
            ],
            users: [
                {
                    name: 'John Smith',
                    email: 'john@example.com',
                    role: 'Admin',
                    status: 'Active',
                    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
                    joinDate: '2 days ago'
                },
                {
                    name: 'Sarah Wilson',
                    email: 'sarah@example.com',
                    role: 'Manager',
                    status: 'Active',
                    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
                    joinDate: '1 week ago'
                },
                {
                    name: 'Mike Johnson',
                    email: 'mike@example.com',
                    role: 'User',
                    status: 'Pending',
                    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
                    joinDate: '3 days ago'
                },
                {
                    name: 'Lisa Brown',
                    email: 'lisa@example.com',
                    role: 'User',
                    status: 'Active',
                    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
                    joinDate: '5 days ago'
                }
            ],
            notifications: [
                {
                    title: 'New Order Received',
                    message: 'Order #12345 has been placed',
                    time: '5 min ago',
                    type: 'success',
                    icon: 'bi-check-circle'
                },
                {
                    title: 'Server Maintenance',
                    message: 'Scheduled maintenance at 2 AM',
                    time: '1 hour ago',
                    type: 'warning',
                    icon: 'bi-exclamation-triangle'
                },
                {
                    title: 'New User Registered',
                    message: 'Welcome our new user!',
                    time: '2 hours ago',
                    type: 'info',
                    icon: 'bi-person-plus'
                },
                {
                    title: 'Payment Processed',
                    message: 'Monthly subscription renewed',
                    time: '3 hours ago',
                    type: 'success',
                    icon: 'bi-credit-card'
                }
            ],
            chartData: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                revenue: [65000, 78000, 85000, 92000, 88000, 95000, 102000, 115000, 108000, 125000, 135000, 142000],
                profit: [25000, 32000, 38000, 42000, 39000, 45000, 52000, 58000, 54000, 62000, 68000, 72000]
            }
        };
    }

    async renderDashboard() {
        await this.renderStatsCards();
        await this.delay(200);
        await this.renderChart();
        await this.delay(200);
        await this.renderActivityFeed();
        await this.delay(200);
        await this.renderProductsTable();
        await this.delay(200);
        await this.renderUsersTable();
        await this.delay(200);
        await this.renderNotifications();
    }

    async renderStatsCards() {
        const container = document.getElementById('stats-cards');
        if (!container) return;

        container.innerHTML = this.data.stats.map((stat, index) => `
            <div class="col-lg-3 col-md-6">
                <div class="card stats-card animate-fade-in-up" style="--gradient: ${stat.gradient}; animation-delay: ${index * 100}ms">
                    <div class="card-body">
                        <div class="stats-icon">
                            <i class="bi ${stat.icon}"></i>
                        </div>
                        <div class="stats-value" data-value="${stat.value}">${stat.value}</div>
                        <div class="stats-label">${stat.title}</div>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <span class="stats-change ${stat.changeType}">
                                <i class="bi ${stat.changeType === 'positive' ? 'bi-arrow-up' : 'bi-arrow-down'} me-1"></i>
                                ${stat.change}
                            </span>
                            <small class="text-muted">${stat.description}</small>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');

        // Animate counters
        this.animateCounters();
    }

    animateCounters() {
        const counters = document.querySelectorAll('[data-value]');
        
        counters.forEach(counter => {
            const target = counter.dataset.value;
            const numericValue = parseFloat(target.replace(/[^0-9.]/g, ''));
            const prefix = target.match(/[^0-9.]/g)?.join('') || '';
            
            this.animateValue(counter, 0, numericValue, 2000, (value) => {
                if (target.includes('%')) {
                    counter.textContent = value.toFixed(1) + '%';
                } else if (target.includes('$')) {
                    counter.textContent = '$' + this.formatNumber(Math.floor(value));
                } else {
                    counter.textContent = this.formatNumber(Math.floor(value));
                }
            });
        });
    }

    animateValue(element, start, end, duration, callback) {
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = start + (end - start) * easeOutQuart;
            
            callback(current);
            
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
            return (num / 1000).toFixed(0) + 'K';
        }
        return num.toString();
    }

    async renderChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) return;

        this.charts.revenue = new Chart(ctx, {
            type: 'line',
            data: {
                labels: this.data.chartData.labels,
                datasets: [
                    {
                        label: 'Revenue',
                        data: this.data.chartData.revenue,
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#6366f1',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                    },
                    {
                        label: 'Profit',
                        data: this.data.chartData.profit,
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#10b981',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6,
                        pointHoverRadius: 8,
                    }
                ]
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
                                weight: '600'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderWidth: 1,
                        cornerRadius: 12,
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
                                size: 11,
                                weight: '500'
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)',
                            drawBorder: false
                        },
                        ticks: {
                            font: {
                                family: 'Inter',
                                size: 11,
                                weight: '500'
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

    async renderActivityFeed() {
        const container = document.getElementById('activity-list');
        if (!container) return;

        container.innerHTML = this.data.activities.map((activity, index) => `
            <div class="list-group-item animate-slide-in-right" style="animation-delay: ${index * 100}ms">
                <div class="activity-item">
                    <img src="${activity.avatar}" alt="${activity.user}" class="activity-avatar">
                    <div class="activity-content">
                        <div class="activity-title">${activity.user}</div>
                        <div class="activity-description">
                            ${activity.action} <strong>${activity.item}</strong>
                        </div>
                        <div class="activity-time">${activity.time}</div>
                    </div>
                    ${activity.amount ? `<div class="badge bg-success">${activity.amount}</div>` : ''}
                </div>
            </div>
        `).join('');
    }

    async renderProductsTable() {
        const container = document.getElementById('products-table');
        if (!container) return;

        container.innerHTML = this.data.products.map((product, index) => `
            <tr class="animate-fade-in" style="animation-delay: ${index * 100}ms">
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${product.image}" alt="${product.name}" class="rounded me-3" width="40" height="40">
                        <div>
                            <div class="fw-semibold">${product.name}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="fw-semibold">${product.sales.toLocaleString()}</span>
                </td>
                <td>
                    <span class="fw-semibold text-success">${product.revenue}</span>
                </td>
                <td>
                    <span class="badge ${product.growthType === 'positive' ? 'bg-success' : 'bg-danger'}">
                        <i class="bi ${product.growthType === 'positive' ? 'bi-arrow-up' : 'bi-arrow-down'} me-1"></i>
                        ${product.growth}
                    </span>
                </td>
            </tr>
        `).join('');
    }

    async renderUsersTable() {
        const container = document.getElementById('users-table');
        if (!container) return;

        container.innerHTML = this.data.users.map((user, index) => `
            <tr class="animate-fade-in" style="animation-delay: ${index * 100}ms">
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${user.avatar}" alt="${user.name}" class="rounded-circle me-3" width="40" height="40">
                        <div>
                            <div class="fw-semibold">${user.name}</div>
                            <small class="text-muted">${user.email}</small>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge bg-primary">${user.role}</span>
                </td>
                <td>
                    <span class="badge ${user.status === 'Active' ? 'bg-success' : 'bg-warning'}">${user.status}</span>
                </td>
                <td>
                    <div class="btn-group btn-group-sm">
                        <button class="btn btn-outline-primary btn-sm">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-outline-danger btn-sm">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    async renderNotifications() {
        const container = document.getElementById('notifications-list');
        if (!container) return;

        const typeColors = {
            success: 'bg-success',
            warning: 'bg-warning',
            info: 'bg-info',
            danger: 'bg-danger'
        };

        container.innerHTML = this.data.notifications.map((notification, index) => `
            <div class="list-group-item animate-slide-in-right" style="animation-delay: ${index * 100}ms">
                <div class="notification-item">
                    <div class="notification-icon ${typeColors[notification.type]}">
                        <i class="bi ${notification.icon}"></i>
                    </div>
                    <div class="notification-content">
                        <div class="notification-title">${notification.title}</div>
                        <div class="notification-text">${notification.message}</div>
                        <small class="text-muted">${notification.time}</small>
                    </div>
                </div>
            </div>
        `).join('');
    }

    setupInteractions() {
        // Stats card click handlers
        document.querySelectorAll('.stats-card').forEach(card => {
            card.addEventListener('click', () => {
                this.showStatsModal(card);
            });
        });

        // Chart period buttons
        document.querySelectorAll('input[name="period"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.updateChartPeriod(e.target.id);
            });
        });

        // Add tooltips to all elements with title attribute
        this.initializeTooltips();

        // Add real-time updates
        this.startRealTimeUpdates();
    }

    showStatsModal(card) {
        const title = card.querySelector('.stats-label').textContent;
        const value = card.querySelector('.stats-value').textContent;
        
        const modal = new bootstrap.Modal(document.createElement('div'));
        modal._element.innerHTML = `
            <div class="modal-dialog modal-lg">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">${title} Details</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="text-center mb-4">
                            <h2 class="display-4 text-gradient-primary">${value}</h2>
                            <p class="text-muted">Current ${title.toLowerCase()}</p>
                        </div>
                        <div class="row">
                            <div class="col-md-6">
                                <div class="card bg-light">
                                    <div class="card-body text-center">
                                        <h5>This Month</h5>
                                        <h3 class="text-primary">${value}</h3>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="card bg-light">
                                    <div class="card-body text-center">
                                        <h5>Last Month</h5>
                                        <h3 class="text-muted">$2,234,567</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal._element);
        modal.show();
        
        modal._element.addEventListener('hidden.bs.modal', () => {
            modal._element.remove();
        });
    }

    updateChartPeriod(periodId) {
        if (!this.charts.revenue) return;
        
        // Simulate different data for different periods
        const periods = {
            'period1': { months: 12, multiplier: 1 },
            'period2': { months: 6, multiplier: 1.2 },
            'period3': { months: 3, multiplier: 1.5 }
        };
        
        const period = periods[periodId];
        const newData = this.data.chartData.revenue.slice(0, period.months).map(val => val * period.multiplier);
        const newProfitData = this.data.chartData.profit.slice(0, period.months).map(val => val * period.multiplier);
        
        this.charts.revenue.data.labels = this.data.chartData.labels.slice(0, period.months);
        this.charts.revenue.data.datasets[0].data = newData;
        this.charts.revenue.data.datasets[1].data = newProfitData;
        this.charts.revenue.update('active');
    }

    initializeTooltips() {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    startRealTimeUpdates() {
        setInterval(() => {
            this.updateStatsWithAnimation();
        }, 30000); // Update every 30 seconds
    }

    updateStatsWithAnimation() {
        // Simulate small changes in stats
        this.data.stats.forEach((stat, index) => {
            const change = (Math.random() - 0.5) * 0.05; // ±2.5% change
            const currentValue = parseFloat(stat.value.replace(/[^0-9.]/g, ''));
            const newValue = currentValue * (1 + change);
            
            // Update the display
            const element = document.querySelectorAll('.stats-value')[index];
            if (element) {
                if (stat.value.includes('%')) {
                    element.textContent = newValue.toFixed(1) + '%';
                } else if (stat.value.includes('$')) {
                    element.textContent = '$' + this.formatNumber(Math.floor(newValue));
                } else {
                    element.textContent = this.formatNumber(Math.floor(newValue));
                }
                
                // Add pulse animation
                element.classList.add('animate-pulse');
                setTimeout(() => element.classList.remove('animate-pulse'), 1000);
            }
        });
    }

    startAnimations() {
        // Add staggered animations to cards
        const cards = document.querySelectorAll('.card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 100}ms`;
            card.classList.add('animate-fade-in-up');
        });
    }

    showLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.style.display = 'flex';
        }
    }

    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.style.display = 'none';
                overlay.style.opacity = '1';
            }, 300);
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BootstrapDashboard();
});

// Add some utility functions for enhanced UX
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K for search (you can implement search later)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            console.log('Search shortcut pressed');
        }
        
        // Ctrl/Cmd + R for refresh
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            location.reload();
        }
    });

    // Add click outside to close dropdowns
    document.addEventListener('click', function(e) {
        const dropdowns = document.querySelectorAll('.dropdown-menu.show');
        dropdowns.forEach(dropdown => {
            if (!dropdown.contains(e.target) && !dropdown.previousElementSibling.contains(e.target)) {
                bootstrap.Dropdown.getInstance(dropdown.previousElementSibling)?.hide();
            }
        });
    });
});
