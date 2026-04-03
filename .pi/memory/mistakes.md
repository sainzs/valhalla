## 2026-04-03 21:56
id: note-mnjg102d-8eyo70
source: manual
category: mistakes
kind: workflow
fingerprint: manual|workflow|unknown|performance:-never-call-getboundingclientrect-inside-scroll-event-handlers.-it
tags: performance, layout-reflow, scroll
confidence: high

summary:
Performance: never call getBoundingClientRect() inside scroll event handlers. It forces synchronous layout reflow (causes long tasks). Fix: cache offsetTop/offsetHeight on mount, update on resize only. Pass scrollY from event detail (Lenis) instead of computing from rect. In Gallery, this dropped getBoundingClientRect calls from N/scroll to 0/scroll.

## 2026-04-03 21:56
id: note-mnjg102d-f7bokc
source: manual
category: mistakes
kind: workflow
fingerprint: manual|workflow|unknown|performance:-solidjs-signals-in-raf-loops-are-expensive.-customcursor-was-callin
tags: performance, solidjs, signals, raf
confidence: high

summary:
Performance: SolidJS signals in RAF loops are expensive. CustomCursor was calling setRingPos() + setPos() 60x/sec even at idle. Fix: write style.transform directly to DOM refs in the RAF loop — bypass signals entirely for position. Signals should only be used for infrequent state (visible, hovering), not continuous animation values.

## 2026-04-03 21:56
id: note-mnjg102e-z8wrc5
source: manual
category: mistakes
kind: workflow
fingerprint: manual|workflow|unknown|performance:-mousemove-fires-200x/sec.-never-call-setsignal-directly-in-a-mo
tags: performance, mousemove, raf-throttle, solidjs
confidence: high

summary:
Performance: mousemove fires 100-200x/sec. Never call setSignal() directly in a mousemove handler — it causes SolidJS reactive updates at that rate. Fix: buffer in plain mutable vars, apply in a requestAnimationFrame with a ticking flag so signal updates are capped at 60fps. Pattern: let ticking=false; const onMove = (e) => { bufX = e.clientX; if (!ticking) { ticking=true; raf(() => { setSignal(bufX); ticking=false; }); }}.
