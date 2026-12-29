// Sample catalog. Replace with the shop's real list.
// id, type, engine, name, fits, condition, price, core deposit, stock
// Sample brand for each part. Replace with the real brands.
const BRAND = {"t60": "Garrett", "j59": "Bosch", "t67": "Holset", "k60": "Garrett", "t73": "Garrett", "t59": "Holset", "tlb": "Garrett", "j73": "Bosch", "j60": "Bosch", "jlb": "Bosch", "j67": "Bosch", "p59": "Bosch", "plb": "Bosch", "a67": "Holset", "a60": "Garrett", "o60": "Bosch", "td60": "BorgWarner", "tisx": "Holset", "tc15": "BorgWarner", "jd60": "Delphi", "kc15": "BorgWarner", "tjd": "BorgWarner", "jjd": "Denso", "pjd": "Denso", "tci": "Holset"};
const ITEMS = [
['t60','turbo','p60','Garrett GT3782VA turbocharger','Ford 6.0 Power Stroke, 2003–2007','Rebuilt',895,250,3],
['j59','inj','c59','Fuel injector set of 6','Ram 5.9 Cummins, 2004.5–2007','Rebuilt',1650,600,2],
['t67','turbo','c67','Holset HE351VE turbocharger','Ram 6.7 Cummins, 2007.5–2012','Rebuilt',1595,500,2],
['k60','kit','p60','Turbo install gasket kit','Ford 6.0 Power Stroke, 2003–2007','New',45,0,12],
['t73','turbo','p73','Garrett GTP38 turbocharger','Ford 7.3 Power Stroke, 1999.5–2003','Rebuilt',750,200,4],
['t59','turbo','c59','Holset HE351CW turbocharger','Ram 5.9 Cummins, 2004.5–2007','New',1150,0,1],
['tlb','turbo','lbz','Garrett GT3788VA turbocharger','Chevy/GMC 6.6 Duramax LBZ/LMM, 2006–2010','Rebuilt',1395,400,0],
['j73','inj','p73','Fuel injector, single','Ford 7.3 Power Stroke, 1999.5–2003','Rebuilt',195,75,16],
['j60','inj','p60','Fuel injector, single','Ford 6.0 Power Stroke, 2003–2007','Rebuilt',225,100,16],
['jlb','inj','lb7','Fuel injector set of 8','Chevy/GMC 6.6 Duramax LB7, 2001–2004','Rebuilt',2150,800,1],
['j67','inj','c67','Fuel injector, single','Ram 6.7 Cummins, 2007.5–2012','New',425,0,6],
['p59','pump','c59','Bosch CP3 injection pump','Ram 5.9 Cummins, 2004.5–2007','Rebuilt',795,250,2],
['plb','pump','lbz','Bosch CP3 injection pump','Chevy/GMC 6.6 Duramax LBZ/LMM, 2006–2010','Rebuilt',845,250,1],
['a67','act','c67','Electronic turbo actuator','Ram 6.7 Cummins, 2007.5–2012','New',495,0,3],
['a60','act','p60','Turbo vane control solenoid','Ford 6.0 Power Stroke, 2003–2007','New',110,0,8],
['o60','kit','p60','Injector seal kit','Ford 6.0 Power Stroke, 2003–2007','New',35,0,20],
['td60','turbo','d60','Detroit Series 60 turbocharger','Big rigs with Detroit Series 60','Rebuilt',1295,350,2],
['tisx','turbo','isx','Cummins ISX15 turbocharger','Big rigs with Cummins ISX15','Rebuilt',2495,900,1],
['tc15','turbo','c15','Cat C15 turbocharger','Big rigs with Cat C15','New',1850,0,2],
['jd60','inj','d60','Detroit Series 60 injector, single','Big rigs with Detroit Series 60','Rebuilt',375,150,6],
['kc15','kit','c15','Cat C15 turbo gasket kit','Big rigs with Cat C15','New',85,0,9],
['tjd','turbo','jd','John Deere PowerTech turbocharger','John Deere 6.8 PowerTech tractors','Rebuilt',795,200,3],
['jjd','inj','jd','John Deere injector, single','John Deere 4.5 and 6.8 PowerTech tractors','New',165,0,12],
['pjd','pump','jd','John Deere injection pump','John Deere 6.8 PowerTech tractors','Rebuilt',1450,500,1],
['tci','turbo','ci','Case IH turbocharger','Case IH tractors with 8.3 Cummins','New',895,0,2]
].map(([id,type,eng,name,fit,cond,price,core,n]) => ({id,type,eng,name,fit,cond,price,core,n,brand:BRAND[id]}));
const CATS = [['all', 'All parts'], ['turbo', 'Turbochargers'], ['inj', 'Fuel injectors'], ['pump', 'Injection pumps'], ['small', 'Kits and actuators']];
const VEH = { jd: 'v-farm', ci: 'v-farm', d60: 'v-rig', isx: 'v-rig', c15: 'v-rig' };
const BRANDS = ['BorgWarner', 'Garrett', 'Holset', 'Bosch', 'Denso', 'Delphi'];
const ENGINES = [['p60', 'Ford 6.0 Power Stroke', 'Pickups'], ['p73', 'Ford 7.3 Power Stroke', 'Pickups'], ['c59', 'Ram 5.9 Cummins', 'Pickups'], ['c67', 'Ram 6.7 Cummins', 'Pickups'], ['lbz', 'Duramax LBZ/LMM', 'Pickups'], ['isx', 'Cummins ISX15', 'Big rigs'], ['c15', 'Cat C15', 'Big rigs'], ['jd', 'John Deere PowerTech', 'Tractors']];
const FEATURED = ['t60', 'jd60', 'pjd', 'j59', 't67', 'tc15', 'j60', 'tjd'];
// Stand-in photos from Wikimedia Commons. Replace with the shop's own photos.
const PHOTO = { turbo: 'images/turbo2.jpg', turbo2: 'images/turbo2.jpg', inj: 'images/inj.jpg', inj2: 'images/inj2.jpg', pump: 'images/pump.jpg', pump2: 'images/pump2.jpg', pump3: 'images/pump3.jpg', kit: 'images/kit.jpg', truck: 'images/truck.jpg', farm: 'images/farm.jpg', rig: 'images/rig.jpg' };
const keyOf = (p) => p.type === 'turbo' ? (VEH[p.eng] ? 'turbo2' : 'turbo') : p.type === 'inj' ? (p.eng === 'd60' ? 'inj2' : 'inj') : p.type === 'pump' ? (VEH[p.eng] ? 'pump2' : 'pump3') : p.type;
const photoOf = (p) => PHOTO[keyOf(p)];
const usd = (n) => '$' + n.toLocaleString('en-US');
const nParts = (n) => n + (n === 1 ? ' part' : ' parts');
const inCat = (p, c) => c === 'all' || p.type === c || (c === 'small' && (p.type === 'kit' || p.type === 'act'));
// Pickup orders: true = pay in person at pickup, false = pay online first, then the shop holds the parts.
const PAY_IN_PERSON = true;
const PICKUP = PAY_IN_PERSON
  ? { button: 'Hold for pickup', total: 'Due at pickup', fine: 'We hold your parts for 14 days. You pay in person when you pick up.', banner: 'Pay in person when you pick up.', step: 'Pay in person when you pick up, then take your parts. Bring your old part to get the core deposit back.', aside: 'Pay at pickup', due: 'Due at pickup' }
  : { button: 'Pay and hold for pickup', total: 'Total', fine: 'You pay online now, and we hold your parts for 14 days.', banner: 'Paid online. Bring your hold number when you pick up.', step: 'Pick up your parts. Bring your old part to get the core deposit back.', aside: 'Paid online', due: 'Paid' };
