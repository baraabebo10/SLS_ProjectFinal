(function (window) {
    var errorBanner = null;
    var errorMessage = null;

    function showErrorBanner(message) {
        if (!errorBanner) {
            if (!document.body) {
                throw new Error('Document body is not available');
            }

            errorBanner = document.createElement('div');
            errorBanner.id = 'app-error-banner';
            errorBanner.style.position = 'fixed';
            errorBanner.style.top = '0';
            errorBanner.style.left = '0';
            errorBanner.style.right = '0';
            errorBanner.style.zIndex = '10000';
            errorBanner.style.padding = '12px 40px 12px 16px';
            errorBanner.style.backgroundColor = '#b00020';
            errorBanner.style.color = '#ffffff';
            errorBanner.style.fontFamily = 'Arial, sans-serif';
            errorBanner.style.fontSize = '16px';
            errorBanner.style.lineHeight = '1.4';

            errorMessage = document.createElement('span');
            errorBanner.appendChild(errorMessage);

            var dismissButton = document.createElement('button');
            dismissButton.type = 'button';
            dismissButton.textContent = '×';
            dismissButton.setAttribute('aria-label', 'Dismiss error');
            dismissButton.style.position = 'absolute';
            dismissButton.style.top = '8px';
            dismissButton.style.right = '12px';
            dismissButton.style.border = '0';
            dismissButton.style.background = 'transparent';
            dismissButton.style.color = '#ffffff';
            dismissButton.style.fontSize = '24px';
            dismissButton.style.lineHeight = '1';
            dismissButton.style.cursor = 'pointer';
            dismissButton.addEventListener('click', function () {
                errorBanner.style.display = 'none';
            });
            errorBanner.appendChild(dismissButton);
            document.body.appendChild(errorBanner);
        }

        errorMessage.textContent = message;
        errorBanner.style.display = 'block';
    }

    function reportError(userMessage, error) {
        try {
            console.error(userMessage, error);
        } catch (loggingError) {
            return;
        }

        try {
            showErrorBanner(userMessage);
        } catch (bannerError) {
            try {
                console.error('Could not display error banner:', bannerError);
            } catch (loggingError) {
                return;
            }
        }
    }

    function requireElement(id) {
        var element = document.getElementById(id);
        if (!element) {
            throw new Error('Missing required element: #' + id);
        }
        return element;
    }

    function guard(actionName, fn) {
        return function () {
            var args = arguments;
            var result;

            try {
                result = fn.apply(this, args);
            } catch (error) {
                reportError(
                    'Something went wrong while ' + actionName + '. Please reload the page.',
                    error
                );
                return undefined;
            }

            if (result && typeof result.catch === 'function') {
                return result.catch(function (error) {
                    reportError(
                        'Something went wrong while ' + actionName + '. Please reload the page.',
                        error
                    );
                    return undefined;
                });
            }

            return result;
        };
    }

    function readStoredValue(key) {
        try {
            return window.localStorage.getItem(key);
        } catch (error) {
            console.warn('Could not read localStorage key:', key, error);
            return null;
        }
    }

    function writeStoredValue(key, value) {
        try {
            window.localStorage.setItem(key, value);
            return true;
        } catch (error) {
            console.warn('Could not write localStorage key:', key, error);
            return false;
        }
    }

    window.errorUtils = {
        showErrorBanner: showErrorBanner,
        reportError: reportError,
        requireElement: requireElement,
        guard: guard,
        readStoredValue: readStoredValue,
        writeStoredValue: writeStoredValue
    };

    window.addEventListener('error', function (event) {
        try {
            reportError('An unexpected error occurred. Please reload the page.', event.error || event.message);
        } catch (reportingError) {
            console.error('Could not display an unexpected error:', reportingError);
        }
    });

    window.addEventListener('unhandledrejection', function (event) {
        try {
            reportError('An unexpected asynchronous error occurred. Please reload the page.', event.reason);
        } catch (reportingError) {
            console.error('Could not display an unexpected asynchronous error:', reportingError);
        }
    });
}(window));
