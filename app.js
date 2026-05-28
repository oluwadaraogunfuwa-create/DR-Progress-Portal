// Data Storage
const DATA_KEY = 'drPortfolioData';

const defaultData = {
    education: [],
    projects: [],
    skills: []
};

// Load data from localStorage or use default
function loadData() {
    const stored = localStorage.getItem(DATA_KEY);
    return stored ? JSON.parse(stored) : defaultData;
}

// Save data to localStorage
function saveData(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

let portfolioData = loadData();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    renderDashboard();
    renderEducation();
    renderProjects();
    renderSkills();
    updateStats();
});

// Event Listeners Setup
function initializeEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;
            navigateToSection(section);
        });
    });

    // Education Form
    document.getElementById('toggle-edu-form').addEventListener('click', toggleForm('education-form'));
    document.getElementById('cancel-edu-form').addEventListener('click', () => toggleForm('education-form')());
    document.getElementById('education-form').addEventListener('submit', addEducation);

    // Project Form
    document.getElementById('toggle-proj-form').addEventListener('click', toggleForm('project-form'));
    document.getElementById('cancel-proj-form').addEventListener('click', () => toggleForm('project-form')());
    document.getElementById('project-form').addEventListener('submit', addProject);

    // Skills Form
    document.getElementById('toggle-skill-form').addEventListener('click', toggleForm('skill-form'));
    document.getElementById('cancel-skill-form').addEventListener('click', () => toggleForm('skill-form')());
    document.getElementById('skill-form').addEventListener('submit', addSkill);

    // Export
    document.getElementById('export-btn').addEventListener('click', exportPortfolio);
}

// Navigation
function navigateToSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionName).classList.add('active');

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionName) {
            link.classList.add('active');
        }
    });

    // Close any open forms
    document.getElementById('education-form').classList.add('hidden');
    document.getElementById('project-form').classList.add('hidden');
    document.getElementById('skill-form').classList.add('hidden');
}

// Toggle Form
function toggleForm(formId) {
    return function() {
        const form = document.getElementById(formId);
        form.classList.toggle('hidden');
        if (!form.classList.contains('hidden')) {
            form.reset();
            form.querySelector('input:first-child')?.focus();
        }
    };
}

// Add Education
function addEducation(e) {
    e.preventDefault();

    const education = {
        id: Date.now(),
        name: document.getElementById('edu-name').value,
        institution: document.getElementById('edu-institution').value,
        startDate: document.getElementById('edu-start-date').value,
        endDate: document.getElementById('edu-end-date').value,
        status: document.getElementById('edu-status').value,
        progress: parseInt(document.getElementById('edu-progress').value) || 0,
        skills: document.getElementById('edu-skills').value.split(',').map(s => s.trim()).filter(s => s),
        description: document.getElementById('edu-description').value
    };

    portfolioData.education.push(education);
    saveData(portfolioData);
    renderEducation();
    updateStats();
    document.getElementById('education-form').reset();
    document.getElementById('education-form').classList.add('hidden');
    showNotification('Education added successfully!');
}

// Delete Education
function deleteEducation(id) {
    if (confirm('Are you sure you want to delete this education entry?')) {
        portfolioData.education = portfolioData.education.filter(e => e.id !== id);
        saveData(portfolioData);
        renderEducation();
        updateStats();
        showNotification('Education deleted successfully!');
    }
}

// Render Education
function renderEducation() {
    const container = document.getElementById('education-list');
    
    if (portfolioData.education.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📚</div>
                <p>No education entries yet. Add your first course or certification!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = portfolioData.education.map(edu => `
        <div class="timeline-item ${edu.status}">
            <div class="timeline-header">
                <div>
                    <div class="timeline-title">${edu.name}</div>
                    <div class="timeline-institution">${edu.institution}</div>
                    <div class="timeline-dates">${formatDate(edu.startDate)} ${edu.endDate ? `- ${formatDate(edu.endDate)}` : '- Present'}</div>
                </div>
                <span class="status-badge ${edu.status}">${capitalizeFirst(edu.status)}</span>
            </div>
            
            ${edu.description ? `<div class="timeline-description">${edu.description}</div>` : ''}
            
            <div class="progress-container">
                <div class="progress-label">
                    <span>Progress</span>
                    <span>${edu.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-bar-inner" style="width: ${edu.progress}%"></div>
                </div>
            </div>
            
            ${edu.skills.length > 0 ? `
                <div class="skills-badge-container">
                    ${edu.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            ` : ''}
            
            <button class="delete-btn" onclick="deleteEducation(${edu.id})">Delete</button>
        </div>
    `).join('');
}

// Add Project
function addProject(e) {
    e.preventDefault();

    const project = {
        id: Date.now(),
        name: document.getElementById('proj-name').value,
        description: document.getElementById('proj-description').value,
        technologies: document.getElementById('proj-technologies').value.split(',').map(t => t.trim()).filter(t => t),
        startDate: document.getElementById('proj-start-date').value,
        endDate: document.getElementById('proj-end-date').value,
        status: document.getElementById('proj-status').value,
        progress: parseInt(document.getElementById('proj-progress').value) || 0,
        repository: document.getElementById('proj-repo').value,
        demo: document.getElementById('proj-demo').value
    };

    portfolioData.projects.push(project);
    saveData(portfolioData);
    renderProjects();
    updateStats();
    document.getElementById('project-form').reset();
    document.getElementById('project-form').classList.add('hidden');
    showNotification('Project added successfully!');
}

// Delete Project
function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        portfolioData.projects = portfolioData.projects.filter(p => p.id !== id);
        saveData(portfolioData);
        renderProjects();
        updateStats();
        showNotification('Project deleted successfully!');
    }
}

