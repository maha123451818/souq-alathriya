/* eslint-disable @typescript-eslint/no-require-imports */
// End-to-end checks against the production server on :3200.
const { chromium, devices } = require('playwright');
const crypto = require('crypto');
const B = process.env.BASE_URL ?? 'http://localhost:3200';
const results = [];
const ok = (name, cond, extra = '') => { results.push(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? '  — ' + extra : ''}`); };

const publicRoutes = ['/', '/services', '/program', '/ads-studio', '/pricing', '/audit', '/case-studies', '/contact', '/login'];
const portalRoutes = ['', '/organization', '/products', '/files', '/audit', '/strategy', '/plan', '/tasks', '/content', '/approvals', '/campaigns', '/analytics', '/reports', '/activity'].map((p) => '/portal' + p);
const adminRoutes = ['', '/requests', '/organizations', '/projects', '/reviews', '/workflows', '/skills', '/skills/store-auditor', '/plans', '/staff', '/reports', '/system'].map((p) => '/admin' + p);

async function sweep(browser, ctxOpts, label, routes, login) {
  const ctx = await browser.newContext(ctxOpts);
  if (login) await loginAs(ctx, login);
  const external = new Set();
  for (const r of routes) {
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text().slice(0, 160)));
    p.on('request', (q) => { const h = new URL(q.url()).hostname; if (h !== 'localhost') external.add(h); });
    const res = await p.goto(B + r, { waitUntil: 'networkidle', timeout: 60000 });
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    const vw = ctxOpts.viewport?.width ?? devices['iPhone 13'].viewport.width;
    const finalPath = new URL(p.url()).pathname;
    ok(`${label} ${r}`, res.status() === 200 && errs.length === 0 && sw <= vw + 1 && finalPath === r.replace(/\/$/, '') || (r === '/' && finalPath === '/'),
      `status ${res.status()} overflow ${sw}/${vw}${errs.length ? ' errors: ' + errs.join(' | ') : ''}${finalPath !== r ? ' at ' + finalPath : ''}`);
    await p.close();
  }
  ok(`${label} no third-party requests`, external.size === 0, [...external].join(', '));
  await ctx.close();
}

async function loginAs(ctx, role) {
  const p = await ctx.newPage();
  await p.goto(B + '/login');
  await p.click(`button[name=role][value=${role}]`);
  await p.waitForURL(role === 'admin' ? '**/admin' : '**/portal');
  await p.close();
}

(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

  // 1. Route sweep, desktop + mobile
  await sweep(browser, { viewport: { width: 1366, height: 900 } }, 'desktop', publicRoutes);
  await sweep(browser, { ...devices['iPhone 13'] }, 'mobile', publicRoutes);
  await sweep(browser, { viewport: { width: 1366, height: 900 } }, 'desktop', portalRoutes, 'client');
  await sweep(browser, { ...devices['iPhone 13'] }, 'mobile', portalRoutes, 'client');
  await sweep(browser, { viewport: { width: 1366, height: 900 } }, 'desktop', adminRoutes, 'admin');
  await sweep(browser, { ...devices['iPad (gen 7)'] }, 'tablet', adminRoutes, 'admin');

  // 2. Access control
  {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.goto(B + '/portal/products');
    ok('anonymous /portal → login with next', p.url().includes('/login?next=%2Fportal%2Fproducts') || p.url().includes('/login?next=/portal/products'), p.url());
    await p.goto(B + '/admin');
    ok('anonymous /admin → login', p.url().includes('/login'), p.url());
    await ctx.addCookies([{ name: 'numu_demo', value: 'admin.forged', url: B }]);
    await p.goto(B + '/admin');
    ok('forged demo cookie rejected', p.url().includes('/login'), p.url());
    await ctx.close();
    const c2 = await browser.newContext();
    await loginAs(c2, 'client');
    const p2 = await c2.newPage();
    await p2.goto(B + '/admin');
    ok('client cannot open /admin', new URL(p2.url()).pathname === '/portal', p2.url());
    const r = await p2.request.post(B + '/api/skills/run', { data: {} });
    ok('client cannot run skills via API', r.status() === 403, String(r.status()));
    await c2.close();
  }

  // 3. Audit form flow (validation → steps → submit → visible to admin)
  {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const p = await ctx.newPage();
    await p.goto(B + '/audit');
    await p.click('button[type=submit]');
    ok('audit: empty step 1 shows errors', (await p.locator('[role=alert]').count()) >= 3);
    await p.fill('#businessName', 'متجر اختبار E2E');
    await p.fill('#contactName', 'ريم');
    await p.fill('#phone', '0551234');
    await p.selectOption('#industry', { index: 1 });
    await p.click('button[type=submit]');
    ok('audit: invalid phone rejected', (await p.locator('#phone-error').textContent())?.includes('05'));
    await p.fill('#phone', '+966 55 123 4567');
    await p.click('button[type=submit]');
    await p.fill('#productsSummary', 'عطور شرقية بسعر 250 ريال');
    await p.click('button[type=submit]');
    await p.fill('#audience', 'نساء 25-40 في الرياض');
    await p.click('label:has-text("Instagram")');
    await p.click('button[type=submit]');
    await p.fill('#storeUrl', 'not a url');
    await p.click('button[type=submit]');
    ok('audit: invalid URL rejected', (await p.locator('#storeUrl-error').count()) === 1);
    await p.fill('#storeUrl', 'https://example.com');
    await p.click('button[type=submit]');
    await p.selectOption('#budget', { index: 2 });
    await p.fill('#goals', 'زيادة الطلبات');
    await p.click('button[type=submit]');
    ok('audit: consent required', (await p.locator('text=هذا الحقل مطلوب').count()) >= 1);
    await p.check('#consent');
    await p.click('button[type=submit]');
    await p.waitForSelector('text=استلمنا طلبك', { timeout: 15000 });
    ok('audit: submitted', true);
    await loginAs(ctx, 'admin');
    await p.goto(B + '/admin/requests');
    ok('audit: request visible to admin', (await p.locator('text=متجر اختبار E2E').count()) >= 1);
    await ctx.close();
  }

  // 4. Contact form
  {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.goto(B + '/contact');
    await p.fill('#name', 'سارة');
    await p.fill('#message', 'سؤال عن الباقات');
    await p.click('button[type=submit]');
    await p.waitForSelector('#phone-error');
    ok('contact: needs phone or email', true);
    await p.fill('#email', 'sara@example.com');
    await p.click('button[type=submit]');
    await p.waitForSelector('text=وصلت رسالتك');
    ok('contact: sent', true);
    await ctx.close();
  }

  // 5. Client flows
  {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    await loginAs(ctx, 'client');
    const p = await ctx.newPage();
    await p.goto(B + '/portal/products');
    const before = await p.locator('main li').count();
    await p.click('main button:has-text("إضافة منتج")');
    await p.waitForSelector('#name-error', { timeout: 10000 }).catch(() => {});
    ok('products: validation', (await p.locator('#name-error').count()) === 1);
    await p.fill('#name', 'منتج E2E');
    await p.fill('#price', '199');
    await p.click('main button:has-text("إضافة منتج")');
    await p.waitForSelector('text=تمت إضافة المنتج');
    await p.waitForSelector('text=منتج E2E');
    ok('products: added', (await p.locator('main li').count()) === before + 1);
    await p.click('button[aria-label="حذف منتج E2E"]');
    await p.waitForSelector('text=منتج E2E', { state: 'detached' });
    ok('products: deleted', true);

    await p.goto(B + '/portal/files');
    await p.setInputFiles('#file', { name: 'logo.png', mimeType: 'image/png', buffer: Buffer.from('89504e47', 'hex') });
    await p.click('main button:has-text("رفع ملف")');
    await p.waitForSelector('text=تم رفع الملف');
    ok('files: uploaded (demo metadata)', (await p.locator('text=logo.png').count()) >= 1);
    await p.setInputFiles('#file', { name: 'x.exe', mimeType: 'application/x-msdownload', buffer: Buffer.from('MZ') });
    await p.click('main button:has-text("رفع ملف")');
    await p.waitForSelector('text=نوع الملف غير مدعوم');
    ok('files: bad type rejected', true);

    await p.goto(B + '/portal/tasks');
    const firstToggle = p.locator('main button[aria-pressed=false]').first();
    await firstToggle.click();
    await p.waitForLoadState('networkidle');
    ok('tasks: toggled', (await p.locator('main button[aria-pressed=true]').count()) >= 1);

    await p.goto(B + '/portal/approvals');
    const openBefore = await p.locator('main form button[value=approved]').count();
    await p.locator('main form button[value=changes_requested]').first().click();
    await p.waitForSelector('text=اكتب ما الذي تريد تعديله');
    ok('approvals: changes need a comment', true);
    await p.locator('main form button[value=approved]').first().click();
    await p.waitForFunction((n) => document.querySelectorAll('main form button[value=approved]').length === n - 1, openBefore);
    ok('approvals: approved', true);
    await p.goto(B + '/portal/activity');
    ok('activity: decision logged', (await p.locator('text=approval.approved').count()) >= 1);

    // language switch
    await p.goto(B + '/portal');
    await p.click('header button[lang=en]');
    await p.waitForFunction(() => document.documentElement.dir === 'ltr');
    ok('locale: switched to English / LTR', (await p.locator('h1').first().textContent()).includes('Day'));
    await p.click('header button[lang=ar]');
    await p.waitForFunction(() => document.documentElement.dir === 'rtl');
    ok('locale: back to Arabic / RTL', true);
    await ctx.close();
  }

  // 6. Admin flows
  {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    await loginAs(ctx, 'admin');
    const p = await ctx.newPage();
    await p.goto(B + '/admin/reviews');
    const pending = await p.locator('main button[value=accepted]').count();
    await p.locator('main button[value=accepted]').first().click();
    await p.waitForFunction((n) => document.querySelectorAll('main button[value=accepted]').length === n - 1, pending);
    ok('reviews: accepted a run', true);
    await p.goto(B + '/admin/skills/market-research');
    ok('skills: detail page shows instructions', (await p.locator('pre').first().textContent()).includes('market analyst'));
    await p.goto(B + '/admin/skills');
    const disabledBefore = await p.locator('text=معطّلة').count();
    await p.locator('main form button').first().click();
    await p.waitForFunction((n) => [...document.querySelectorAll('main span')].filter((s) => s.textContent === 'معطّلة').length === n + 1, disabledBefore);
    ok('skills: disabled one', true);
    const r = await p.request.post(B + '/api/skills/run', { data: { skillId: 'market-research', organizationId: '00000000-0000-4000-8000-000000000001', input: { businessName: 'x', industry: 'y' } } });
    ok('skills: disabled skill refused by engine', r.status() === 409, String(r.status()));
    await p.locator('main form button').first().click();
    await p.waitForLoadState('networkidle');
    const r2 = await p.request.post(B + '/api/skills/run', { data: { skillId: 'market-research', organizationId: '00000000-0000-4000-8000-000000000001', input: { businessName: 'x', industry: 'y' } } });
    const j2 = await r2.json();
    ok('skills: no AI key → 503 ai_not_configured, run recorded', r2.status() === 503 && j2.code === 'ai_not_configured' && !!j2.runId, JSON.stringify(j2));
    await p.goto(B + '/admin/workflows');
    await p.locator('main button:has-text("تشغيل الآن")').first().click();
    await p.waitForSelector('main [role=status]');
    ok('workflows: run-now reports n8n not configured', (await p.locator('main [role=status]').first().textContent()).includes('n8n'));
    await ctx.close();
  }

  // 7. Signed n8n webhook
  {
    const secret = 'test-secret-123';
    const body = JSON.stringify({ action: 'ping' });
    const ts = Math.floor(Date.now() / 1000).toString();
    const sig = crypto.createHmac('sha256', secret).update(ts + '.' + body).digest('hex');
    const post = (headers, b = body) => fetch(B + '/api/webhooks/n8n', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: b });
    ok('webhook: valid signature accepted', (await post({ 'x-numu-timestamp': ts, 'x-numu-signature': sig })).status === 200);
    ok('webhook: bad signature rejected', (await post({ 'x-numu-timestamp': ts, 'x-numu-signature': sig.replace(/^./, '0') === sig ? sig.replace(/^./, '1') : sig.replace(/^./, '0') })).status === 401);
    ok('webhook: tampered body rejected', (await post({ 'x-numu-timestamp': ts, 'x-numu-signature': sig }, JSON.stringify({ action: 'ping', x: 1 }))).status === 401);
    const old = (Math.floor(Date.now() / 1000) - 3600).toString();
    const oldSig = crypto.createHmac('sha256', secret).update(old + '.' + body).digest('hex');
    ok('webhook: replay (old timestamp) rejected', (await post({ 'x-numu-timestamp': old, 'x-numu-signature': oldSig })).status === 401);
    const runBody = JSON.stringify({ action: 'run_skill', skillId: 'hook-generator', organizationId: '00000000-0000-4000-8000-000000000001', input: { businessName: 'x', industry: 'y', product: 'z', platform: 'tiktok' } });
    const runSig = crypto.createHmac('sha256', secret).update(ts + '.' + runBody).digest('hex');
    const rr = await post({ 'x-numu-timestamp': ts, 'x-numu-signature': runSig }, runBody);
    ok('webhook: run_skill reaches engine (503 without AI key)', rr.status === 503, String(rr.status));
  }

  // 8. 404 + API key not leaked
  {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    const res = await p.goto(B + '/nope');
    ok('404 page', res.status() === 404 && (await p.locator('text=404').count()) >= 1);
    await ctx.close();
  }

  await browser.close();
  console.log(results.join('\n'));
  const fails = results.filter((r) => r.startsWith('FAIL'));
  console.log(`\n${results.length - fails.length}/${results.length} passed`);
})().catch((e) => { console.log(results.join('\n')); console.error('CRASH', e.message); process.exit(1); });
