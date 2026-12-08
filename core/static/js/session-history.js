if (document.body.dataset.authHistoryGuard === 'true') {
    const logoutForm = document.getElementById('logoutForm');
    const loginUrl = document.body.dataset.loginUrl;
    const authenticatedUrl = window.location.href;
    let loggingOut = false;

    if (!logoutForm) {
        console.error('Cannot secure login history: logout form is missing.');
    } else {
        window.history.pushState({ glintAuthHistoryGuard: true }, '', authenticatedUrl);

        window.addEventListener('popstate', async event => {
            if (event.state?.glintAuthHistoryGuard || loggingOut) {
                return;
            }

            loggingOut = true;
            window.history.replaceState({ glintAuthHistoryGuard: true }, '', authenticatedUrl);

            try {
                const response = await fetch(logoutForm.action, {
                    method: 'POST',
                    body: new FormData(logoutForm),
                    credentials: 'same-origin',
                    cache: 'no-store',
                });
                if (!response.ok) {
                    throw new Error(`Logout request failed with status ${response.status}.`);
                }
                window.location.replace(loginUrl);
            } catch (error) {
                loggingOut = false;
                console.error('Unable to log out while navigating back.', error);
                window.history.pushState({ glintAuthHistoryGuard: true }, '', authenticatedUrl);
            }
        });
    }
}
