const { loadPage, textOf } = require('../helpers/loadPage');

describe('mental.html mood tracking and exercises', () => {
    let window;

    beforeEach(() => {
        window = loadPage('mental.html', { random: 0 }).window;
    });

    const el = (id) => window.document.getElementById(id);
    const text = (id) => textOf(el(id));

    describe('trackMood', () => {
        it('shows a tip for the selected mood and reveals the tips panel', () => {
            el('mood-select').value = 'sad';

            window.trackMood();

            expect(text('mood-log')).toBe('You selected: sad');
            expect(text('tip-message')).toBe('Write down three things you are grateful for.');
            expect(el('tips').style.display).toBe('block');
        });

        it('shows a tip belonging to the mood that was picked', () => {
            el('mood-select').value = 'happy';

            window.trackMood();

            expect(text('tip-message')).toBe('Share your happiness with someone.');
        });

        it('clears the log and hides the tips panel when no mood is selected', () => {
            el('mood-select').value = 'happy';
            window.trackMood();

            el('mood-select').value = '';
            window.trackMood();

            expect(text('mood-log')).toBe('');
            expect(text('tip-message')).toBe('');
            expect(el('tips').style.display).toBe('none');
        });
    });

    describe('random exercise pickers', () => {
        it.each([
            ['showRandomMindfulness', 'mindfulness-log', 'Practice mindful breathing for 5 minutes.'],
            ['showRandomMeditation', 'meditation-log', 'Guided Meditation: Focus on your breath for 10 minutes.'],
            ['showRandomBreathing', 'breathing-log', 'Box Breathing: Inhale for 4, hold for 4, exhale for 4, hold for 4.'],
            ['showRandomStressRelief', 'stress-relief-log', 'Take a 10-minute walk in nature.']
        ])('%s writes into #%s and makes it visible', (fn, logId, expected) => {
            window[fn]();

            expect(text(logId)).toBe(expected);
            expect(el(logId).style.display).toBe('block');
        });

        it('picks a different entry when Math.random changes', () => {
            window.Math.random = () => 0.1;
            window.showRandomMindfulness();
            const first = text('mindfulness-log');

            window.Math.random = () => 0.9;
            window.showRandomMindfulness();

            expect(text('mindfulness-log')).not.toBe(first);
        });
    });
});
