// The hover card for a code name or path in the docs (scripts/code-links.mjs adds the links): its
// declaration, the comment above it in the code, and where it is. Shown on hover or keyboard focus;
// Escape hides it. Each link goes to the code on GitHub, so the card adds nothing a reader without
// it misses. On a touch screen there is no hover, so the first tap on a name shows its card instead
// of following the link; the card's own link, or a second tap on the name, follows it. A tap
// anywhere else hides the card. Adapted from the ncurses docs site's code hints.
(() => {
  if (window.__dxHints) return;
  window.__dxHints = true;
  const KIND = { function: 'Function', type: 'Type', variable: 'Global', macro: 'Macro', constant: 'Constant', file: 'File', folder: 'Folder' };
  let hint;
  let current;
  let armed;
  let pointerType = 'mouse';
  const hide = () => {
    if (hint) hint.hidden = true;
    current = undefined;
    armed = undefined;
  };
  const show = (a) => {
    if (!hint) {
      hint = document.createElement('div');
      hint.className = 'dx-hint';
      hint.setAttribute('role', 'tooltip');
      hint.id = 'dx-hint';
      document.body.append(hint);
    }
    current = a;
    hint.replaceChildren();
    const kind = document.createElement('span');
    kind.className = 'dx-hint-kind';
    kind.textContent = KIND[a.dataset.kind] ?? '';
    const decl = document.createElement('code');
    decl.textContent = a.dataset.decl || a.textContent;
    hint.append(kind, decl);
    if (a.dataset.doc) {
      const doc = document.createElement('span');
      doc.className = 'dx-hint-doc';
      doc.textContent = a.dataset.doc;
      hint.append(doc);
    }
    const where = document.createElement('a');
    where.className = 'dx-hint-where';
    where.href = a.href;
    where.textContent = `${a.dataset.where ?? ''} on GitHub`;
    hint.append(where);
    hint.hidden = false;
    a.setAttribute('aria-describedby', 'dx-hint');
    const r = a.getBoundingClientRect();
    const w = hint.offsetWidth;
    const h = hint.offsetHeight;
    const left = Math.max(8, Math.min(r.left, innerWidth - w - 8));
    const below = r.bottom + 6;
    hint.style.left = `${left}px`;
    hint.style.top = `${below + h > innerHeight - 8 ? Math.max(8, r.top - h - 6) : below}px`;
  };
  const target = (e) => e.target instanceof Element && e.target.closest('a.dx-sym');
  document.addEventListener('pointerdown', (e) => { pointerType = e.pointerType || 'mouse'; }, { capture: true, passive: true });
  document.addEventListener('click', (e) => {
    if (pointerType === 'mouse' || e.detail === 0) return;
    const a = target(e);
    if (a) {
      if (a === armed) return;
      e.preventDefault();
      show(a);
      armed = a;
    } else if (current && !(e.target instanceof Element && e.target.closest('.dx-hint'))) hide();
  });
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const a = target(e);
    if (a && a !== current) show(a);
    else if (!a && current && !(e.target instanceof Element && e.target.closest('.dx-hint'))) hide();
  });
  document.addEventListener('focusin', (e) => {
    if (pointerType !== 'mouse' && e.target === armed) return;
    const a = target(e);
    if (a) show(a);
    else hide();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  addEventListener('scroll', hide, { passive: true, capture: true });
})();
