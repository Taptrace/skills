// Evaluate as a browser expression, e.g. via Playwright page.evaluate(source).
// Heuristics only. A pointer target or a diagram may legitimately have a rail.
(() => {
  const report = { nestedPanels: [], repeatedControls: [], smallTargets: [], roundedRails: [], clippedLabels: [], unnamedControls: [], horizontalOverflow: false };
  const doc = document.documentElement;
  report.horizontalOverflow = doc.scrollWidth > doc.clientWidth + 1;
  const path = node => {
    const parts = [];
    for (let el = node; el && el !== document.body; el = el.parentElement) {
      let n = 1;
      for (let s = el.previousElementSibling; s; s = s.previousElementSibling) n++;
      parts.unshift(el.localName + ':nth-child(' + n + ')');
    }
    return ['body', ...parts].join(' > ');
  };
  const panels = new Set(), labels = new Map();
  for (const el of document.body.querySelectorAll('*')) {
    if (!el.getClientRects().length) continue;
    const css = getComputedStyle(el);
    if (css.visibility !== 'visible' || css.opacity === '0') continue;
    const leading = css.direction === 'rtl' ? 'Right' : 'Left';
    const rounded = ['Top','Bottom'].some(side => parseFloat(css['border'+side+leading+'Radius']) > 0);
    const edge = parseFloat(css.borderInlineStartWidth);
    const stripe = css.boxShadow.split(/,(?![^(]*\))/).some(shadow => {
      if (!shadow.includes('inset')) return false;
      const [x,y,blur,spread] = (shadow.match(/-?[\d.]+px/g) || []).map(parseFloat);
      return (leading === 'Left' ? x : -x) >= 2 && !y && !blur && !spread;
    });
    if (rounded && (stripe || (edge >= 2 && edge > parseFloat(css.borderInlineEndWidth))))
      report.roundedRails.push(path(el));
    const bounds = el.getBoundingClientRect();
    const control = el.matches('button,a[href],[role="button"],input,select');
    if (!control && rounded && bounds.width >= 120 && bounds.height >= 60 &&
      (css.boxShadow !== "none" || parseFloat(css.borderTopWidth) > 0) && el.childElementCount > 0) {
      panels.add(el);
      for (let parent = el.parentElement; parent; parent = parent.parentElement) {
        if (panels.has(parent)) { report.nestedPanels.push(path(el)); break; }
      }
    }
    if (control && bounds.width && bounds.height && Math.min(bounds.width, bounds.height) < 24)
      report.smallTargets.push(path(el));
    if (!el.matches('button, a[href], [role="button"]')) continue;
    const name = (el.getAttribute("aria-label") || el.textContent).trim().replace(/\s+/g," ").toLowerCase();
    if (name && name.length <= 60) {
      if (!labels.has(name)) labels.set(name, []);
      labels.get(name).push(path(el));
    }
    if (['hidden','clip'].includes(css.overflowX) && el.scrollWidth > el.clientWidth + 1)
      report.clippedLabels.push(path(el));
    if (!el.textContent.trim() && !['aria-label','aria-labelledby','title'].some(k => el.getAttribute(k)?.trim()) && !el.querySelector('img[alt]:not([alt=""])'))
      report.unnamedControls.push(path(el));
  }
  report.repeatedControls = [...labels.values()].filter(group => group.length > 1);
  return report;
})()
