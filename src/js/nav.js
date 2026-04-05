document.addEventListener('DOMContentLoaded', () => {
    // Lucide Icons Initialization
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Role Management
    const userRole = localStorage.getItem('fintrust-role') || 'taxpayer';
    updateNavForRole(userRole);

    // Theme Management
    const initTheme = () => {
        const savedTheme = localStorage.getItem('fintrust-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeToggleUI(savedTheme);
    };

    const toggleTheme = () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('fintrust-theme', newTheme);
        updateThemeToggleUI(newTheme);
    };

    const updateThemeToggleUI = (theme) => {
        const icons = document.querySelectorAll('#theme-icon');
        icons.forEach(container => {
            container.innerHTML = theme === 'light' 
                ? '<i data-lucide="moon"></i>' 
                : '<i data-lucide="sun"></i>';
        });
        if (window.lucide) window.lucide.createIcons();
    };

    // Attach Theme Toggle Listeners
    const themeBtns = document.querySelectorAll('#theme-toggle');
    themeBtns.forEach(btn => btn.addEventListener('click', toggleTheme));

    // Role-specific Nav Items
    function updateNavForRole(role) {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        let html = `
            <a href="${role}-dashboard.html" class="nav-item">Dashboard</a>
            <a href="explore.html" class="nav-item">Explore</a>
            <a href="upload.html" class="nav-item">${role === 'ca' ? 'Verify Doc' : 'Upload'}</a>
            <a href="messaging.html" class="nav-item">Messages</a>
        `;
        navLinks.innerHTML = html;

        // Update active state
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const items = document.querySelectorAll('.nav-item');
        items.forEach(item => {
            if (item.getAttribute('href') === currentPath) {
                item.classList.add('active');
            }
        });
    }

    // Logout Functionality
    const profileCircle = document.querySelector('.profile-circle');
    if (profileCircle && !window.location.pathname.includes('index.html')) {
        profileCircle.addEventListener('contextmenu', (e) => {
            e.preventDefault();
            if (confirm('Logout from FinTrust?')) {
                localStorage.removeItem('fintrust-role');
                window.location.href = 'index.html';
            }
        });
    }

    // Auth Nav Active State
    const authLinks = document.querySelectorAll('.auth-nav a');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    authLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // Dummy Search Logic
    const searchInput = document.querySelector('.search-input');
    const mainContent = document.querySelector('.main-content');
    
    if (searchInput && mainContent) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value;
                if (query.trim() === '') {
                    mainContent.classList.remove('search-active');
                    return;
                }
                
                mainContent.classList.add('search-active');
                
                let noResults = document.querySelector('.no-results');
                if (!noResults) {
                   noResults = document.createElement('div');
                   noResults.className = 'no-results fade-in';
                   noResults.innerHTML = `
                        <div class="card" style="padding: 4rem; text-align: center; border-radius: 2rem;">
                            <i data-lucide="search-x" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 2rem;"></i>
                            <h3 class="text-xl font-bold">No results for "${query}"</h3>
                            <p class="text-secondary mt-2">Try searching for "Market", "Tax", or "Portfolio".</p>
                            <button class="btn btn-primary mt-6" onclick="location.reload()">Clear Search</button>
                        </div>
                   `;
                   mainContent.appendChild(noResults);
                   if (window.lucide) window.lucide.createIcons();
                } else {
                   noResults.querySelector('h3').innerText = `No results for "${query}"`;
                }
            }
        });
    }

    // Initialize
    initTheme();
});
