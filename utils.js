// Shared DOM/random helpers used by every page of the Health Tracker app.

function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
}

function setText(id, text, { show = false } = {}) {
    const element = document.getElementById(id);
    if (!element) {
        return null;
    }
    element.innerText = text;
    if (show) {
        element.style.display = 'block';
    }
    return element;
}

function showRandomItem(id, list, { prefix = '', show = false } = {}) {
    const item = pickRandom(list);
    setText(id, `${prefix}${item}`, { show });
    return item;
}

// Picks a random entry from groups[<value of selectId>] and renders it into outputId.
function showRandomItemForSelection(selectId, groups, outputId, { prefix = '', show = false } = {}) {
    const selection = readValue(selectId);
    const list = groups[selection];
    if (!list) {
        return null;
    }
    return showRandomItem(outputId, list, { prefix, show });
}

function readValue(id) {
    const element = document.getElementById(id);
    return element ? element.value : '';
}

function readTrimmedValue(id) {
    return readValue(id).trim();
}

function clearValue(id) {
    const element = document.getElementById(id);
    if (element) {
        element.value = '';
    }
}

function setDisplay(id, display) {
    const element = document.getElementById(id);
    if (element) {
        element.style.display = display;
    }
}

function setMessage(id, text, className) {
    const element = setText(id, text);
    if (element && className) {
        element.className = className;
    }
    return element;
}

// Keeps the header auth link in sync with the stored login state.
function initAuthButton(id = 'authButton', registrationUrl = 'registration.html') {
    const authButton = document.getElementById(id);
    if (!authButton) {
        return;
    }

    let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    function render() {
        authButton.textContent = isLoggedIn ? 'Log Out' : 'Register';
        authButton.href = isLoggedIn ? '#' : registrationUrl;
    }

    authButton.addEventListener('click', (e) => {
        if (isLoggedIn) {
            e.preventDefault();
            localStorage.setItem('isLoggedIn', 'false');
            isLoggedIn = false;
            alert('Logged out successfully!');
        } else {
            window.location.href = registrationUrl;
        }
        render();
    });

    render();
}

// Wires a form so submitting it calls handler(values) with the trimmed field values.
function onFormSubmit(formId, fieldIds, handler) {
    const form = document.getElementById(formId);
    if (!form) {
        return;
    }
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        handler(fieldIds.map((fieldId) => readValue(fieldId)));
    });
}
