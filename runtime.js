/* Small renderer for the mockup's template: {{value}}, <sc-if value>, <sc-for list as>. */
class DCLogic {
  constructor() { this.state = {}; }
  setState(update) {
    const part = typeof update === 'function' ? update(this.state) : update;
    this.state = Object.assign({}, this.state, part);
    if (this.__queue) this.__queue();
  }
}
(function () {
  const RE = /\{\{\s*([\w.$]+)\s*\}\}/g;
  const ONLY = /^\{\{\s*([\w.$]+)\s*\}\}$/;
  const PROPS = new Set(['value', 'checked', 'disabled', 'selected']);
  const get = (scope, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  const interp = (s, scope) => s.replace(RE, (m, p) => { const v = get(scope, p); return v == null ? '' : String(v); });

  const fire = (e) => { const fn = e.currentTarget.__on && e.currentTarget.__on[e.type]; if (fn) fn(e); };
  function listen(el, type, fn) { (el.__on = el.__on || {})[type] = fn; el.addEventListener(type, fire); }
  function applyProps(el) {
    for (const [n, v] of el.__props || []) {
      if (n !== 'value') el[n] = !!v;
      else { const s = v == null ? '' : String(v); if (el.value !== s) el.value = s; if (el.nodeName === 'SELECT' && el.selectedIndex < 0) el.selectedIndex = 0; }
    }
  }
  // Make the live children of a match those of b, reusing elements that are already there.
  function morph(a, b) {
    const next = [...b.childNodes];
    next.forEach((n, i) => {
      const o = a.childNodes[i];
      if (!o) { a.appendChild(n); return; }
      if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName || o.id !== n.id) { a.replaceChild(n, o); return; }
      if (n.nodeType === 3) { if (o.nodeValue !== n.nodeValue) o.nodeValue = n.nodeValue; return; }
      for (const at of [...o.attributes]) if (!n.hasAttribute(at.name) && !(o.nodeName === 'DETAILS' && at.name === 'open')) o.removeAttribute(at.name);
      for (const at of n.attributes) if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value);
      for (const t in o.__on || {}) o.removeEventListener(t, fire);
      o.__on = n.__on;
      for (const t in o.__on || {}) o.addEventListener(t, fire);
      morph(o, n);
      o.__props = n.__props; applyProps(o);
    });
    while (a.childNodes.length > next.length) a.lastChild.remove();
  }

  function kids(node, scope, out) { for (const n of node.childNodes) build(n, scope, out); }
  function build(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    const tag = node.tagName.toLowerCase();
    if (tag === 'sc-if') {
      const m = ONLY.exec(node.getAttribute('value') || '');
      if (m && get(scope, m[1])) kids(node, scope, out);
      return;
    }
    if (tag === 'sc-for') {
      const m = ONLY.exec(node.getAttribute('list') || '');
      const as = node.getAttribute('as') || 'item';
      ((m && get(scope, m[1])) || []).forEach((it) => kids(node, Object.assign({}, scope, { [as]: it }), out));
      return;
    }
    const el = document.createElementNS(node.namespaceURI, tag);
    const props = [];
    for (const a of node.attributes) {
      const n = a.name, v = a.value, m = ONLY.exec(v);
      if (n.startsWith('hint-')) continue;
      if (n.startsWith('on')) {
        const fn = m && get(scope, m[1]);
        if (typeof fn === 'function') listen(el, n.slice(2), fn);
        continue;
      }
      if (m && PROPS.has(n)) { props.push([n, get(scope, m[1])]); continue; }
      el.setAttribute(n, interp(v, scope));
    }
    kids(node, scope, el);
    el.__props = props; applyProps(el);
    out.appendChild(el);
  }
  window.mountDC = function (Cls) {
    const tpl = document.getElementById('tpl').content;
    const root = document.getElementById('app');
    const c = new Cls();
    let pending = false;
    c.__queue = () => { if (!pending) { pending = true; queueMicrotask(render); } };
    function render() {
      pending = false;
      const frag = document.createDocumentFragment();
      const vals = c.renderVals();
      for (const n of tpl.childNodes) build(n, vals, frag);
      morph(root, frag);
    }
    render();
  };
})();
