const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // ── Identify long task sources ──
  console.log('══ Long Task Root Cause Analysis ══\n');

  // Test 1: Film grain impact
  const withGrain = await page.evaluate(() => {
    return new Promise(resolve => {
      const tasks = [];
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) tasks.push(entry.duration);
      });
      observer.observe({ type: 'longtask', buffered: false });
      window.__lenis?.scrollTo(4000, { duration: 1.5 });
      setTimeout(() => { observer.disconnect(); resolve(tasks); }, 2500);
    });
  });

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);

  // Disable film grain and re-test
  await page.evaluate(() => {
    document.querySelector('.film-grain')?.remove();
  });
  await page.waitForTimeout(300);

  const withoutGrain = await page.evaluate(() => {
    return new Promise(resolve => {
      const tasks = [];
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) tasks.push(entry.duration);
      });
      observer.observe({ type: 'longtask', buffered: false });
      window.__lenis?.scrollTo(4000, { duration: 1.5 });
      setTimeout(() => { observer.disconnect(); resolve(tasks); }, 2500);
    });
  });

  console.log(`  With film grain:    ${withGrain.length} long tasks [${withGrain.map(t => t.toFixed(0) + 'ms').join(', ')}]`);
  console.log(`  Without film grain: ${withoutGrain.length} long tasks [${withoutGrain.map(t => t.toFixed(0) + 'ms').join(', ')}]`);

  // Test 2: Check for animation re-triggers
  console.log('\n══ Animation Re-trigger Check ══\n');
  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const animRetriggers = await page.evaluate(() => {
    return new Promise(resolve => {
      let count = 0;
      const origAnimate = Element.prototype.animate;
      Element.prototype.animate = function(...args) {
        count++;
        return origAnimate.apply(this, args);
      };

      // Scroll down and back up
      window.__lenis?.scrollTo(3000, { duration: 1 });
      setTimeout(() => {
        const countAfterDown = count;
        window.__lenis?.scrollTo(0, { duration: 1 });
        setTimeout(() => {
          Element.prototype.animate = origAnimate;
          resolve({ afterScollDown: countAfterDown, afterScrollBack: count });
        }, 1500);
      }, 1500);
    });
  });
  console.log(`  Element.animate() calls after scroll down: ${animRetriggers.afterScollDown}`);
  console.log(`  Element.animate() calls after scroll back: ${animRetriggers.afterScrollBack}`);
  console.log(`  Re-triggers on scroll back: ${animRetriggers.afterScrollBack - animRetriggers.afterScollDown} ${animRetriggers.afterScrollBack - animRetriggers.afterScollDown === 0 ? '✅' : '⚠️ animations re-triggering'}`);

  // Test 3: Rapid screenshot comparison for visual flickering
  console.log('\n══ Visual Flicker Detection (frame comparison) ══\n');
  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Capture 10 rapid frames at the same scroll position
  const frames = [];
  for (let i = 0; i < 10; i++) {
    const buf = await page.screenshot({ type: 'png' });
    frames.push(buf);
    await page.waitForTimeout(50);
  }

  // Compare frames — if any differ, there's visual flickering at idle
  let flickerCount = 0;
  for (let i = 1; i < frames.length; i++) {
    if (!frames[i].equals(frames[i - 1])) flickerCount++;
  }
  console.log(`  Frames compared: ${frames.length}`);
  console.log(`  Frames that differ at idle: ${flickerCount} ${flickerCount === 0 ? '✅ No flicker' : flickerCount <= 2 ? '⚠️ Minor (likely film grain)' : '❌ Flickering detected'}`);

  // Test 4: Check image loading during scroll
  console.log('\n══ Image Loading During Scroll ══\n');
  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const imgLoading = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img'));
    return imgs.map(img => ({
      src: img.src.split('/').pop(),
      complete: img.complete,
      loading: img.loading,
      naturalWidth: img.naturalWidth,
    }));
  });
  const incompleteImgs = imgLoading.filter(i => !i.complete);
  console.log(`  Total images: ${imgLoading.length}`);
  console.log(`  Incomplete: ${incompleteImgs.length} ${incompleteImgs.length === 0 ? '✅' : '⚠️'}`);
  incompleteImgs.forEach(i => console.log(`  ⚠️  ${i.src} (loading=${i.loading})`));

  console.log('');
  await browser.close();
})();
