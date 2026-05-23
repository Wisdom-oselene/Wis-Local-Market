/**
 * WisMarket Core Auth Framework
 * Guards system routing via Client-Side LocalStorage Keys
 */

document.addEventListener('DOMContentLoaded', () => {
    initAuthForms();
});

function initAuthForms() {
    const loginForm = document.getElementById('form-login');
    const registerForm = document.getElementById('form-register');

    // Password view toggle event binder
    document.querySelectorAll('.toggle-password-view').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                input.type = 'password';
                btn.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
    });

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const pass = document.getElementById('login-pass').value;

            const users = WisApp.getStorage('users') || [];
            const user = users.find(u => u.email === email && u.password === pass);

            if (user) {
                WisApp.setStorage('session', user);
                WisApp.showToast(`Welcome back, ${user.username}!`);
                setTimeout(() => window.location.href = 'dashboard.html', 1200);
            } else {
                WisApp.showToast('Invalid profile credentials verification matrix.', 'error');
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('reg-user').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const password = document.getElementById('reg-pass').value;

            const users = WisApp.getStorage('users') || [];
            if (users.some(u => u.email === email)) {
                WisApp.showToast('An account with this email address already exists.', 'error');
                return;
            }

            const newUser = {
                username,
                email,
                password,
                profilePic: '',
                bio: 'A passionate WisMarket digital merchant.',
                theme: 'dark',
                accent: '#00f0ff'
            };

            users.push(newUser);
            WisApp.setStorage('users', users);
            WisApp.setStorage('session', newUser);

            WisApp.showToast('Account creation successfully authenticated!');
            setTimeout(() => window.location.href = 'dashboard.html', 1200);
        });
    }
}

// Global Interceptor check method for secured view panels
function checkAuthGate() {
    if (!WisApp.getCurrentUser()) {
        window.location.href = 'login.html';
    }
}