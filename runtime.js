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
        if (typeof fn === 'function') el.addEventListener(n.slice(2), fn);
        continue;
      }
      if (m && PROPS.has(n)) { props.push([n, get(scope, m[1])]); continue; }
      el.setAttribute(n, interp(v, scope));
    }
    kids(node, scope, el);
    for (const [n, v] of props) { if (n === 'value') el.value = v == null ? '' : v; else el[n] = !!v; }
    out.appendChild(el);
  }
  function pathOf(el, root) {
    const p = [];
    while (el && el !== root) { const par = el.parentNode; if (!par) return null; p.unshift([...par.children].indexOf(el)); el = par; }
    return el === root ? p : null;
  }
  window.mountDC = function (Cls) {
    const tpl = document.getElementById('tpl').content;
    const root = document.getElementById('app');
    const c = new Cls();
    let pending = false;
    c.__queue = () => { if (!pending) { pending = true; queueMicrotask(render); } };
    function render() {
      pending = false;
      const ae = document.activeElement;
      const fid = ae && ae !== document.body && root.contains(ae) ? ae.id : '';
      const fpath = ae && root.contains(ae) && !fid ? pathOf(ae, root) : null;
      const sel = ae && fid && typeof ae.selectionStart === 'number' ? [ae.selectionStart, ae.selectionEnd] : null;
      const sx = window.scrollX, sy = window.scrollY;
      const frag = document.createDocumentFragment();
      const vals = c.renderVals();
      for (const n of tpl.childNodes) build(n, vals, frag);
      root.replaceChildren(frag);
      let f = fid ? document.getElementById(fid) : null;
      if (!f && fpath) { f = root; for (const i of fpath) { f = f && f.children[i]; } }
      if (f && f.focus) {
        f.focus({ preventScroll: true });
        if (sel && f.setSelectionRange) { try { f.setSelectionRange(sel[0], sel[1]); } catch (e) {} }
      }
      window.scrollTo(sx, sy);
    }
    render();
  };
})();
