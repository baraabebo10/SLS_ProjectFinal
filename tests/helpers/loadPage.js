const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..', '..');

/**
 * Loads one of the site's HTML pages in jsdom with its inline scripts executed,
 * so the functions they define can be exercised as units.
 *
 * `alert` is replaced with a recording stub available as `window.alertMock`, and
 * `Math.random` is made deterministic.
 */
function loadPage(fileName, { random = 0, storage = {} } = {}) {
    const html = fs.readFileSync(path.join(ROOT, fileName), 'utf8');

    // jsdom reports unimplemented features (navigation, layout) as jsdomError;
    // forward everything else so real page errors stay visible.
    const virtualConsole = new VirtualConsole();
    virtualConsole.sendTo(console, { omitJSDOMErrors: true });

    const dom = new JSDOM(html, {
        runScripts: 'dangerously',
        url: 'https://example.com/' + fileName,
        pretendToBeVisual: true,
        virtualConsole,
        beforeParse(window) {
            window.alertMock = jest.fn();
            window.alert = window.alertMock;
            window.Math.random = () => random;
            Object.entries(storage).forEach(([key, value]) => {
                window.localStorage.setItem(key, value);
            });
        }
    });

    return dom;
}

/** Like `loadPage`, but resolves once the page has fired its load event. */
async function loadLoadedPage(fileName, options) {
    const dom = loadPage(fileName, options);
    if (dom.window.document.readyState !== 'complete') {
        await new Promise((resolve) => dom.window.addEventListener('load', resolve));
    }
    return dom;
}

/**
 * jsdom does not implement `innerText`, so pages that write to it create a plain
 * property; fall back to `textContent` for nodes the page never touched.
 */
function textOf(element) {
    return element.innerText !== undefined ? element.innerText : element.textContent;
}

module.exports = { loadPage, loadLoadedPage, textOf };
