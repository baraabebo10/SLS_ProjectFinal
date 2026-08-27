const { loadPage, textOf } = require('../helpers/loadPage');

describe('physical.html recommendations', () => {
    let window;

    const load = (random) => {
        window = loadPage('physical.html', { random }).window;
    };

    const select = (id, value) => {
        window.document.getElementById(id).value = value;
    };

    const text = (id) => textOf(window.document.getElementById(id));

    it('recommends the first workout of the selected level', () => {
        load(0);
        select('fitness-level', 'beginner');

        window.recommendWorkout();

        expect(text('workout-recommendation')).toBe('Recommended Workout: 30-minute walk');
    });

    it('picks a workout from the level the user selected', () => {
        load(0);
        select('fitness-level', 'advanced');

        window.recommendWorkout();

        expect(text('workout-recommendation')).toBe('Recommended Workout: 1-hour gym session');
    });

    it('can reach the last workout in a list', () => {
        load(0.999);
        select('fitness-level', 'intermediate');

        window.recommendWorkout();

        expect(text('workout-recommendation')).toBe('Recommended Workout: 45-minute kickboxing class');
    });

    it('recommends a nutrition plan for the selected goal', () => {
        load(0);
        select('nutrition-level', 'muscle-gain');

        window.recommendNutrition();

        expect(text('nutrition-plan')).toBe(
            'Recommended Nutrition Plan: Plan 1: High-protein diet with chicken, fish, and eggs.'
        );
    });

    it('recommends a sleep tip for the selected sleep quality', () => {
        load(0);
        select('sleep-quality', 'poor');

        window.recommendSleep();

        expect(text('sleep-recommendation')).toBe(
            'Recommended Sleep Improvement: Tip 1: Establish a consistent sleep schedule.'
        );
    });

    it('overwrites a previous recommendation instead of appending', () => {
        load(0);
        select('fitness-level', 'beginner');
        window.recommendWorkout();

        window.Math.random = () => 0.999;
        window.recommendWorkout();

        expect(text('workout-recommendation')).toBe('Recommended Workout: Walking on a treadmill for 30 minutes');
    });
});
