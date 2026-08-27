const { loadPage, textOf } = require('../helpers/loadPage');

describe('emotional.html journal and affirmations', () => {
    let window;

    beforeEach(() => {
        window = loadPage('emotional.html').window;
    });

    const write = (value) => {
        window.document.getElementById('journal-entry').value = value;
    };

    const log = () => textOf(window.document.getElementById('journal-log'));

    it('records an entry and clears the textarea', () => {
        write('felt calm today');

        window.saveJournal();

        expect(log()).toBe('Journal Entries: felt calm today');
        expect(window.document.getElementById('journal-entry').value).toBe('');
    });

    it('joins multiple entries with a dash', () => {
        write('first');
        window.saveJournal();
        write('second');
        window.saveJournal();

        expect(log()).toBe('Journal Entries: first - second');
    });

    it('trims surrounding whitespace from an entry', () => {
        write('   spaced out   ');

        window.saveJournal();

        expect(log()).toBe('Journal Entries: spaced out');
    });

    it('ignores an empty or whitespace-only entry', () => {
        write('   ');

        window.saveJournal();

        expect(log()).toBe('');
        expect(window.document.getElementById('journal-entry').value).toBe('   ');
    });

    it('shows the affirmation at the randomly selected index', () => {
        window.Math.random = () => 0;
        window.showRandomAffirmation();
        expect(textOf(window.document.getElementById('affirmation'))).toBe('I am enough just as I am.');

        window.Math.random = () => 0.999;
        window.showRandomAffirmation();
        expect(textOf(window.document.getElementById('affirmation'))).toBe(
            'I am open to receive all the good life has to offer.'
        );
    });
});
