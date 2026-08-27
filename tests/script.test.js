describe('script.js', () => {
    let app;

    beforeEach(() => {
        jest.resetModules();
        global.alert = jest.fn();
        app = require('../script.js');
    });

    afterEach(() => {
        delete global.alert;
        delete global.fetch;
    });

    describe('loadUsers', () => {
        it('replaces the user list with the fetched users', async () => {
            const fetched = [{ username: 'ada', password: 'pw', score: 7 }];
            global.fetch = jest.fn().mockResolvedValue({
                json: () => Promise.resolve({ users: fetched })
            });

            await app.loadUsers();

            expect(global.fetch).toHaveBeenCalledWith('data.json');
            expect(app.getUsers()).toEqual(fetched);
        });

        it('rejects when the response is not valid JSON', async () => {
            global.fetch = jest.fn().mockResolvedValue({
                json: () => Promise.reject(new Error('bad json'))
            });

            await expect(app.loadUsers()).rejects.toThrow('bad json');
        });

        it('does not auto-load on import when there is no current script', () => {
            expect(app.getUsers()).toEqual([]);
        });
    });

    describe('signup', () => {
        it('adds a new user with a zero score', () => {
            expect(app.signup('ada', 'pw')).toBe(true);
            expect(app.getUsers()).toEqual([{ username: 'ada', password: 'pw', score: 0 }]);
            expect(global.alert).toHaveBeenCalledWith('Signup successful!');
        });

        it('rejects a duplicate username without overwriting the password', () => {
            app.signup('ada', 'pw');

            expect(app.signup('ada', 'other')).toBe(false);
            expect(app.getUsers()).toHaveLength(1);
            expect(app.getUsers()[0].password).toBe('pw');
            expect(global.alert).toHaveBeenLastCalledWith('Username already taken.');
        });

        it('treats usernames as case sensitive', () => {
            app.signup('ada', 'pw');

            expect(app.signup('Ada', 'pw')).toBe(true);
            expect(app.getUsers()).toHaveLength(2);
        });
    });

    describe('login', () => {
        beforeEach(() => {
            app.signup('ada', 'pw');
        });

        it('sets the current user on matching credentials', () => {
            expect(app.login('ada', 'pw')).toBe(true);
            expect(app.getCurrentUser()).toBe(app.getUsers()[0]);
            expect(global.alert).toHaveBeenLastCalledWith('Login successful!');
        });

        it('fails on a wrong password and leaves no current user', () => {
            expect(app.login('ada', 'nope')).toBe(false);
            expect(app.getCurrentUser()).toBeNull();
            expect(global.alert).toHaveBeenLastCalledWith('Invalid credentials!');
        });

        it('fails on an unknown username', () => {
            expect(app.login('grace', 'pw')).toBe(false);
            expect(app.getCurrentUser()).toBeNull();
        });
    });

    describe('recoverPassword', () => {
        it('alerts the stored password for a known user', () => {
            app.signup('ada', 'pw');

            app.recoverPassword('ada');

            expect(global.alert).toHaveBeenLastCalledWith('Your password is: pw');
        });

        it('alerts when the username is unknown', () => {
            app.recoverPassword('grace');

            expect(global.alert).toHaveBeenLastCalledWith('Username not found.');
        });
    });

    describe('updateUserScore', () => {
        it('adds points to an existing score', () => {
            app.signup('ada', 'pw');

            app.updateUserScore('ada', 5);
            app.updateUserScore('ada', 3);

            expect(app.getUsers()[0].score).toBe(8);
        });

        it('treats a missing score as zero', async () => {
            global.fetch = jest.fn().mockResolvedValue({
                json: () => Promise.resolve({ users: [{ username: 'ada', password: 'pw' }] })
            });
            await app.loadUsers();

            app.updateUserScore('ada', 4);

            expect(app.getUsers()[0].score).toBe(4);
        });

        it('is a no-op for an unknown user', () => {
            app.signup('ada', 'pw');

            expect(() => app.updateUserScore('grace', 5)).not.toThrow();
            expect(app.getUsers()[0].score).toBe(0);
        });
    });

    describe('trackMood and saveJournal', () => {
        it('awards 1 point for tracking a mood and 2 for a journal entry', () => {
            app.signup('ada', 'pw');
            app.login('ada', 'pw');

            app.trackMood('happy');
            expect(app.getUsers()[0].score).toBe(1);
            expect(global.alert).toHaveBeenLastCalledWith('Mood tracked successfully!');

            app.saveJournal('a good day');
            expect(app.getUsers()[0].score).toBe(3);
            expect(global.alert).toHaveBeenLastCalledWith('Journal entry saved!');
        });

        it('does nothing when nobody is logged in', () => {
            app.signup('ada', 'pw');
            global.alert.mockClear();

            app.trackMood('happy');
            app.saveJournal('a good day');

            expect(app.getUsers()[0].score).toBe(0);
            expect(global.alert).not.toHaveBeenCalled();
        });
    });
});
