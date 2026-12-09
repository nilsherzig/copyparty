// browser test for the nui frontend against a running server;
// usage: node tests/e2e/nui.js http://127.0.0.1:3923 USER PASSWORD
// the server needs an empty volume at / with rwmd for USER
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium, devices } = require('playwright');

const [base, user, pw] = process.argv.slice(2);
const td = fs.mkdtempSync(path.join(os.tmpdir(), 'nui-e2e-'));
const fa = path.join(td, 'notes.txt');
const fb = path.join(td, 'big.bin');
fs.writeFileSync(fa, 'hello from e2e\n');
fs.writeFileSync(fb, Buffer.alloc(12 * 1024 * 1024, 7));

const names = p => p.$$eval('#list .row .n', x => x.map(e => e.textContent));

async function step(name, fn) {
    process.stdout.write(name + ' ... ');
    await fn();
    console.log('ok');
}

(async () => {
    const b = await chromium.launch();
    const errs = [];
    const watch = p => {
        p.on('pageerror', e => errs.push(e.message));
        p.on('console', m => m.type() === 'error' && !/status of 40[134]/.test(m.text()) && errs.push(m.text()));
    };
    let ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, locale: 'de-DE' });
    let p = await ctx.newPage();
    watch(p);

    await step('wrong password', async () => {
        await p.goto(base + '/');
        if (await p.$('input[name=uname]')) await p.fill('input[name=uname]', user);
        await p.fill('input[name=cppwd]', pw + 'x');
        await p.click('button[type=submit]');
        await p.waitForFunction(() => /Falsches Passwort/.test(document.body.textContent));
    });

    await step('login', async () => {
        await p.fill('input[name=cppwd]', pw);
        await p.click('button[type=submit]');
        await p.waitForSelector('#b_upload:not([hidden])');
    });

    await step('new folder', async () => {
        await p.click('#b_new');
        await p.click('.menu .mi:has-text("Neuer Ordner")');
        await p.fill('.dlg input', 'Ablage');
        await p.keyboard.press('Enter');
        await p.waitForFunction(() => /Ablage/.test(document.querySelector('#list').textContent));
        await p.click('#list .row:has-text("Ablage") .n');
        await p.waitForURL(/\/Ablage\/$/);
    });

    await step('upload', async () => {
        await p.setInputFiles('#fpick', [fa, fb]);
        await p.waitForFunction(() => /abgeschlossen/.test(document.querySelector('#uppanel').textContent), null, { timeout: 60000 });
        await p.waitForFunction(() => document.querySelectorAll('#list .row').length === 2);
        assert.deepStrictEqual(await names(p), ['big.bin', 'notes.txt']);
        const r = await p.request.get(base + '/Ablage/big.bin');
        assert.strictEqual((await r.body()).length, 12 * 1024 * 1024);
    });

    await step('duplicate upload', async () => {
        await p.setInputFiles('#fpick', [fa]);
        await p.waitForFunction(() => /Schon auf dem Server/.test(document.querySelector('#uppanel').textContent), null, { timeout: 20000 });
    });

    await step('text viewer', async () => {
        await p.click('#list .row:has-text("notes.txt") .n');
        await p.waitForFunction(() => /hello from e2e/.test((document.querySelector('.viewer') || {}).textContent || ''));
        await p.goBack();
        await p.waitForFunction(() => !document.querySelector('.viewer'));
    });

    await step('rename', async () => {
        await p.click('#list .row:has-text("notes.txt")', { button: 'right' });
        await p.click('.menu .mi:has-text("Umbenennen")');
        await p.fill('.dlg input', 'notizen.txt');
        await p.keyboard.press('Enter');
        await p.waitForFunction(() => /notizen\.txt/.test(document.querySelector('#list').textContent));
    });

    await step('delete', async () => {
        await p.click('#list .row:has-text("big.bin")', { button: 'right' });
        await p.click('.menu .mi:has-text("Löschen")');
        await p.click('.dlg .btn.danger');
        await p.waitForFunction(() => document.querySelectorAll('#list .row').length === 1);
    });

    await step('search', async () => {
        await p.goto(base + '/');
        await p.waitForSelector('#list .row');
        await p.fill('#q', 'notizen');
        await p.keyboard.press('Enter');
        await p.waitForFunction(() => /notizen\.txt/.test(document.querySelector('#list').textContent));
    });

    const state = await ctx.storageState();
    await ctx.close();

    ctx = await b.newContext({ ...devices['iPhone 13'], locale: 'de-DE', storageState: state });
    p = await ctx.newPage();
    watch(p);

    await step('mobile layout', async () => {
        await p.goto(base + '/Ablage/');
        await p.waitForSelector('#list .row');
        assert.ok(await p.isVisible('#fab'));
        assert.ok(!(await p.isVisible('#side')));
        await p.tap('#list .row .more');
        await p.waitForSelector('.menu');
        await p.goBack();
        await p.waitForFunction(() => !document.querySelector('.menu'));
    });

    await b.close();
    fs.rmSync(td, { recursive: true });
    assert.deepStrictEqual(errs, []);
    console.log('OK');
})().catch(e => {
    console.error(e);
    process.exit(1);
});
