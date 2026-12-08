document.querySelectorAll('[data-password-toggle]').forEach(button => {
    button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.passwordToggle);
        if (!input) {
            return;
        }

        const isVisible = input.type === 'text';
        input.type = isVisible ? 'password' : 'text';
        button.setAttribute('aria-pressed', String(!isVisible));
        button.setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
        button.querySelector('i').classList.toggle('fa-eye', isVisible);
        button.querySelector('i').classList.toggle('fa-eye-slash', !isVisible);
    });
});

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    const clearLoginCredentials = () => {
        loginForm.querySelectorAll('input[type="text"], input[type="password"]').forEach(input => {
            input.value = '';
        });
    };

    window.addEventListener('pageshow', clearLoginCredentials);
    window.setTimeout(clearLoginCredentials, 0);
}
