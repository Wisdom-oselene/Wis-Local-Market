/**
 * WisMarket Settings Processor Script
 * Interfaces with localized profile variables.
 */

document.addEventListener('DOMContentLoaded', () => {
    checkAuthGate();
    initSettingsWorkspace();
});

function initSettingsWorkspace() {
    const settingsForm = document.getElementById('form-settings-profile');
    if (!settingsForm) return;

    const user = WisApp.getCurrentUser();

    // Fill structural interface parameters with context data
    document.getElementById('settings-username').value = user.username || '';
    document.getElementById('settings-bio').value = user.bio || '';

    const preview = document.getElementById('settings-avatar-preview');
    if (preview && user.profilePic) {
        preview.src = user.profilePic;
    }

    // Capture file system buffer base64 string serialization conversion tracks
    const fileInput = document.getElementById('settings-avatar-file');
    fileInput?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                preview.src = reader.result;
                // Assign volatile variable cache
                preview.dataset.buffer = reader.result;
            };
            reader.readAsDataURL(file);
        }
    });

    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nextUser = {
            ...user,
            username: document.getElementById('settings-username').value.trim(),
            bio: document.getElementById('settings-bio').value.trim(),
        };

        const imageBuffer = preview.dataset.buffer;
        if (imageBuffer) {
            nextUser.profilePic = imageBuffer;
        }

        // Commit updates to mock persistence layout
        WisApp.setStorage('session', nextUser);

        const users = WisApp.getStorage('users') || [];
        const idx = users.findIndex(u => u.email === user.email);
        if (idx !== -1) {
            users[idx] = nextUser;
            WisApp.setStorage('users', users);
        }

        WisApp.showToast('Profile configuration records updated.');
        setTimeout(() => window.location.reload(), 1000);
    });
}