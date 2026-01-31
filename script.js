// Project Management Dashboard - Complete Version
class ProjectDashboard {
    constructor() {
        this.projects = [];
        this.editingProjectId = null;
        this.currentPage = 'dashboard';
        this.currentCalendarMonth = new Date().getMonth();
        this.currentCalendarYear = new Date().getFullYear();
        this.selectedCalendarDate = new Date();
        
        this.techColors = {
            'react': { bg: 'rgba(97, 218, 251, 0.1)', color: '#61dafb' },
            'node': { bg: 'rgba(104, 160, 99, 0.1)', color: '#68a063' },
            'python': { bg: 'rgba(53, 114, 165, 0.1)', color: '#3572a5' },
            'vue': { bg: 'rgba(65, 184, 131, 0.1)', color: '#41b883' },
            'angular': { bg: 'rgba(221, 27, 22, 0.1)', color: '#dd1b16' },
            'laravel': { bg: 'rgba(255, 45, 32, 0.1)', color: '#ff2d20' },
            'flutter': { bg: 'rgba(69, 199, 247, 0.1)', color: '#45c7f7' },
            'java': { bg: 'rgba(244, 124, 33, 0.1)', color: '#f47c21' }
        };
        
        this.techNames = {
            'react': 'React',
            'node': 'Node.js',
            'python': 'Python',
            'vue': 'Vue.js',
            'angular': 'Angular',
            'laravel': 'Laravel',
            'flutter': 'Flutter',
            'java': 'Java'
        };
        
        this.init();
    }
    
    async init() {
        await this.loadProjects();
        this.setupEventListeners();
        this.renderDashboard();
        this.updateStats();
        this.showLoading(false);
    }
    
    async loadProjects() {
        const savedProjects = localStorage.getItem('dev_projects');
        
        if (savedProjects) {
            this.projects = JSON.parse(savedProjects);
        } else {
            this.projects = this.getSampleProjects();
            this.saveProjects();
        }
    }
    
    getSampleProjects() {
        return [
            {
                id: 1,
                name: "E-Commerce Platform",
                description: "Platform e-commerce lengkap dengan sistem pembayaran, keranjang belanja, dan dashboard admin.",
                technology: "react",
                status: "completed",
                priority: "high",
                progress: 100,
                startDate: "2023-01-15",
                deadline: "2023-06-30",
                completionDate: "2023-06-25",
                url: "https://github.com/dev/ecommerce-platform",
                tags: ["react", "node", "mongodb", "stripe"],
                createdAt: "2023-01-10"
            },
            {
                id: 2,
                name: "AI Chatbot dengan NLP",
                description: "Chatbot cerdas yang menggunakan Natural Language Processing untuk memahami percakapan.",
                technology: "python",
                status: "in-progress",
                priority: "high",
                progress: 75,
                startDate: "2023-07-10",
                deadline: "2023-12-15",
                url: "https://github.com/dev/ai-chatbot",
                tags: ["python", "tensorflow", "nlp", "machine-learning"],
                createdAt: "2023-07-05"
            },
            {
                id: 3,
                name: "Aplikasi Mobile Banking",
                description: "Aplikasi perbankan mobile dengan fitur transfer, pembayaran, dan investasi.",
                technology: "flutter",
                status: "completed",
                priority: "medium",
                progress: 100,
                startDate: "2023-03-01",
                deadline: "2023-08-20",
                completionDate: "2023-08-15",
                url: "https://github.com/dev/mobile-banking",
                tags: ["flutter", "dart", "firebase", "rest-api"],
                createdAt: "2023-02-25"
            },
            {
                id: 4,
                name: "Blockchain Explorer",
                description: "Explorer untuk blockchain custom dengan visualisasi transaksi dan blok.",
                technology: "node",
                status: "in-progress",
                priority: "medium",
                progress: 60,
                startDate: "2023-09-01",
                deadline: "2024-02-28",
                url: "https://github.com/dev/blockchain-explorer",
                tags: ["node", "blockchain", "websocket", "express"],
                createdAt: "2023-08-25"
            },
            {
                id: 5,
                name: "Sistem Manajemen Rumah Sakit",
                description: "Sistem untuk mengelola data pasien, dokter, jadwal, dan rekam medis.",
                technology: "laravel",
                status: "pending",
                priority: "low",
                progress: 10,
                startDate: "2023-11-01",
                deadline: "2024-04-30",
                url: "https://github.com/dev/hospital-system",
                tags: ["laravel", "mysql", "jwt", "bootstrap"],
                createdAt: "2023-10-25"
            },
            {
                id: 6,
                name: "Platform E-Learning",
                description: "Platform pembelajaran online dengan video, kuis, dan sertifikat.",
                technology: "vue",
                status: "completed",
                priority: "medium",
                progress: 100,
                startDate: "2023-02-10",
                deadline: "2023-07-25",
                completionDate: "2023-07-20",
                url: "https://github.com/dev/elearning-platform",
                tags: ["vue", "nuxt", "video-streaming", "mongodb"],
                createdAt: "2023-02-01"
            }
        ];
    }
    
    saveProjects() {
        localStorage.setItem('dev_projects', JSON.stringify(this.projects));
    }
    