const RESET = { cat: 'all', brand: 'all', engine: 'all', cond: 'all', q: '' };

const holdVals = (h, show) => {
  if (!h) return { holdLines: [], holdUntil: '', holdNo: '', holdSub: '$0', holdCores: '$0', holdTotal: '$0' };
  const items = ITEMS.filter((p) => h.cart[p.id]);
  const sum = (k) => items.reduce((t, p) => t + p[k] * h.cart[p.id], 0);
  return { holdLines: items.map((p) => ({ ...show(p), n: h.cart[p.id], sum: usd(p.price * h.cart[p.id]) })), holdUntil: h.until, holdNo: h.no, holdSub: usd(sum('price')), holdCores: usd(sum('core')), holdTotal: usd(sum('price') + sum('core')) };
};

class Component extends DCLogic {
  state = { screen: 'home', ...RESET, sort: 'pop', id: 't60', cart: {}, added: false, stopped: false, ship: true, hold: null };
  go(screen, more) { clearTimeout(this.timer); this.setState({ screen, added: false, stopped: false, ...more }); window.scrollTo(0, 0); }
  jump(id) {
    const to = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    if (this.state.screen !== 'home') { this.go('home'); setTimeout(to, 60); } else to();
  }
  qty(id, d) { this.setState((s) => { const cart = { ...s.cart }; const n = Math.min((cart[id] || 0) + d, ITEMS.find((p) => p.id === id).n); if (n > 0) cart[id] = n; else delete cart[id]; return { cart, stopped: false }; }); }
  add(id) { this.qty(id, 1); if (this.state.screen === 'cart') return; clearTimeout(this.timer); this.setState({ added: true }); this.timer = setTimeout(() => this.setState({ added: false }), 5000); }
  placeHold() {
    const s = this.state;
    const until = new Date(Date.now() + 14 * 864e5).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    const no = 'TS-' + String(Math.floor(1000 + Math.random() * 9000));
    this.go('hold', { hold: { cart: { ...s.cart }, until, no }, cart: {} });
  }
  renderVals() {
    const s = this.state;
    const show = (p) => ({ ...p, photo: photoOf(p), alt: 'Stand-in photo for ' + p.name, objFit: /turbo|inj2/.test(keyOf(p)) ? 'cover' : 'contain', priceT: usd(p.price), coreT: p.core ? '+ ' + usd(p.core) + ' core deposit' : 'No core deposit', stock: p.n ? p.n + ' in stock' : 'Out of stock', stockCls: p.n ? '' : 'out', out: !p.n, addT: p.n ? 'Add to cart' : 'Sold out', open: () => this.go('item', { id: p.id }), add: () => this.add(p.id) });
    const q = s.q.trim().toLowerCase();
    const list = ITEMS.filter((p) => inCat(p, s.cat) && (s.brand === 'all' || p.brand === s.brand) && (s.engine === 'all' || p.eng === s.engine || (VEH[p.eng] || 'v-truck') === s.engine) && (s.cond === 'all' || p.cond === s.cond) && (p.name + ' ' + p.brand + ' ' + p.fit + ' ' + p.cond).toLowerCase().includes(q));
    if (s.sort !== 'pop') list.sort((a, b) => s.sort === 'low' ? a.price - b.price : b.price - a.price);
    const inCart = ITEMS.filter((p) => s.cart[p.id]);
    const sum = (k) => inCart.reduce((t, p) => t + p[k] * s.cart[p.id], 0);
    const shopWith = (more) => () => this.go('shop', { ...RESET, ...more });
    const cats = CATS.map(([id, name]) => ({ name, on: s.cat === id, cls: s.cat === id ? 'on' : '', photo: PHOTO[id === 'small' ? 'kit' : id], countT: nParts(ITEMS.filter((p) => inCat(p, id)).length), pick: () => s.screen === 'shop' ? this.setState({ cat: id }) : this.go('shop', { ...RESET, cat: id }) }));
    return {
      isHome: s.screen === 'home', isShop: s.screen === 'shop', isItem: s.screen === 'item', isCart: s.screen === 'cart', isHold: s.screen === 'hold', navShop: s.screen === 'shop' ? 'on' : '',
      goHome: () => this.go('home'), goShop: shopWith({}), goCart: () => this.go('cart'),
      goVehicles: () => this.jump('vehicles'), goBrands: () => this.jump('brands'), goEngines: () => this.jump('engines'),
      goFound: () => this.go('shop', { ...RESET, engine: s.engine }),
      engine: s.engine, brand: s.brand, cond: s.cond, q: s.q, sort: s.sort,
      setEngine: (e) => this.setState({ engine: e.target.value }), setBrand: (e) => this.setState({ brand: e.target.value }), setCond: (e) => this.setState({ cond: e.target.value }), setQ: (e) => this.setState({ q: e.target.value }), setSort: (e) => this.setState({ sort: e.target.value }),
      clear: () => this.setState(RESET), filtered: s.cat !== 'all' || s.brand !== 'all' || s.engine !== 'all' || s.cond !== 'all' || !!q,
      cats, tiles: cats.slice(1),
      vehicles: [['v-truck', 'Pickups', 'truck'], ['v-farm', 'Tractors', 'farm'], ['v-rig', 'Big rigs', 'rig']].map(([id, name, ph]) => ({ name, photo: PHOTO[ph], pick: shopWith({ engine: id }) })),
      brandTiles: BRANDS.map((b) => ({ name: b, countT: nParts(ITEMS.filter((p) => p.brand === b).length), pick: shopWith({ brand: b }) })),
      engineTiles: ENGINES.map(([id, name, sub]) => ({ name, sub, countT: nParts(ITEMS.filter((p) => p.eng === id).length), pick: shopWith({ engine: id }) })),
      featured: FEATURED.map((id) => show(ITEMS.find((p) => p.id === id))),
      list: list.map(show), none: !list.length, found: nParts(list.length),
      item: show(ITEMS.find((p) => p.id === s.id)),
      lines: inCart.map((p) => ({ ...show(p), n: s.cart[p.id], sum: usd(p.price * s.cart[p.id]), less: () => this.qty(p.id, -1), remove: () => this.qty(p.id, -s.cart[p.id]) })),
      empty: !inCart.length, hasItems: inCart.length > 0, count: inCart.reduce((t, p) => t + s.cart[p.id], 0),
      sub: usd(sum('price')), cores: usd(sum('core')), total: usd(sum('price') + sum('core')),
      ship: s.ship, pickup: !s.ship, shipT: s.ship ? 'At checkout' : 'None', setShip: () => this.setState({ ship: true }), setPickup: () => this.setState({ ship: false }),
      added: s.added, stopped: s.stopped,
      checkout: () => s.ship ? this.setState({ stopped: true }) : this.placeHold(),
      taxT: s.ship ? 'At checkout' : 'At the shop', checkoutT: s.ship ? 'Check out' : PICKUP.button, totalLabel: s.ship ? 'Total so far' : PICKUP.total, pk: PICKUP,
      fineT: s.ship ? 'Shipping is the actual cost, based on weight and distance. Shipped orders are paid online.' : PICKUP.fine,
      ...holdVals(s.hold, show)
    };
  }
}

mountDC(Component);
