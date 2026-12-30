const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../js/scripts.js'), 'utf8');

function element() {
    const classes = new Set();
    const handlers = new Map();
    const selectors = new Map();
    return {
        dataset: {},
        value: '',
        children: [],
        classList: {
            add: (name) => classes.add(name),
            remove: (name) => classes.delete(name),
            contains: (name) => classes.has(name),
            toggle(name, force = !classes.has(name)) {
                if (force) classes.add(name);
                else classes.delete(name);
                return force;
            },
        },
        setAttribute(name, value) { this[name] = value; },
        set innerHTML(value) {
            this.markup = value;
            this.children.length = 0;
        },
        querySelector(name) {
            if (!selectors.has(name)) selectors.set(name, element());
            return selectors.get(name);
        },
        appendChild(child) { this.children.push(child); },
        addEventListener(name, handler) { handlers.set(name, handler); },
        emit(name) {
            return handlers.get(name)({ target: this, currentTarget: this, preventDefault() {} });
        },
        focus() {},
        reset() {},
    };
}

function startApp(storage) {
    const body = element();
    const get = (id) => body.querySelector(id);
    const document = {
        body,
        getElementById: get,
        querySelectorAll: () => [],
        createElement: element,
        addEventListener: (_, start) => start(),
    };

    vm.runInNewContext(source, {
        document,
        window: { innerWidth: 375 },
        localStorage: storage,
        console: { log() {}, warn() {}, error() {} },
        setTimeout(callback, delay) {
            if (delay < 5000) queueMicrotask(callback);
        },
    });
    return get;
}

test('initializes and searches with malformed preferences and no Mapbox', async () => {
    const get = startApp({
        getItem(key) {
            return key === 'acessoTripPreferencias' ? '{' : null;
        },
        setItem() { throw new Error('Unavailable storage'); },
    });
    get('toggle-contraste').emit('change');
    get('search-bar').value = 'hotel';
    await get('search-btn').emit('click');

    assert.equal(get('map-view').hidden, true);
    assert.equal(get('btn-mapa').disabled, true);
    assert.match(get('mapa-status').textContent, /Mapa indisponível/);
    assert.equal(get('list-view').classList.contains('hidden'), false);
    assert.equal(get('list-view-container').children.length, 1);
});

test('persists preferences under their existing key and renders post text literally', () => {
    const values = new Map();
    const get = startApp({
        getItem: (key) => values.get(key) ?? null,
        setItem: (key, value) => values.set(key, value),
    });
    const contrast = get('toggle-contraste');
    contrast.checked = true;
    contrast.emit('change');
    assert.equal(JSON.parse(values.get('acessoTripPreferencias')).altoContraste, true);
    get('novo-post-texto').value = '<b>Meu relato</b>';
    get('novo-post-tags').value = '#acessibilidade';
    get('form-novo-post').emit('submit');

    const [post] = get('community-feed').children;
    assert.equal(post.querySelector('p').textContent, '<b>Meu relato</b>');
    assert.equal(post.querySelector('small').textContent, '#acessibilidade');
    assert.equal(post.markup.includes('<b>Meu relato</b>'), false);
});
