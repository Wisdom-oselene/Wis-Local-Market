/**
 * WisMarket Unified Global Scripts
 * Shared UI Controller & State Interceptor
 */

document.addEventListener('DOMContentLoaded', () => {
    initAppCore();
    initCustomCursor();
    initScrollTracker();
    initNavbarScroll();
});

// App State Management Core
const WisApp = {
    getStorage(key) {
        return JSON.parse(localStorage.getItem(`wismarket_${key}`));
    },
    setStorage(key, value) {
        localStorage.setItem(`wismarket_${key}`, JSON.stringify(value));
    },
    getCurrentUser() {
        return this.getStorage('session');
    },
    logout() {
        localStorage.removeItem('wismarket_session');
        WisApp.showToast('Logged out successfully', 'info');
        setTimeout(() => window.location.href = 'index.html', 1000);
    },
    showToast(msg, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `glass-panel text-main border-glass p-3 position-fixed bottom-0 end-0 m-4 shadow-lg slide-in`;
        toast.style.zIndex = '99999';
        toast.style.borderLeft = `4px solid ${type === 'success' ? '#00f0ff' : '#ff0055'}`;
        toast.innerHTML = `<div class="d-flex align-items-center gap-2"><i class="fas ${type === 'success' ? 'fa-check-circle text-neon' : 'fa-exclamation-triangle text-danger'}"></i><span>${msg}</span></div>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
    }
};

function initAppCore() {
    // Inject global loader dismissal
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }, 800);
    }

    // Set Saved Theme State
    const currentUser = WisApp.getCurrentUser();
    const activeTheme = currentUser?.theme || localStorage.getItem('wismarket_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', activeTheme);

    // Contextual Navigation Render Execution
    renderDynamicNavbar(currentUser);
}

function renderDynamicNavbar(user) {
    const authZone = document.getElementById('navbar-auth-zone');
    if (!authZone) return;

    if (user) {
        const avatarSrc = user.profilePic || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80';
        authZone.innerHTML = `
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle d-flex align-items-center gap-2" href="#" id="userDrop" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    <img src="${avatarSrc}" width="32" height="32" class="rounded-circle border border-2 border-info" style="object-fit:cover;">
                    <span class="text-main fw-semibold">${user.username}</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end glass-panel shadow-lg border-glass p-2" aria-labelledby="userDrop">
                    <li><a class="dropdown-item rounded mb-1 text-main" href="dashboard.html"><i class="fas fa-columns me-2 text-neon"></i>Dashboard</a></li>
                    <li><a class="dropdown-item rounded mb-1 text-main" href="settings.html"><i class="fas fa-cog me-2 text-neon"></i>Settings</a></li>
                    <li><hr class="dropdown-divider border-glass"></li>
                    <li><a class="dropdown-item rounded text-danger" href="#" id="action-logout"><i class="fas fa-sign-out-alt me-2"></i>Logout</a></li>
                </ul>
            </li>
        `;
        document.getElementById('action-logout')?.addEventListener('click', (e) => {
            e.preventDefault();
            WisApp.logout();
        });
    } else {
        authZone.innerHTML = `
            <a href="login.html" class="btn text-main me-2">Login</a>
            <a href="register.html" class="btn btn-neon btn-sm px-3 py-2">Get Started</a>
        `;
    }
}

function toggleThemeGlobal() {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    localStorage.setItem('wismarket_theme', target);

    const user = WisApp.getCurrentUser();
    if (user) {
        user.theme = target;
        WisApp.setStorage('session', user);
        // Sync custom user db profile persistence layer
        const users = WisApp.getStorage('users') || [];
        const index = users.findIndex(u => u.email === user.email);
        if (index !== -1) {
            users[index].theme = target;
            WisApp.setStorage('users', users);
        }
    }
}

function initCustomCursor() {
    if (window.innerWidth < 768) return; // Skip mobile rendering
    const cursor = document.createElement('div');
    const dot = document.createElement('div');
    cursor.className = 'custom-cursor';
    dot.className = 'custom-cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(dot);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
    });
}

function initScrollTracker() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        bar.style.width = `${scrolled}%`;
    });
}

function initNavbarScroll() {
    const nav = document.querySelector('.navbar-wismarket');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}