    setupEventListeners() {
        // Menu toggle
        document.getElementById('menu-toggle').addEventListener('click', () => {
            document.querySelector('.sidebar').classList.toggle('active');
        });
        
        // Navigation
        document.querySelectorAll('.sidebar-nav li').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                this.switchPage(page);
                
                document.querySelectorAll('.sidebar-nav li').forEach(li => {
                    li.classList.remove('active');
                });
                item.classList.add('active');
                
                if (window.innerWidth <= 900) {
                    document.querySelector('.sidebar').classList.remove('active');
                }
            });
        });
        
        // Theme toggle
        document.getElementById('theme-switch').addEventListener('change', (e) => {
            this.toggleTheme(e.target.checked);
        });
        
        // Add project button
        document.getElementById('add-project-btn').addEventListener('click', () => {
            this.openProjectModal();
        });
        
        // Close modal buttons
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeProjectModal();
            });
        });
        
        // Project form submission
        document.getElementById('project-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProject();
        });
        
        // Progress slider
        const progressSlider = document.getElementById('project-progress');
        const progressValue = document.getElementById('progress-value');
        if (progressSlider) {
            progressSlider.addEventListener('input', (e) => {
                progressValue.textContent = e.target.value + '%';
            });
        }
        
        // Tech selection
        document.querySelectorAll('.tech-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const tech = e.currentTarget.getAttribute('data-tech');
                document.querySelectorAll('.tech-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                e.currentTarget.classList.add('selected');
                document.getElementById('project-tech').value = tech;
            });
        });
        
        // Search input
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.filterProjects();
        });
        
        // Filter controls
        document.getElementById('filter-status').addEventListener('change', () => {
            this.filterProjects();
        });
        
        document.getElementById('filter-priority').addEventListener('change', () => {
            this.filterProjects();
        });
        
        document.getElementById('filter-tech').addEventListener('change', () => {
            this.filterProjects();
        });
        
        // Clear filters
        document.getElementById('clear-filters').addEventListener('click', () => {
            this.clearFilters();
        });
        
        // Notification button
        document.getElementById('notification-btn').addEventListener('click', () => {
            this.toggleNotifications();
        });
        
        // Close notifications
        document.querySelector('.close-notifications')?.addEventListener('click', () => {
            this.toggleNotifications(false);
        });
        
        // Mark all as read
        document.getElementById('mark-all-read')?.addEventListener('click', () => {
            this.markAllNotificationsRead();
        });
        
        // Refresh button
        document.getElementById('refresh-btn').addEventListener('click', () => {
            this.refreshDashboard();
        });
        
        // Export button
        document.getElementById('export-btn').addEventListener('click', () => {
            this.exportData();
        });
        
        // Tags filter
        document.querySelectorAll('.tag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                const selectedTag = e.currentTarget.getAttribute('data-tag');
                this.filterByTag(selectedTag);
            });
        });
        
        // Click outside modal
        window.addEventListener('click', (e) => {
            const modal = document.getElementById('project-modal');
            if (e.target === modal) {
                this.closeProjectModal();
            }
            
            const notificationPanel = document.getElementById('notification-panel');
            if (!notificationPanel.contains(e.target) && !document.getElementById('notification-btn').contains(e.target)) {
                notificationPanel.classList.remove('active');
            }
        });
        
        // Calendar navigation
        document.getElementById('prev-month')?.addEventListener('click', () => {
            this.navigateCalendar(-1);
        });
        
        document.getElementById('next-month')?.addEventListener('click', () => {
            this.navigateCalendar(1);
        });
        
        document.getElementById('today-btn')?.addEventListener('click', () => {
            this.goToToday();
        });
        
        // Calendar view change
        document.getElementById('calendar-view')?.addEventListener('change', (e) => {
            this.changeCalendarView(e.target.value);
        });
        
        // Analytics period change
        document.getElementById('analytics-period')?.addEventListener('change', (e) => {
            this.updateAnalytics(e.target.value);
        });
        
        // Chart type buttons
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const chartType = e.currentTarget.getAttribute('data-chart');
                this.changeChartType(chartType);
            });
        });
        
        // Settings
        document.getElementById('save-profile')?.addEventListener('click', () => {
            this.saveProfile();
        });
        
        document.getElementById('export-data')?.addEventListener('click', () => {
            this.exportSettingsData();
        });
        
        document.getElementById('backup-data')?.addEventListener('click', () => {
            this.backupData();
        });
        
        document.getElementById('reset-data')?.addEventListener('click', () => {
            this.resetData();
        });
        
        // Theme options
        document.querySelectorAll('.theme-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const theme = e.currentTarget.getAttribute('data-theme');
                this.changeTheme(theme);
            });
        });
        
        // Font size change
        document.getElementById('font-size')?.addEventListener('change', (e) => {
            this.changeFontSize(e.target.value);
        });
        
        // Add first project button
        document.getElementById('add-first-project')?.addEventListener('click', () => {
            this.openProjectModal();
        });
        
        // Initialize date inputs
        this.initDateInputs();
    }
    
    initDateInputs() {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        
        const nextWeek = new Date();
        nextWeek.setDate(nextWeek.getDate() + 7);
        const nextWeekStr = nextWeek.toISOString().split('T')[0];
        
        document.getElementById('project-start').min = todayStr;
        document.getElementById('project-deadline').min = todayStr;
        
        document.getElementById('project-start').value = todayStr;
        document.getElementById('project-deadline').value = nextWeekStr;
    }
    
    switchPage(page) {
        document.querySelectorAll('.page-content').forEach(p => {
            p.classList.remove('active');
        });
        
        const targetPage = document.getElementById(page + '-page');
        if (targetPage) {
            targetPage.classList.add('active');
        }
        
        const pageTitles = {
            'dashboard': 'Dashboard',
            'projects': 'Proyek Saya',
            'calendar': 'Kalender',
            'analytics': 'Analitik',
            'settings': 'Pengaturan'
        };
        
        document.getElementById('page-title').textContent = pageTitles[page];
        document.querySelector('.breadcrumb').innerHTML = 
            '<span>Dashboard</span> / <span>' + pageTitles[page] + '</span>';
        
        this.currentPage = page;
        
        switch(page) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'projects':
                this.renderProjects();
                break;
            case 'calendar':
                this.renderCalendar();
                break;
            case 'analytics':
                this.renderAnalytics();
                break;
            case 'settings':
                this.renderSettings();
                break;
        }
    }
    
    // ==================== DASHBOARD FUNCTIONS ====================
    renderDashboard() {
        this.updateStats();
        this.renderRecentProjects();
        this.renderRecentActivity();
        this.initDashboardCharts();
    }
    
    updateStats() {
        const total = this.projects.length;
        const completed = this.projects.filter(p => p.status === 'completed').length;
        const inProgress = this.projects.filter(p => p.status === 'in-progress').length;
        const late = this.projects.filter(p => {
            const daysRemaining = this.getDaysRemaining(p.deadline);
            return daysRemaining < 0 && p.status !== 'completed';
        }).length;
        
        document.getElementById('total-projects').textContent = total;
        document.getElementById('completed-projects').textContent = completed;
        document.getElementById('progress-projects').textContent = inProgress;
        document.getElementById('late-projects').textContent = late;
        
        document.querySelector('.project-count').textContent = total;
    }
    
    renderRecentProjects() {
        const container = document.getElementById('recent-projects');
        if (!container) return;
        
        const recentProjects = [...this.projects]
            .sort((a, b) => new Date(b.createdAt || b.startDate) - new Date(a.createdAt || a.startDate))
            .slice(0, 5);
        
        let html = '';
        recentProjects.forEach(project => {
            const techColor = this.techColors[project.technology] || { bg: 'rgba(100, 255, 218, 0.1)', color: '#64ffda' };
            const statusText = project.status === 'completed' ? 'Selesai' : 
                             project.status === 'in-progress' ? 'Proses' : 'Tertunda';
            
            html += '<div class="recent-project-item">' +
                   '<div class="recent-project-icon" style="background-color: ' + techColor.bg + '; color: ' + techColor.color + '">' +
                   '<i class="fas fa-code"></i>' +
                   '</div>' +
                   '<div class="recent-project-info">' +
                   '<h4>' + project.name + '</h4>' +
                   '<p>' + project.technology.toUpperCase() + ' • ' + this.formatDate(project.startDate) + '</p>' +
                   '</div>' +
                   '<span class="recent-project-status ' + project.status + '">' + statusText + '</span>' +
                   '</div>';
        });
        
        container.innerHTML = html;
    }
    
    renderRecentActivity() {
        const container = document.getElementById('recent-activity');
        if (!container) return;
        
        const activities = [
            {
                project: this.projects[1]?.name || 'AI Chatbot',
                action: 'Memperbarui progress menjadi 75%',
                time: '2 jam yang lalu',
                icon: 'fas fa-sync-alt',
                color: '#64ffda'
            },
            {
                project: this.projects[3]?.name || 'Blockchain Explorer',
                action: 'Menambahkan fitur visualisasi baru',
                time: '5 jam yang lalu',
                icon: 'fas fa-plus',
                color: '#007bff'
            },
            {
                project: this.projects[4]?.name || 'Sistem Rumah Sakit',
                action: 'Memperbaiki bug pada modul pasien',
                time: '1 hari yang lalu',
                icon: 'fas fa-bug',
                color: '#dc3545'
            },
            {
                project: this.projects[2]?.name || 'Mobile Banking',
                action: 'Menambahkan dokumentasi API',
                time: '2 hari yang lalu',
                icon: 'fas fa-book',
                color: '#28a745'
            }
        ];
        
        let html = '';
        activities.forEach(activity => {
            html += '<div class="activity-item">' +
                   '<div class="activity-icon" style="background-color: ' + activity.color + '20; color: ' + activity.color + ';">' +
                   '<i class="' + activity.icon + '"></i>' +
                   '</div>' +
                   '<div class="activity-content">' +
                   '<p><strong>' + activity.project + '</strong> - ' + activity.action + '</p>' +
                   '<span class="activity-time">' + activity.time + '</span>' +
                   '</div>' +
                   '</div>';
        });
        
        container.innerHTML = html;
    }
    
    initDashboardCharts() {
        // Status Chart
        const statusCtx = document.getElementById('status-chart');
        if (statusCtx && window.Chart) {
            const statusData = {
                completed: this.projects.filter(p => p.status === 'completed').length,
                inProgress: this.projects.filter(p => p.status === 'in-progress').length,
                pending: this.projects.filter(p => p.status === 'pending').length
            };
            
            new Chart(statusCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Selesai', 'Dalam Proses', 'Tertunda'],
                    datasets: [{
                        data: [statusData.completed, statusData.inProgress, statusData.pending],
                        backgroundColor: [
                            'rgba(40, 167, 69, 0.8)',
                            'rgba(255, 193, 7, 0.8)',
                            'rgba(108, 117, 125, 0.8)'
                        ],
                        borderColor: [
                            'rgb(40, 167, 69)',
                            'rgb(255, 193, 7)',
                            'rgb(108, 117, 125)'
                        ],
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: '#e6f1ff',
                                font: {
                                    family: 'Inter, sans-serif'
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // Timeline Chart
        const timelineCtx = document.getElementById('timeline-chart');
        if (timelineCtx && window.Chart) {
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
            const startedData = [2, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0];
            const completedData = [0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0];
            
            new Chart(timelineCtx, {
                type: 'line',
                data: {
                    labels: months.slice(0, 6),
                    datasets: [
                        {
                            label: 'Dimulai',
                            data: startedData.slice(0, 6),
                            borderColor: '#64ffda',
                            backgroundColor: 'rgba(100, 255, 218, 0.1)',
                            tension: 0.4,
                            fill: true
                        },
                        {
                            label: 'Selesai',
                            data: completedData.slice(0, 6),
                            borderColor: '#28a745',
                            backgroundColor: 'rgba(40, 167, 69, 0.1)',
                            tension: 0.4,
                            fill: true
                        }
                    ]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            labels: {
                                color: '#e6f1ff'
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: {
                                color: '#8892b0'
                            },
                            grid: {
                                color: 'rgba(100, 255, 218, 0.1)'
                            }
                        },
                        y: {
                            beginAtZero: true,
                            ticks: {
                                color: '#8892b0'
                            },
                            grid: {
                                color: 'rgba(100, 255, 218, 0.1)'
                            }
                        }
                    }
                }
            });
        }
    }
    
    // ==================== PROJECTS FUNCTIONS ====================
    renderProjects(filteredProjects = null) {
        const container = document.getElementById('projects-container');
        const emptyState = document.getElementById('empty-state');
        
        const projectsToRender = filteredProjects || this.projects;
        
        if (projectsToRender.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }
        
        emptyState.style.display = 'none';
        
        let html = '';
        projectsToRender.forEach(project => {
            const daysRemaining = this.getDaysRemaining(project.deadline);
            const techColor = this.techColors[project.technology] || { bg: 'rgba(100, 255, 218, 0.1)', color: '#64ffda' };
            const techName = this.techNames[project.technology] || project.technology;
            
            let statusClass = '', statusText = '';
            let priorityClass = '', priorityText = '';
            
            switch(project.status) {
                case 'completed':
                    statusClass = 'status-completed';
                    statusText = 'Selesai';
                    break;
                case 'in-progress':
                    statusClass = 'status-in-progress';
                    statusText = 'Dalam Proses';
                    break;
                case 'pending':
                    statusClass = 'status-pending';
                    statusText = 'Tertunda';
                    break;
            }
            
            switch(project.priority) {
                case 'high':
                    priorityClass = 'priority-high';
                    priorityText = 'Tinggi';
                    break;
                case 'medium':
                    priorityClass = 'priority-medium';
                    priorityText = 'Sedang';
                    break;
                case 'low':
                    priorityClass = 'priority-low';
                    priorityText = 'Rendah';
                    break;
            }
            
            const daysRemainingClass = daysRemaining < 0 ? 'text-danger' : daysRemaining < 7 ? 'text-warning' : '';
            const daysRemainingText = daysRemaining < 0 ? 'Terlambat' : daysRemaining + ' hari';
            
            html += '<div class="project-card" data-id="' + project.id + '">' +
                   '<div class="project-header">' +
                   '<div>' +
                   '<h3 class="project-title">' + project.name + '</h3>' +
                   '<span class="project-tech" style="background-color: ' + techColor.bg + '; color: ' + techColor.color + '">' +
                   techName +
                   '</span>' +
                   '</div>' +
                   '<div>' +
                   '<span class="project-priority ' + priorityClass + '">' + priorityText + '</span>' +
                   '<span class="project-status ' + statusClass + '">' + statusText + '</span>' +
                   '</div>' +
                   '</div>' +
                   '<p class="project-desc">' + project.description + '</p>' +
                   '<div class="project-progress">' +
                   '<div class="progress-bar">' +
                   '<div class="progress-fill" style="width: ' + project.progress + '%"></div>' +
                   '</div>' +
                   '<div class="progress-text">' +
                   '<span>Progress</span>' +
                   '<span>' + project.progress + '%</span>' +
                   '</div>' +
                   '</div>' +
                   '<div class="project-dates">' +
                   '<div class="date-item">' +
                   '<span class="date-label">Mulai</span>' +
                   '<span class="date-value">' + this.formatDate(project.startDate) + '</span>' +
                   '</div>' +
                   '<div class="date-item">' +
                   '<span class="date-label">Deadline</span>' +
                   '<span class="date-value">' + this.formatDate(project.deadline) + '</span>' +
                   '</div>' +
                   '<div class="date-item">' +
                   '<span class="date-label">Sisa Waktu</span>' +
                   '<span class="date-value ' + daysRemainingClass + '">' +
                   daysRemainingText +
                   '</span>' +
                   '</div>' +
                   '</div>';
            
            if (project.tags && project.tags.length > 0) {
                html += '<div class="project-tags">';
                project.tags.forEach(tag => {
                    html += '<span class="project-tag">' + tag + '</span>';
                });
                html += '</div>';
            }
            
            html += '<div class="project-footer">' +
                   '<div class="project-actions">' +
                   '<button class="action-btn edit-project" data-id="' + project.id + '">' +
                   '<i class="fas fa-edit"></i>' +
                   '</button>' +
                   '<button class="action-btn delete-project" data-id="' + project.id + '">' +
                   '<i class="fas fa-trash"></i>' +
                   '</button>' +
                   '</div>';
            
            if (project.url) {
                html += '<a href="' + project.url + '" target="_blank" class="project-url">Lihat Proyek</a>';
            }
            
            html += '</div></div>';
        });
        
        container.innerHTML = html;
        
        this.attachProjectActions();
    }
    
    attachProjectActions() {
        document.querySelectorAll('.edit-project').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const projectId = parseInt(btn.getAttribute('data-id'));
                this.editProject(projectId);
            });
        });
        
        document.querySelectorAll('.delete-project').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const projectId = parseInt(btn.getAttribute('data-id'));
                this.deleteProject(projectId);
            });
        });
    }
    
    filterProjects() {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const statusFilter = document.getElementById('filter-status').value;
        const priorityFilter = document.getElementById('filter-priority').value;
        const techFilter = document.getElementById('filter-tech').value;
        
        const filtered = this.projects.filter(project => {
            const matchesSearch = searchTerm === '' || 
                project.name.toLowerCase().includes(searchTerm) ||
                project.description.toLowerCase().includes(searchTerm) ||
                project.tags?.some(tag => tag.toLowerCase().includes(searchTerm));
            
            const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
            const matchesPriority = priorityFilter === 'all' || project.priority === priorityFilter;
            const matchesTech = techFilter === 'all' || project.technology === techFilter;
            
            return matchesSearch && matchesStatus && matchesPriority && matchesTech;
        });
        
        this.renderProjects(filtered);
    }
    
    clearFilters() {
        document.getElementById('search-input').value = '';
        document.getElementById('filter-status').value = 'all';
        document.getElementById('filter-priority').value = 'all';
        document.getElementById('filter-tech').value = 'all';
        this.renderProjects();
    }
    
    filterByTag(tag) {
        if (tag === 'all') {
            this.renderProjects();
            return;
        }
        
        const filtered = this.projects.filter(project => 
            project.technology === tag || 
            project.tags?.includes(tag)
        );
        
        this.renderProjects(filtered);
        
        document.querySelectorAll('.tag').forEach(t => {
            t.classList.remove('active');
        });
        document.querySelector('.tag[data-tag="' + tag + '"]').classList.add('active');
    }
    
    // ==================== CALENDAR FUNCTIONS ====================
    renderCalendar() {
        this.updateCalendarHeader();
        this.renderCalendarGrid();
        this.updateSelectedDateInfo(this.selectedCalendarDate);
    }
    
    updateCalendarHeader() {
        const monthNames = [
            'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        
        document.getElementById('current-month').textContent = 
            monthNames[this.currentCalendarMonth] + ' ' + this.currentCalendarYear;
    }
    
    renderCalendarGrid() {
        const container = document.getElementById('calendar-container');
        if (!container) return;
        
        const firstDay = new Date(this.currentCalendarYear, this.currentCalendarMonth, 1);
        const lastDay = new Date(this.currentCalendarYear, this.currentCalendarMonth + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDay = firstDay.getDay();
        
        const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        
        let html = '';
        
        dayNames.forEach(day => {
            html += '<div class="calendar-day-header">' + day.substring(0, 3) + '</div>';
        });
        
        for (let i = 0; i < startingDay; i++) {
            html += '<div class="calendar-day empty"></div>';
        }
        
        const today = new Date();
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(this.currentCalendarYear, this.currentCalendarMonth, day);
            const dateStr = date.toISOString().split('T')[0];
            const dayProjects = this.getProjectsForDate(dateStr);
            
            let dayClass = 'calendar-day';
            const isToday = date.getDate() === today.getDate() && 
                          date.getMonth() === today.getMonth() && 
                          date.getFullYear() === today.getFullYear();
            const isSelected = date.getDate() === this.selectedCalendarDate.getDate() && 
                             date.getMonth() === this.selectedCalendarDate.getMonth() && 
                             date.getFullYear() === this.selectedCalendarDate.getFullYear();
            
            if (isToday) dayClass += ' today';
            if (isSelected) dayClass += ' selected';
            if (dayProjects.length > 0) dayClass += ' has-projects';
            
            html += '<div class="' + dayClass + '" data-date="' + dateStr + '">' +
                   '<div class="day-number">' + day + '</div>' +
                   '<div class="day-events">' +
                   this.renderDayEvents(dayProjects) +
                   '</div>' +
                   '</div>';
        }
        
        container.innerHTML = html;
        
        this.attachCalendarDayEvents();
    }
    
    getProjectsForDate(dateStr) {
        return this.projects.filter(project => {
            const startDate = project.startDate;
            const deadline = project.deadline;
            const completionDate = project.completionDate;
            
            return startDate === dateStr || 
                   deadline === dateStr || 
                   completionDate === dateStr ||
                   (new Date(dateStr) >= new Date(startDate) && 
                    new Date(dateStr) <= new Date(deadline) &&
                    project.status === 'in-progress');
        });
    }
    
    renderDayEvents(projects) {
        if (projects.length === 0) return '';
        
        let eventsHTML = '';
        projects.slice(0, 2).forEach(project => {
            const isStartDate = project.startDate === this.currentDateStr;
            const isDeadline = project.deadline === this.currentDateStr;
            const isCompletion = project.completionDate === this.currentDateStr;
            
            let eventClass = 'day-event';
            if (isStartDate) eventClass += ' start';
            else if (isDeadline) eventClass += ' deadline';
            else if (isCompletion) eventClass += ' completed';
            else eventClass += ' progress';
            
            eventsHTML += '<div class="' + eventClass + '" title="' + project.name + '"></div>';
        });
        
        if (projects.length > 2) {
            eventsHTML += '<div class="day-event more" title="' + (projects.length - 2) + ' proyek lain">+' + (projects.length - 2) + '</div>';
        }
        
        return eventsHTML;
    }
    
    attachCalendarDayEvents() {
        document.querySelectorAll('.calendar-day:not(.empty)').forEach(day => {
            day.addEventListener('click', (e) => {
                const dateStr = day.getAttribute('data-date');
                this.selectedCalendarDate = new Date(dateStr);
                this.updateSelectedDateInfo(dateStr);
                this.renderCalendar();
            });
        });
    }
    
    updateSelectedDateInfo(dateStr) {
        const date = new Date(dateStr);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = date.toLocaleDateString('id-ID', options);
        
        const dayProjects = this.getProjectsForDate(dateStr);
        
        document.getElementById('selected-date').textContent = formattedDate;
        document.getElementById('selected-day-projects').textContent = 
            dayProjects.length + ' proyek terjadwal';
        
        this.renderDayEventsList(dayProjects);
    }
    
    renderDayEventsList(projects) {
        const container = document.getElementById('day-events');
        if (!container) return;
        
        if (projects.length === 0) {
            container.innerHTML = '<p class="text-muted">Tidak ada proyek terjadwal</p>';
            return;
        }
        
        let html = '';
        projects.forEach(project => {
            const isStartDate = project.startDate === this.currentDateStr;
            const isDeadline = project.deadline === this.currentDateStr;
            const isCompletion = project.completionDate === this.currentDateStr;
            
            const eventType = isStartDate ? 'Mulai Proyek' : 
                            isDeadline ? 'Deadline' : 
                            isCompletion ? 'Selesai' : 'Dalam Proses';
            
            const eventClass = isStartDate ? 'start' : 
                             isDeadline ? 'deadline' : 
                             isCompletion ? 'completed' : 'progress';
            
            html += '<div class="calendar-event-item">' +
                   '<span class="event-type ' + eventClass + '">' + eventType + '</span>' +
                   '<h5>' + project.name + '</h5>' +
                   '<p>' + project.description.substring(0, 60) + '...</p>' +
                   '<div class="calendar-event-meta">' +
                   '<span>' + project.technology.toUpperCase() + '</span>' +
                   '<span>' + project.progress + '% selesai</span>' +
                   '</div>' +
                   '</div>';
        });
        
        container.innerHTML = html;
    }
    
    navigateCalendar(direction) {
        this.currentCalendarMonth += direction;
        
        if (this.currentCalendarMonth < 0) {
            this.currentCalendarMonth = 11;
            this.currentCalendarYear--;
        } else if (this.currentCalendarMonth > 11) {
            this.currentCalendarMonth = 0;
            this.currentCalendarYear++;
        }
        
        this.renderCalendar();
    }
    
    goToToday() {
        const today = new Date();
        this.currentCalendarMonth = today.getMonth();
        this.currentCalendarYear = today.getFullYear();
        this.selectedCalendarDate = today;
        this.renderCalendar();
    }
    
    changeCalendarView(view) {
        // For future implementation of different views
        this.showNotification('Tampilan ' + view + ' akan diimplementasikan di versi berikutnya');
    }
    
    // ==================== ANALYTICS FUNCTIONS ====================
    renderAnalytics() {
        this.initAnalyticsCharts();
        this.updateAnalyticsMetrics();
    }
    
    initAnalyticsCharts() {
        this.initPerformanceChart();
        this.initTechDistributionChart();
        this.updateCompletionRate();
    }
    
    initPerformanceChart() {
        const ctx = document.getElementById('performance-chart');
        if (!ctx || !window.Chart) return;
        
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'];
        const completionRates = [85, 78, 92, 88, 95, 90];
        
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Completion Rate (%)',
                    data: completionRates,
                    borderColor: '#64ffda',
                    backgroundColor: 'rgba(100, 255, 218, 0.1)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#64ffda',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        labels: {
                            color: '#e6f1ff'
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: '#8892b0'
                        },
                        grid: {
                            color: 'rgba(100, 255, 218, 0.1)'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            color: '#8892b0'
                        },
                        grid: {
                            color: 'rgba(100, 255, 218, 0.1)'
                        }
                    }
                }
            }
        });
    }
    
    initTechDistributionChart() {
        const ctx = document.getElementById('tech-distribution-chart');
        if (!ctx || !window.Chart) return;
        
        const techCount = {};
        this.projects.forEach(project => {
            techCount[project.technology] = (techCount[project.technology] || 0) + 1;
        });
        
        const colors = {
            'react': 'rgba(97, 218, 251, 0.8)',
            'node': 'rgba(104, 160, 99, 0.8)',
            'python': 'rgba(53, 114, 165, 0.8)',
            'vue': 'rgba(65, 184, 131, 0.8)',
            'laravel': 'rgba(255, 45, 32, 0.8)',
            'flutter': 'rgba(69, 199, 247, 0.8)',
            'java': 'rgba(244, 124, 33, 0.8)'
        };
        
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: Object.keys(techCount).map(tech => 
                    this.techNames[tech] || tech.charAt(0).toUpperCase() + tech.slice(1)
                ),
                datasets: [{
                    data: Object.values(techCount),
                    backgroundColor: Object.keys(techCount).map(tech => 
                        colors[tech] || 'rgba(100, 255, 218, 0.8)'
                    ),
                    borderWidth: 2,
                    borderColor: '#112240'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#e6f1ff',
                            font: {
                                family: 'Inter, sans-serif'
                            }
                        }
                    }
                }
            }
        });
    }
    
    updateCompletionRate() {
        const total = this.projects.length;
        const completed = this.projects.filter(p => p.status === 'completed').length;
        const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        document.querySelector('.rate-value').textContent = completionRate + '%';
        document.querySelectorAll('.rate-stat .stat-value')[0].textContent = total;
        document.querySelectorAll('.rate-stat .stat-value')[1].textContent = completed;
        document.querySelectorAll('.rate-stat .stat-value')[2].textContent = 
            this.projects.filter(p => p.status === 'in-progress').length;
    }
    
    updateAnalyticsMetrics() {
        // Calculate average days to complete
        const completedProjects = this.projects.filter(p => p.status === 'completed');
        let totalDays = 0;
        
        completedProjects.forEach(project => {
            if (project.startDate && project.completionDate) {
                const start = new Date(project.startDate);
                const end = new Date(project.completionDate);
                const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
                totalDays += days;
            }
        });
        
        const avgDays = completedProjects.length > 0 ? 
            Math.round(totalDays / completedProjects.length) : 0;
        
        // Calculate on-time delivery rate
        const onTimeProjects = completedProjects.filter(project => {
            if (project.deadline && project.completionDate) {
                const deadline = new Date(project.deadline);
                const completion = new Date(project.completionDate);
                return completion <= deadline;
            }
            return false;
        });
        
        const onTimeRate = completedProjects.length > 0 ? 
            Math.round((onTimeProjects.length / completedProjects.length) * 100) : 0;
        
        // Update metric displays
        const metricValues = document.querySelectorAll('.metric-value');
        if (metricValues.length >= 4) {
            metricValues[0].textContent = avgDays + ' hari';
            metricValues[1].textContent = onTimeRate + '%';
            
            // Average technologies per project
            const totalTechs = this.projects.reduce((sum, project) => {
                return sum + (project.tags ? project.tags.length : 0);
            }, 0);
            const avgTechs = this.projects.length > 0 ? 
                (totalTechs / this.projects.length).toFixed(1) : '0';
            metricValues[2].textContent = avgTechs;
            
            // Average issues (placeholder)
            metricValues[3].textContent = '3.2';
        }
    }
    
    updateAnalytics(period) {
        this.showNotification('Analitik untuk ' + period + ' hari diperbarui');
        // In a real app, this would fetch new data based on the period
    }
    
    changeChartType(chartType) {
        document.querySelectorAll('.chart-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
        
        this.showNotification('Tampilan grafik diubah ke ' + chartType);
    }
    
    // ==================== SETTINGS FUNCTIONS ====================
    renderSettings() {
        this.loadSettings();
    }
    
    loadSettings() {
        const settings = JSON.parse(localStorage.getItem('dev_settings') || '{}');
        
        // Load user profile
        if (settings.userName) {
            document.getElementById('user-name').value = settings.userName;
        }
        if (settings.userEmail) {
            document.getElementById('user-email').value = settings.userEmail;
        }
        if (settings.userRole) {
            document.getElementById('user-role').value = settings.userRole;
        }
        
        // Load notification settings
        if (settings.emailNotif !== undefined) {
            document.getElementById('email-notif').checked = settings.emailNotif;
        }
        if (settings.projectNotif !== undefined) {
            document.getElementById('project-notif').checked = settings.projectNotif;
        }
        if (settings.deadlineNotif !== undefined) {
            document.getElementById('deadline-notif').checked = settings.deadlineNotif;
        }
        
        // Load theme
        if (settings.theme) {
            this.setThemeActive(settings.theme);
        }
        
        // Load font size
        if (settings.fontSize) {
            document.getElementById('font-size').value = settings.fontSize;
        }
    }
    
    saveProfile() {
        const settings = {
            userName: document.getElementById('user-name').value,
            userEmail: document.getElementById('user-email').value,
            userRole: document.getElementById('user-role').value,
            emailNotif: document.getElementById('email-notif').checked,
            projectNotif: document.getElementById('project-notif').checked,
            deadlineNotif: document.getElementById('deadline-notif').checked,
            theme: document.querySelector('.theme-option.active')?.getAttribute('data-theme') || 'dark',
            fontSize: document.getElementById('font-size').value
        };
        
        localStorage.setItem('dev_settings', JSON.stringify(settings));
        this.showNotification('Profil berhasil disimpan!');
    }
    
    changeTheme(theme) {
        this.setThemeActive(theme);
        
        if (theme === 'dark') {
            this.toggleTheme(true);
        } else if (theme === 'light') {
            this.toggleTheme(false);
        } else if (theme === 'blue') {
            this.applyBlueTheme();
        }
        
        this.saveProfile();
    }
    
    setThemeActive(theme) {
        document.querySelectorAll('.theme-option').forEach(option => {
            option.classList.remove('active');
        });
        document.querySelector('.theme-option[data-theme="' + theme + '"]').classList.add('active');
    }
    
    applyBlueTheme() {
        document.documentElement.style.setProperty('--primary-dark', '#0d1b2a');
        document.documentElement.style.setProperty('--primary', '#1b263b');
        document.documentElement.style.setProperty('--secondary', '#415a77');
        document.documentElement.style.setProperty('--accent', '#4cc9f0');
        document.documentElement.style.setProperty('--text-primary', '#e0e1dd');
        document.documentElement.style.setProperty('--text-secondary', '#778da9');
    }
    
    changeFontSize(size) {
        const sizes = {
            'small': '14px',
            'medium': '16px',
            'large': '18px'
        };
        
        document.documentElement.style.setProperty('--font-size', sizes[size]);
        this.saveProfile();
    }
    
    exportSettingsData() {
        const data = {
            projects: this.projects,
            settings: JSON.parse(localStorage.getItem('dev_settings') || '{}'),
            exportDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        
        const today = new Date().toISOString().split('T')[0];
        const exportFileDefaultName = 'dev-dashboard-backup-' + today + '.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        this.showNotification('Data berhasil diexport!');
    }
    
    backupData() {
        localStorage.setItem('dev_backup', JSON.stringify(this.projects));
        this.showNotification('Backup data berhasil dibuat!');
    }
    
    resetData() {
        if (confirm('Apakah Anda yakin ingin mereset semua data? Tindakan ini tidak dapat dibatalkan.')) {
            localStorage.removeItem('dev_projects');
            localStorage.removeItem('dev_settings');
            this.projects = this.getSampleProjects();
            this.saveProjects();
            this.loadSettings();
            this.renderProjects();
            this.updateStats();
            this.showNotification('Data berhasil direset ke default!');
        }
    }
    
    // ==================== COMMON FUNCTIONS ====================
    openProjectModal(projectId = null) {
        this.editingProjectId = projectId;
        const modal = document.getElementById('project-modal');
        
        if (projectId) {
            document.getElementById('modal-title').textContent = 'Edit Proyek';
            const project = this.projects.find(p => p.id === projectId);
            
            if (project) {
                document.getElementById('project-name').value = project.name;
                document.getElementById('project-desc').value = project.description;
                document.getElementById('project-tech').value = project.technology;
                document.getElementById('project-status').value = project.status;
                document.getElementById('project-priority').value = project.priority;
                document.getElementById('project-start').value = project.startDate;
                document.getElementById('project-deadline').value = project.deadline;
                document.getElementById('project-progress').value = project.progress;
                document.getElementById('progress-value').textContent = project.progress + '%';
                document.getElementById('project-url').value = project.url || '';
                document.getElementById('project-tags').value = project.tags?.join(', ') || '';
                
                document.querySelectorAll('.tech-option').forEach(option => {
                    option.classList.remove('selected');
                    if (option.getAttribute('data-tech') === project.technology) {
                        option.classList.add('selected');
                    }
                });
            }
        } else {
            document.getElementById('modal-title').textContent = 'Tambah Proyek Baru';
            document.getElementById('project-form').reset();
            this.initDateInputs();
            document.getElementById('project-progress').value = 0;
            document.getElementById('progress-value').textContent = '0%';
            document.querySelectorAll('.tech-option').forEach(opt => {
                opt.classList.remove('selected');
            });
        }
        
        modal.classList.add('active');
    }
    
    closeProjectModal() {
        document.getElementById('project-modal').classList.remove('active');
        this.editingProjectId = null;
    }
    
    saveProject() {
        const projectData = {
            name: document.getElementById('project-name').value,
            description: document.getElementById('project-desc').value,
            technology: document.getElementById('project-tech').value,
            status: document.getElementById('project-status').value,
            priority: document.getElementById('project-priority').value,
            progress: parseInt(document.getElementById('project-progress').value),
            startDate: document.getElementById('project-start').value,
            deadline: document.getElementById('project-deadline').value,
            url: document.getElementById('project-url').value,
            tags: document.getElementById('project-tags').value ? 
                  document.getElementById('project-tags').value.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
            createdAt: new Date().toISOString().split('T')[0]
        };
        
        if (projectData.status === 'completed' && projectData.progress === 100) {
            projectData.completionDate = new Date().toISOString().split('T')[0];
        } else {
            projectData.completionDate = null;
        }
        
        if (this.editingProjectId) {
            const index = this.projects.findIndex(p => p.id === this.editingProjectId);
            if (index !== -1) {
                projectData.id = this.editingProjectId;
                this.projects[index] = projectData;
                this.showNotification('Proyek berhasil diperbarui!');
            }
        } else {
            const newId = this.projects.length > 0 ? Math.max(...this.projects.map(p => p.id)) + 1 : 1;
            projectData.id = newId;
            this.projects.push(projectData);
            this.showNotification('Proyek berhasil ditambahkan!');
        }
        
        this.saveProjects();
        this.closeProjectModal();
        this.renderProjects();
        this.updateStats();
        
        if (this.currentPage === 'dashboard') {
            this.renderRecentProjects();
            this.initDashboardCharts();
        } else if (this.currentPage === 'calendar') {
            this.renderCalendar();
        } else if (this.currentPage === 'analytics') {
            this.renderAnalytics();
        }
    }
    
    editProject(projectId) {
        this.openProjectModal(projectId);
    }
    
    deleteProject(projectId) {
        if (confirm('Apakah Anda yakin ingin menghapus proyek ini?')) {
            this.projects = this.projects.filter(p => p.id !== projectId);
            this.saveProjects();
            this.renderProjects();
            this.updateStats();
            this.showNotification('Proyek berhasil dihapus!');
        }
    }
    
    toggleNotifications(show = null) {
        const panel = document.getElementById('notification-panel');
        if (show === null) {
            show = !panel.classList.contains('active');
        }
        
        if (show) {
            panel.classList.add('active');
            this.loadNotifications();
        } else {
            panel.classList.remove('active');
        }
    }
    
    loadNotifications() {
        const container = document.querySelector('.notification-list');
        if (!container) return;
        
        const notifications = [
            {
                id: 1,
                title: 'Deadline Mendekati',
                message: 'Proyek "Blockchain Explorer" deadline dalam 7 hari',
                time: '2 jam yang lalu',
                unread: true,
                type: 'deadline'
            },
            {
                id: 2,
                title: 'Proyek Selesai',
                message: 'Proyek "E-Commerce Platform" telah selesai',
                time: '1 hari yang lalu',
                unread: true,
                type: 'success'
            },
            {
                id: 3,
                title: 'Progress Update',
                message: 'Progress proyek "AI Chatbot" mencapai 75%',
                time: '2 hari yang lalu',
                unread: false,
                type: 'info'
            },
            {
                id: 4,
                title: 'Proyek Baru',
                message: 'Proyek "Sistem Rumah Sakit" telah ditambahkan',
                time: '3 hari yang lalu',
                unread: false,
                type: 'add'
            }
        ];
        
        let html = '';
        notifications.forEach(notif => {
            html += '<div class="notification-item ' + (notif.unread ? 'unread' : '') + '">' +
                   '<div class="notification-content">' +
                   '<h5>' + notif.title + '</h5>' +
                   '<p>' + notif.message + '</p>' +
                   '<span class="notification-time">' + notif.time + '</span>' +
                   '</div>' +
                   '</div>';
        });
        
        container.innerHTML = html;
        
        const unreadCount = notifications.filter(n => n.unread).length;
        document.querySelector('.notification-count').textContent = unreadCount;
    }
    
    markAllNotificationsRead() {
        document.querySelectorAll('.notification-item').forEach(item => {
            item.classList.remove('unread');
        });
        document.querySelector('.notification-count').textContent = '0';
        this.showNotification('Semua notifikasi ditandai dibaca');
    }
    
    refreshDashboard() {
        this.showLoading(true);
        
        setTimeout(() => {
            this.updateStats();
            this.renderRecentProjects();
            this.renderRecentActivity();
            this.initDashboardCharts();
            this.showLoading(false);
            this.showNotification('Dashboard diperbarui!');
        }, 1000);
    }
    
    exportData() {
        const dataStr = JSON.stringify(this.projects, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        
        const today = new Date().toISOString().split('T')[0];
        const exportFileDefaultName = 'dev-projects-' + today + '.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        this.showNotification('Data berhasil diexport!');
    }
    
    toggleTheme(isDark) {
        if (isDark) {
            document.documentElement.style.setProperty('--primary-dark', '#0a192f');
            document.documentElement.style.setProperty('--primary', '#112240');
            document.documentElement.style.setProperty('--secondary', '#233554');
            document.documentElement.style.setProperty('--text-primary', '#e6f1ff');
            document.documentElement.style.setProperty('--text-secondary', '#8892b0');
            document.documentElement.style.setProperty('--border-color', 'rgba(100, 255, 218, 0.1)');
        } else {
            document.documentElement.style.setProperty('--primary-dark', '#f8f9fa');
            document.documentElement.style.setProperty('--primary', '#ffffff');
            document.documentElement.style.setProperty('--secondary', '#e9ecef');
            document.documentElement.style.setProperty('--text-primary', '#212529');
            document.documentElement.style.setProperty('--text-secondary', '#6c757d');
            document.documentElement.style.setProperty('--border-color', 'rgba(0, 0, 0, 0.1)');
        }
    }
    
    showNotification(message) {
        const toast = document.getElementById('notification-toast');
        const toastMessage = document.getElementById('toast-message');
        
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    showLoading(show) {
        const overlay = document.getElementById('loading-overlay');
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }
    
    formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    }
    
    getDaysRemaining(deadline) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const deadlineDate = new Date(deadline);
        deadlineDate.setHours(0, 0, 0, 0);
        const diffTime = deadlineDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.projectDashboard = new ProjectDashboard();
});