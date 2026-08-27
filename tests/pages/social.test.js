const { loadPage } = require('../helpers/loadPage');

describe('social.html tips', () => {
    let window;

    beforeEach(() => {
        window = loadPage('social.html', { random: 0 }).window;
    });

    const el = (id) => window.document.getElementById(id);

    it('shows the tip at the randomly selected index', () => {
        window.getTip();
        const first = el('tip').textContent;
        expect(first).not.toBe('');

        window.Math.random = () => 0.9;
        window.getTip();

        expect(el('tip').textContent).not.toBe(first);
    });

    it('appends a shared tip and clears the input', () => {
        el('userTipInput').value = 'Call an old friend';

        window.shareTip();

        const shared = el('user-tip').children;
        expect(shared).toHaveLength(1);
        expect(shared[0].textContent).toBe('Call an old friend');
        expect(el('userTipInput').value).toBe('');
        expect(window.alertMock).not.toHaveBeenCalled();
    });

    it('trims whitespace and keeps earlier shared tips', () => {
        el('userTipInput').value = 'first tip';
        window.shareTip();
        el('userTipInput').value = '  second tip  ';
        window.shareTip();

        const shared = el('user-tip').children;
        expect(shared).toHaveLength(2);
        expect(shared[1].textContent).toBe('second tip');
    });

    it('alerts and adds nothing when the input is blank', () => {
        el('userTipInput').value = '   ';

        window.shareTip();

        expect(el('user-tip').children).toHaveLength(0);
        expect(window.alertMock).toHaveBeenCalledWith('Please enter a valid tip.');
    });
});
