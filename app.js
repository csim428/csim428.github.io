// Sample catalog. Replace with the shop's real list.
// id, type, engine, name, fits, condition, price, core deposit, stock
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
].map(([id,type,eng,name,fit,cond,price,core,n]) => ({id,type,eng,name,fit,cond,price,core,n}));
const BRAND = { t60: 'Garrett', t73: 'Garrett', tlb: 'Garrett', k60: 'Garrett', t67: 'Holset', t59: 'Holset', a67: 'Holset', tisx: 'Holset', tci: 'Holset', td60: 'BorgWarner', tc15: 'BorgWarner', tjd: 'BorgWarner', kc15: 'BorgWarner', a60: 'BorgWarner', jd60: 'Delphi', jjd: 'Denso', pjd: 'Denso' };
ITEMS.forEach((p) => { p.brand = BRAND[p.id] || 'Bosch'; });
const CATS = [['all','All parts'],['turbo','Turbochargers'],['inj','Fuel injectors'],['pump','Injection pumps'],['small','Kits and actuators']];
const VEH = { jd: 'v-farm', ci: 'v-farm', d60: 'v-rig', isx: 'v-rig', c15: 'v-rig' };
const vehOf = (e) => e.startsWith('v-') ? e : (VEH[e] || 'v-truck');
const ENGINES = [['p60','Ford 6.0 Power Stroke'],['p73','Ford 7.3 Power Stroke'],['c67','Ram 6.7 Cummins'],['c59','Ram 5.9 Cummins'],['jd','John Deere PowerTech'],['c15','Cat C15'],['d60','Detroit Series 60']];
const FEATURED = ['tc15', 't67', 'j59', 'pjd'];
// Stand-in photos from Wikimedia Commons. Replace with the shop's own photos.
const PHOTO = {"kkk": "photos/kkk.jpg", "redcard": "photos/redcard.jpg", "duramax": "photos/duramax.jpg", "inj": "photos/inj.jpg", "inj2": "photos/inj2.jpg", "pump": "photos/pump.jpg", "pump2": "photos/pump2.jpg", "kit": "photos/kit.jpg", "truck": "photos/truck.jpg", "farm": "photos/farm.jpg", "rig": "photos/rig.jpg"};
const keyOf = (p) => p.type === 'turbo' ? (['c59','c67','isx','ci'].includes(p.eng) ? 'redcard' : ['lbz','p60','p73'].includes(p.eng) ? 'duramax' : 'kkk') : p.type === 'inj' ? (p.eng === 'd60' ? 'inj2' : 'inj') : p.type === 'pump' ? (VEH[p.eng] ? 'pump2' : 'pump') : p.type;
const FIT = () => ({ objFit: 'cover', pad: '0' });
const usd = (n) => '$' + n.toLocaleString('en-US');
const parts = (n) => n + (n === 1 ? ' part' : ' parts');
const inCat = (p, c) => c === 'all' || p.type === c || (c === 'small' && (p.type === 'kit' || p.type === 'act'));
const fits = (p, e) => e === 'all' || p.eng === e || vehOf(p.eng) === e;
const NONE = { cat: 'all', engine: 'all', cond: 'all', brand: 'all', q: '' };
class Component extends DCLogic {
state = { screen: 'home', ...NONE, sort: 'pop', id: 't60', cart: {}, added: false, stopped: false, ship: true };
go(screen, more) { clearTimeout(this.timer); this.setState({ screen, added: false, stopped: false, ...more }); window.scrollTo(0, 0); }
qty(id, d) { this.setState((s) => { const cart = { ...s.cart }; const n = Math.min((cart[id] || 0) + d, ITEMS.find((p) => p.id === id).n); if (n > 0) cart[id] = n; else delete cart[id]; return { cart, stopped: false }; }); }
add(id) { this.qty(id, 1); clearTimeout(this.timer); this.setState({ added: true }); this.timer = setTimeout(() => this.setState({ added: false }), 5000); }
componentWillUnmount() { clearTimeout(this.timer); }
renderVals() {
const s = this.state;
const show = (p) => { const k = keyOf(p); return { ...p, ...FIT(k), photo: PHOTO[k], noPhoto: !PHOTO[k], alt: 'Stand-in photo for ' + p.name, priceT: usd(p.price), coreT: p.core ? '+ ' + usd(p.core) + ' core deposit' : 'No core deposit', stock: p.n ? p.n + ' in stock' : 'Out of stock', tagBg: p.cond === 'New' ? '#d3221d' : '#170e0d', out: !p.n, addT: p.n ? 'Add to cart' : 'Sold out', addBg: p.n ? '#d3221d' : '#75625f', open: () => this.go('item', { id: p.id }), add: () => this.add(p.id) }; };
const q = s.q.trim().toLowerCase();
const list = ITEMS.filter((p) => inCat(p, s.cat) && fits(p, s.engine) && (s.cond === 'all' || p.cond === s.cond) && (s.brand === 'all' || p.brand === s.brand) && (p.name + ' ' + p.fit + ' ' + p.cond + ' ' + p.brand).toLowerCase().includes(q));
if (s.sort !== 'pop') list.sort((a, b) => s.sort === 'low' ? a.price - b.price : b.price - a.price);
const inCart = ITEMS.filter((p) => s.cart[p.id]);
const sum = (k) => inCart.reduce((t, p) => t + p[k] * s.cart[p.id], 0);
const count = inCart.reduce((t, p) => t + s.cart[p.id], 0);
const veh = s.engine === 'all' ? 'v-truck' : vehOf(s.engine);
const cats = CATS.map(([id, name]) => { const k = { turbo: 'kkk', inj: 'inj', pump: 'pump2', small: 'kit' }[id]; return { name, ...FIT(k || ''), photo: PHOTO[k], n: ITEMS.filter((p) => inCat(p, id)).length, on: s.cat === id, bg: s.cat === id ? '#ffffff' : '#170e0d', fg: s.cat === id ? '#a31511' : '#ffffff', pick: () => s.screen === 'shop' ? this.setState({ cat: id }) : this.go('shop', { ...NONE, cat: id }) }; });
return {
isHome: s.screen === 'home', isShop: s.screen === 'shop', isItem: s.screen === 'item', isCart: s.screen === 'cart', isHeld: s.screen === 'held',
goHome: () => this.go('home', s.screen === 'held' ? { cart: {}, ...NONE } : {}), goShop: () => this.go('shop', NONE), goBack: () => this.go('shop'), goCart: () => this.go('cart'),
goPickup: () => { this.go('home'); setTimeout(() => { const el = document.getElementById('pickup'); if (el) el.scrollIntoView(); }, 80); },
goFound: () => this.go('shop', { ...NONE, engine: s.engine === 'all' ? 'v-truck' : s.engine }),
fitN: parts(ITEMS.filter((p) => fits(p, s.engine === 'all' ? 'v-truck' : s.engine)).length), total25: ITEMS.length,
istruck: veh === 'v-truck', isfarm: veh === 'v-farm', isrig: veh === 'v-rig',
engine: s.engine, brand: s.brand, cond: s.cond, q: s.q, sort: s.sort,
setEngine: (e) => this.setState({ engine: e.target.value }), setBrand: (e) => this.setState({ brand: e.target.value }), setCond: (e) => this.setState({ cond: e.target.value }), setQ: (e) => this.setState({ q: e.target.value }), setSort: (e) => this.setState({ sort: e.target.value }),
clear: () => this.setState(NONE), filtered: Object.keys(NONE).some((k) => s[k] !== NONE[k]),
shopT: s.cat === 'all' ? 'All parts' : CATS.find((c) => c[0] === s.cat)[1],
cats, tiles: cats.slice(1), featured: FEATURED.map((id) => show(ITEMS.find((p) => p.id === id))),
vehicles: [['v-truck', 'Pickups', '50% 60%', 'clamp(18px, 3vw, 40px)'], ['v-farm', 'Tractors', '50% 50%', 'clamp(18px, 7vw, 100px)'], ['v-rig', 'Big rigs', '70% 40%', 'clamp(18px, 7vw, 100px)']].map(([id, name, pos, left]) => ({ name, pos, left, photo: PHOTO[id.slice(2)], n: ITEMS.filter((p) => fits(p, id)).length, on: veh === id, bg: veh === id ? '#d3221d' : '#3b2724', choose: () => this.setState({ engine: id }), pick: () => this.go('shop', { ...NONE, engine: id }) })),
brands: ['BorgWarner', 'Garrett', 'Holset', 'Bosch', 'Denso', 'Delphi'].map((name) => ({ name, n: parts(ITEMS.filter((p) => p.brand === name).length), pick: () => this.go('shop', { ...NONE, brand: name }) })),
engines: ENGINES.map(([id, name]) => ({ name, n: parts(ITEMS.filter((p) => p.eng === id).length), pick: () => this.go('shop', { ...NONE, engine: id }) })),
list: list.map(show), none: !list.length, found: parts(list.length),
items1: [show(ITEMS.find((p) => p.id === s.id))],
lines: inCart.map((p) => ({ ...show(p), pad: '0', qty: s.cart[p.id], sum: usd(p.price * s.cart[p.id]), less: () => this.qty(p.id, -1), more: () => this.qty(p.id, 1), remove: () => this.qty(p.id, -s.cart[p.id]) })),
empty: !inCart.length, hasItems: inCart.length > 0, count, heldN: parts(count),
sub: usd(sum('price')), cores: usd(sum('core')), total: usd(sum('price') + sum('core')),
ship: s.ship, pickup: !s.ship, shipBg: s.ship ? '#d3221d' : '#3b2724', pickBg: s.ship ? '#3b2724' : '#d3221d',
shipT: s.ship ? 'At checkout' : 'None', taxT: s.ship ? 'At checkout' : 'At the shop', totalL: s.ship ? 'Total so far' : 'Due at the shop', goT: s.ship ? 'Check out and pay' : 'Reserve for pickup',
howT: s.ship ? 'Anywhere in the US. You pay the actual shipping cost, based on weight and distance.' : 'No payment online. We hold your order for 14 days at 115 N Main St, Shreveport. Pay in person.',
setShip: () => this.setState({ ship: true, stopped: false }), setPickup: () => this.setState({ ship: false, stopped: false }),
added: s.added, stopped: s.stopped, checkout: () => s.ship ? this.setState({ stopped: true }) : this.go('held')
};
}
}

mountDC(Component);
