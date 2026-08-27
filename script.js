let users = [];
let currentUser = null;

// Load existing data from data.json
fetch('data.json')
    .then(response => response.json())
    .then(data => {
        users = data.users;
    });

function findUser(username) {
    return users.find(u => u.username === username);
}

// Update user score
function updateUserScore(username, points) {
    const user = findUser(username);
    if (user) {
        user.score = (user.score || 0) + points;
    }
}

// Awards points to the signed-in user and confirms the activity.
function awardPoints(points, message) {
    if (!currentUser) {
        return;
    }
    updateUserScore(currentUser.username, points);
    alert(message);
}

// Signup function
function signup(username, password) {
    if (!findUser(username)) {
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
    const user = findUser(username);
    if (user) {
        alert(`Your password is: ${user.password}`);
    } else {
        alert("Username not found.");
    }
}

// Function to track mood and update score
function trackMood(mood) {
    awardPoints(1, "Mood tracked successfully!");
}

// Function to save journal entry and update score
function saveJournal(entry) {
    awardPoints(2, "Journal entry saved!");
}
