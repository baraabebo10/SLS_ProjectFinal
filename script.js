let users = [];
let currentUser = null;
let usersLoaded = false;

function reportLoadError(message, error) {
    if (window.errorUtils && typeof window.errorUtils.reportError === 'function') {
        window.errorUtils.reportError(message, error);
    } else {
        console.error(message, error);
        alert(message);
    }
}

// Load existing data from data.json
fetch('data.json')
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to load data.json: ' + response.status);
        }
        return response.json();
    })
    .then(data => {
        if (!Array.isArray(data.users)) {
            throw new Error('Invalid data.json: users must be an array');
        }
        users = data.users;
        usersLoaded = true;
    })
    .catch(error => {
        usersLoaded = false;
        reportLoadError('Could not load user data. Please reload the page.', error);
    });

function ensureUsersLoaded() {
    if (!usersLoaded) {
        alert('User data is unavailable, please reload.');
        return false;
    }
    return true;
}

// Update user score
function updateUserScore(username, points) {
    const user = users.find(u => u.username === username);
    if (user) {
        user.score = (user.score || 0) + points;
    }
}

// Signup function
function signup(username, password) {
    if (!ensureUsersLoaded()) {
        return false;
    }

    if (!users.find(u => u.username === username)) {
        users.push({ username, password, score: 0 });
        alert("Signup successful!");
        return true;
    } else {
        alert("Username already taken.");
        return false;
    }
}

// Login function
function login(username, password) {
    if (!ensureUsersLoaded()) {
        return false;
    }

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        currentUser = user;
        alert("Login successful!");
        return true;
    } else {
        alert("Invalid credentials!");
        return false;
    }
}

// Password recovery
function recoverPassword(username) {
    if (!ensureUsersLoaded()) {
        return false;
    }

    const user = users.find(u => u.username === username);
    if (user) {
        alert(`Your password is: ${user.password}`);
    } else {
        alert("Username not found.");
    }
}

// Function to track mood and update score
function trackMood(mood) {
    const points = 1; // Points for mood tracking
    if (!ensureUsersLoaded()) {
        return false;
    }

    if (!currentUser) {
        alert("You must log in first.");
        return false;
    }

    updateUserScore(currentUser.username, points);
    alert("Mood tracked successfully!");
    return true;
}

// Function to save journal entry and update score
function saveJournal(entry) {
    const points = 2; // Points for journaling
    if (!ensureUsersLoaded()) {
        return false;
    }

    if (!currentUser) {
        alert("You must log in first.");
        return false;
    }

    updateUserScore(currentUser.username, points);
    alert("Journal entry saved!");
    return true;
}