// Render Projects
function renderProjects() {
    const container = document.getElementById('projects-list');
    
    if (portfolioData.projects.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1;">
                <div class="empty-state">
                    <div class="empty-state-icon">🚀</div>
                    <p>No projects yet. Showcase your first project!</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = portfolioData.projects.map(proj => `
        <div class="project-card">
            <div class="project-header">
                <div class="project-title">${proj.name}</div>
                <span class="project-status ${proj.status}">${capitalizeFirst(proj.status)}</span>
                <div class="project-description">${proj.description}</div>
            </div>
            
            <div class="project-body">
                <div class="project-tech">
                    ${proj.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                
                <div class="project-dates">
                    ${formatDate(proj.startDate)} ${proj.endDate ? `- ${formatDate(proj.endDate)}` : '- Ongoing'}
                </div>
                
                <div class="project-progress">
                    <div class="progress-label">
                        <span>Progress</span>
                        <span>${proj.progress}%</span>
                    </div>
                    <div class="project-progress-bar">
                        <div class="project-progress-fill" style="width: ${proj.progress}%"></div>
                    </div>
                </div>
                
                <div class="project-footer">
                    ${proj.repository ? `<a href="${proj.repository}" class="project-repo" target="_blank">GitHub</a>` : ''}
                    ${proj.demo ? `<a href="${proj.demo}" class="project-demo" target="_blank">Live Demo</a>` : ''}
                    <button onclick="deleteProject(${proj.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add Skill
function addSkill(e) {
    e.preventDefault();

    const skill = {
        id: Date.now(),
        name: document.getElementById('skill-name').value,
        category: document.getElementById('skill-category').value,
        proficiency: parseInt(document.getElementById('skill-proficiency').value) || 0,
        years: parseFloat(document.getElementById('skill-years').value) || 0
    };

    portfolioData.skills.push(skill);
    saveData(portfolioData);
    renderSkills();
    updateStats();
    document.getElementById('skill-form').reset();
    document.getElementById('skill-form').classList.add('hidden');
    showNotification('Skill added successfully!');
}

// Delete Skill
function deleteSkill(id) {
    if (confirm('Are you sure you want to delete this skill?')) {
        portfolioData.skills = portfolioData.skills.filter(s => s.id !== id);
        saveData(portfolioData);
        renderSkills();
        updateStats();
        showNotification('Skill deleted successfully!');
    }
}

// Render Skills
function renderSkills() {
    const container = document.getElementById('skills-list');
    
    if (portfolioData.skills.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1;">
                <div class="empty-state">
                    <div class="empty-state-icon">⚙️</div>
                    <p>No skills added yet. Start building your skills profile!</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = portfolioData.skills.map(skill => `
        <div class="skill-card ${skill.category}">
            <div class="skill-name">${skill.name}</div>
            <div class="skill-category">${capitalizeFirst(skill.category)}</div>
            ${skill.years > 0 ? `<div class="skill-years">📅 ${skill.years} year${skill.years !== 1 ? 's' : ''}</div>` : ''}
            
            <div class="skill-proficiency">Proficiency: ${skill.proficiency}%</div>
            <div class="skill-bar">
                <div class="skill-bar-fill" style="width: ${skill.proficiency}%"></div>
            </div>
            
            <div class="skill-actions">
                <button class="skill-delete" onclick="deleteSkill(${skill.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

// Dashboard Rendering
function renderDashboard() {
    updateProgressChart();
}

// Update Stats
function updateStats() {
    const totalEducation = portfolioData.education.length;
    const totalProjects = portfolioData.projects.length;
    const totalSkills = portfolioData.skills.length;
    const totalHours = calculateTotalHours();
    const overallProgress = calculateOverallProgress();

    document.getElementById('total-education').textContent = totalEducation;
    document.getElementById('total-projects').textContent = totalProjects;
    document.getElementById('total-skills').textContent = totalSkills;
    document.getElementById('total-hours').textContent = totalHours;
    document.getElementById('overall-progress').style.width = `${overallProgress}%`;
    document.getElementById('progress-percentage').textContent = overallProgress;
}

// Calculate Overall Progress
function calculateOverallProgress() {
    const items = [...portfolioData.education, ...portfolioData.projects];
    if (items.length === 0) return 0;
    const totalProgress = items.reduce((sum, item) => sum + (item.progress || 0), 0);
    return Math.round(totalProgress / items.length);
}

// Calculate Total Hours
function calculateTotalHours() {
    let hours = 0;
    portfolioData.education.forEach(edu => {
        const start = new Date(edu.startDate);
        const end = edu.endDate ? new Date(edu.endDate) : new Date();
        const days = Math.floor((end - start) / (1000 * 60 * 60 * 24));
        hours += Math.max(days * 2, 10); // Assume 2 hours per day minimum 10 hours
    });
    portfolioData.projects.forEach(proj => {
        const start = new Date(proj.startDate);
        const end = proj.endDate ? new Date(proj.endDate) : new Date();
        const days = Math.floor((end - start) / (1000 * 60 * 60 * 24));
        hours += Math.max(days * 3, 20); // Assume 3 hours per day minimum 20 hours
    });
    return Math.round(hours);
}

// Chart Rendering
function updateProgressChart() {
    const canvas = document.getElementById('timelineChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const months = getLast6Months();
    const data = months.map(month => {
        const monthDate = new Date(month);
        const count = portfolioData.projects.filter(proj => {
            const projStart = new Date(proj.startDate);
            return projStart.getFullYear() === monthDate.getFullYear() &&
                   projStart.getMonth() === monthDate.getMonth();
        }).length;
        return count;
    });

    drawChart(ctx, months.map(m => new Date(m).toLocaleDateString('en-US', { month: 'short' })), data);
}

// Get Last 6 Months
function getLast6Months() {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        months.push(date.toISOString().split('T')[0]);
    }
    return months;
}

// Simple Chart Drawing
function drawChart(ctx, labels, data) {
    const canvas = ctx.canvas;
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const maxValue = Math.max(...data, 5);

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#1e293b';
    ctx.font = '12px sans-serif';

    // Draw axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(padding, padding);
    ctx.stroke();

    // Draw bars
    const barWidth = (width - 2 * padding) / labels.length;
    const barSpacing = barWidth * 0.8;

    data.forEach((value, index) => {
        const barHeight = (value / maxValue) * (height - 2 * padding);
        const x = padding + index * barWidth + (barWidth - barSpacing) / 2;
        const y = height - padding - barHeight;

        // Gradient
        const gradient = ctx.createLinearGradient(x, y, x, height - padding);
        gradient.addColorStop(0, '#6366f1');
        gradient.addColorStop(1, '#8b5cf6');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barSpacing, barHeight);

        // Label
        ctx.fillStyle = '#64748b';
        ctx.textAlign = 'center';
        ctx.fillText(labels[index], x + barSpacing / 2, height - padding + 20);

        // Value
        ctx.fillStyle = '#1e293b';
        ctx.fillText(value.toString(), x + barSpacing / 2, y - 10);
    });
}

// Export Portfolio
function exportPortfolio() {
    const dataStr = JSON.stringify(portfolioData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `portfolio-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    showNotification('Portfolio exported successfully!');
}

// Notification
function showNotification(message) {
    // Create a simple notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Utility Functions
function formatDate(dateStr) {
    if (!dateStr) return 'N/A';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).replace('-', ' ');
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Load sample data for demonstration (optional)
function loadSampleData() {
    if (portfolioData.education.length === 0 && portfolioData.projects.length === 0) {
        portfolioData = {
            education: [
                {
                    id: 1,
                    name: 'Full Stack Web Development',
                    institution: 'Dev Academy',
                    startDate: '2024-01-15',
                    endDate: '2024-06-15',
                    status: 'completed',
                    progress: 100,
                    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
                    description: 'Comprehensive bootcamp covering modern web development practices'
                },
                {
                    id: 2,
                    name: 'Advanced JavaScript',
                    institution: 'Pluralsight',
                    startDate: '2024-07-01',
                    endDate: '',
                    status: 'in-progress',
                    progress: 65,
                    skills: ['ES6+', 'Async/Await', 'Design Patterns'],
                    description: 'Deep dive into advanced JavaScript concepts and best practices'
                }
            ],
            projects: [
                {
                    id: 1,
                    name: 'E-Commerce Platform',
                    description: 'Full-stack e-commerce solution with payment integration',
                    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                    startDate: '2024-03-01',
                    endDate: '2024-05-30',
                    status: 'completed',
                    progress: 100,
                    repository: 'https://github.com',
                    demo: 'https://example.com'
                },
                {
                    id: 2,
                    name: 'Task Management App',
                    description: 'Collaborative task management with real-time updates',
                    technologies: ['Vue.js', 'Firebase', 'Tailwind CSS'],
                    startDate: '2024-06-01',
                    endDate: '',
                    status: 'in-progress',
                    progress: 75,
                    repository: 'https://github.com',
                    demo: ''
                }
            ],
            skills: [
                { id: 1, name: 'React', category: 'frontend', proficiency: 85, years: 1.5 },
                { id: 2, name: 'Node.js', category: 'backend', proficiency: 80, years: 1.5 },
                { id: 3, name: 'MongoDB', category: 'database', proficiency: 75, years: 1 },
                { id: 4, name: 'Docker', category: 'devops', proficiency: 60, years: 0.5 },
                { id: 5, name: 'JavaScript', category: 'frontend', proficiency: 90, years: 2 }
            ]
        };
        saveData(portfolioData);
    }
}

// Uncomment to load sample data on first visit
// loadSampleData();
