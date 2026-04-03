const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // Collect all console messages
  const consoleMsgs = [];
  page.on('console', msg => consoleMsgs.push({ type: msg.type(), text: msg.text() }));
  page.on('pageerror', err => consoleMsgs.push({ type: 'error', text: err.message }));

  await page.goto('http://localhost:4200', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000); // let animations settle

  // ── Test 1: Runtime errors ──
  const errors = consoleMsgs.filter(m => m.type === 'error');
  console.log(`\n══ TEST 1: Runtime Errors ══`);
  console.log(`  Errors: ${errors.length}`);
  errors.forEach(e => console.log(`  ❌ ${e.text}`));

  // ── Test 2: Warnings (Motion One re-triggers, deprecation, etc.) ──
  const warnings = consoleMsgs.filter(m => m.type === 'warning');
  console.log(`\n══ TEST 2: Console Warnings ══`);
  console.log(`  Warnings: ${warnings.length}`);
  warnings.slice(0, 10).forEach(w => console.log(`  ⚠️  ${w.text}`));

  // ── Test 3: Layout shifts (CLS) during scroll ──
  console.log(`\n══ TEST 3: Cumulative Layout Shift during scroll ══`);
  const cls = await page.evaluate(() => {
    return new Promise(resolve => {
      let totalCLS = 0;
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            totalCLS += entry.value;
          }
        }
      });
      observer.observe({ type: 'layout-shift', buffered: true });

      // Scroll through the page
      const lenis = window.__lenis;
      if (lenis) {
        lenis.scrollTo(document.body.scrollHeight, { duration: 4, immediate: false });
      } else {
        window.scrollTo(0, document.body.scrollHeight);
      }

      setTimeout(() => {
        observer.disconnect();
        resolve(totalCLS);
      }, 5000);
    });
  });
  console.log(`  CLS score: ${cls.toFixed(4)} ${cls < 0.1 ? '✅ Good' : cls < 0.25 ? '⚠️ Needs Improvement' : '❌ Poor'}`);

  // ── Test 4: Long tasks during scroll ──
  console.log(`\n══ TEST 4: Long Tasks (>50ms) during scroll ══`);
  const longTasks = await page.evaluate(() => {
    return new Promise(resolve => {
      const tasks = [];
      const observer = new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          tasks.push({ duration: entry.duration, name: entry.name });
        }
      });
      observer.observe({ type: 'longtask', buffered: true });

      // Already scrolling from test 3, wait for it
      setTimeout(() => {
        observer.disconnect();
        resolve(tasks);
      }, 6000);
    });
  });
  console.log(`  Long tasks: ${longTasks.length} ${longTasks.length === 0 ? '✅' : '⚠️'}`);
  longTasks.forEach(t => console.log(`  ⚠️  ${t.duration.toFixed(1)}ms - ${t.name}`));

  // ── Test 5: getBoundingClientRect calls during scroll ──
  console.log(`\n══ TEST 5: Layout thrashing (getBoundingClientRect during scroll) ══`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);

  const layoutCalls = await page.evaluate(() => {
    return new Promise(resolve => {
      let calls = 0;
      const orig = Element.prototype.getBoundingClientRect;
      Element.prototype.getBoundingClientRect = function () {
        calls++;
        return orig.call(this);
      };

      const lenis = window.__lenis;
      if (lenis) {
        lenis.scrollTo(3000, { duration: 2 });
      } else {
        window.scrollTo(0, 3000);
      }

      setTimeout(() => {
        Element.prototype.getBoundingClientRect = orig;
        resolve(calls);
      }, 3000);
    });
  });
  console.log(`  getBoundingClientRect calls during scroll: ${layoutCalls} ${layoutCalls === 0 ? '✅' : layoutCalls < 5 ? '⚠️ Minor' : '❌ Thrashing'}`);

  // ── Test 6: Lenis active ──
  const lenisActive = await page.evaluate(() => !!window.__lenis);
  console.log(`\n══ TEST 6: Lenis Smooth Scroll ══`);
  console.log(`  Active: ${lenisActive ? '✅' : '❌'}`);

  // ── Test 7: Animation frame rate during scroll ──
  console.log(`\n══ TEST 7: Frame Rate during scroll ══`);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);

  const fps = await page.evaluate(() => {
    return new Promise(resolve => {
      const frames = [];
      let measuring = true;

      function measure(ts) {
        frames.push(ts);
        if (measuring) requestAnimationFrame(measure);
      }
      requestAnimationFrame(measure);

      const lenis = window.__lenis;
      if (lenis) {
        lenis.scrollTo(document.body.scrollHeight / 2, { duration: 2 });
      }

      setTimeout(() => {
        measuring = false;
        // Calculate FPS from frame timestamps
        const intervals = [];
        for (let i = 1; i < frames.length; i++) {
          intervals.push(frames[i] - frames[i - 1]);
        }
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        const avgFPS = 1000 / avgInterval;
        const droppedFrames = intervals.filter(i => i > 20).length; // >20ms = dropped at 60fps
        resolve({ avgFPS: avgFPS.toFixed(1), totalFrames: frames.length, droppedFrames });
      }, 3000);
    });
  });
  console.log(`  Avg FPS: ${fps.avgFPS} ${parseFloat(fps.avgFPS) > 55 ? '✅' : '⚠️'}`);
  console.log(`  Total frames: ${fps.totalFrames}`);
  console.log(`  Dropped frames (>20ms): ${fps.droppedFrames} ${fps.droppedFrames < 5 ? '✅' : '⚠️'}`);

  // ── Test 8: Check for flicker-causing CSS conflicts ──
  console.log(`\n══ TEST 8: CSS/Transform conflict check ══`);
  const conflicts = await page.evaluate(() => {
    const issues = [];
    
    // Check if any Motion-animated elements have !important transforms from CSS
    document.querySelectorAll('[style*="transform"]').forEach(el => {
      const computed = getComputedStyle(el);
      const inlineTransform = el.style.transform;
      const computedTransform = computed.transform;
      
      // Check if the element has both a CSS animation and inline transform
      if (computed.animationName && computed.animationName !== 'none' && inlineTransform) {
        issues.push(`${el.tagName}.${el.className.slice(0, 40)} has both CSS animation (${computed.animationName}) and inline transform`);
      }
    });

    // Check will-change usage
    let willChangeCount = 0;
    document.querySelectorAll('*').forEach(el => {
      const wc = getComputedStyle(el).willChange;
      if (wc && wc !== 'auto') willChangeCount++;
    });
    
    return { issues, willChangeCount };
  });
  console.log(`  Transform conflicts: ${conflicts.issues.length} ${conflicts.issues.length === 0 ? '✅' : '⚠️'}`);
  conflicts.issues.forEach(i => console.log(`  ⚠️  ${i}`));
  console.log(`  Elements with will-change: ${conflicts.willChangeCount} ${conflicts.willChangeCount < 20 ? '✅' : '⚠️ Too many promoted layers'}`);

  // ── Test 9: Film grain animation perf impact ──
  console.log(`\n══ TEST 9: Film grain layer check ══`);
  const grainCheck = await page.evaluate(() => {
    const grain = document.querySelector('.film-grain');
    if (!grain) return { exists: false };
    const style = getComputedStyle(grain);
    return {
      exists: true,
      animationName: style.animationName,
      opacity: style.opacity,
      mixBlendMode: style.mixBlendMode,
    };
  });
  console.log(`  Film grain: ${grainCheck.exists ? '✅ Present' : '❌ Missing'}`);
  if (grainCheck.exists) {
    console.log(`  Animation: ${grainCheck.animationName}, Opacity: ${grainCheck.opacity}, Blend: ${grainCheck.mixBlendMode}`);
  }

  // ── Summary ──
  console.log(`\n${'═'.repeat(60)}`);
  console.log(`  SUMMARY`);
  console.log(`${'═'.repeat(60)}`);
  const pass = errors.length === 0 && cls < 0.1 && longTasks.length <= 2 && parseFloat(fps.avgFPS) > 50;
  console.log(`  ${pass ? '✅ ALL CLEAR — ready to ship' : '⚠️  Issues found — see above'}`);
  console.log(`${'═'.repeat(60)}\n`);

  await browser.close();
})();
