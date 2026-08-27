const { loadLoadedPage } = require('../helpers/loadPage');

describe('index.html auth button', () => {
    const load = async (isLoggedIn) => {
        const dom = await loadLoadedPage('index.html', { storage: { isLoggedIn: String(isLoggedIn) } });
        return dom.window;
    };

    const button = (window) => window.document.getElementById('authButton');

    it('offers registration when the visitor is not logged in', async () => {
        const window = await load(false);
        const authButton = button(window);

        expect(authButton.textContent).toBe('Register');
        expect(authButton.getAttribute('href')).toBe('registration.html');
    });

    it('offers logout when the visitor is logged in', async () => {
        const window = await load(true);

        expect(button(window).textContent).toBe('Log Out');
        expect(button(window).getAttribute('href')).toBe('#');
    });

    it('treats any non-"true" flag as logged out', async () => {
        const window = await load('yes');

        expect(button(window).textContent).toBe('Register');
    });

    it('logs out on click: clears the flag, alerts, and shows Register', async () => {
        const window = await load(true);

        button(window).click();

        expect(window.localStorage.getItem('isLoggedIn')).toBe('false');
        expect(window.alertMock).toHaveBeenCalledWith('Logged out successfully!');
        expect(button(window).textContent).toBe('Register');
        expect(button(window).getAttribute('href')).toBe('registration.html');
    });

    it('does not alert or change storage when clicked while logged out', async () => {
        const window = await load(false);

        button(window).click();

        expect(window.alertMock).not.toHaveBeenCalled();
        expect(window.localStorage.getItem('isLoggedIn')).toBe('false');
        expect(button(window).textContent).toBe('Register');
    });
});
