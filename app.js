(()=>{var V=Object.create;var W=Object.defineProperty;var Z=Object.getOwnPropertyDescriptor;var ee=Object.getOwnPropertyNames;var te=Object.getPrototypeOf,ne=Object.prototype.hasOwnProperty;var re=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var oe=(e,r,l,s)=>{if(r&&typeof r=="object"||typeof r=="function")for(let c of ee(r))!ne.call(e,c)&&c!==l&&W(e,c,{get:()=>r[c],enumerable:!(s=Z(r,c))||s.enumerable});return e};var ae=(e,r,l)=>(l=e!=null?V(te(e)):{},oe(r||!e||!e.__esModule?W(l,"default",{value:e,enumerable:!0}):l,e));var G=re((q,z)=>{(function(e,r){if(typeof q=="object"&&typeof z=="object")z.exports=r();else if(typeof define=="function"&&define.amd)define([],r);else{var l=r();for(var s in l)(typeof q=="object"?q:e)[s]=l[s]}})(q,function(){return(()=>{"use strict";var e={870:(s,c,m)=>{m.r(c),m.d(c,{createEndpoint:()=>x,expose:()=>$,proxy:()=>T,proxyMarker:()=>j,releaseProxy:()=>h,transfer:()=>O,transferHandlers:()=>y,windowEndpoint:()=>K,wrap:()=>n});let j=Symbol("Comlink.proxy"),x=Symbol("Comlink.endpoint"),h=Symbol("Comlink.releaseProxy"),g=Symbol("Comlink.thrown"),v=t=>typeof t=="object"&&t!==null||typeof t=="function",y=new Map([["proxy",{canHandle:t=>v(t)&&t[j],serialize(t){let{port1:i,port2:E}=new MessageChannel;return $(t,i),[E,[E]]},deserialize:t=>(t.start(),n(t))}],["throw",{canHandle:t=>v(t)&&g in t,serialize({value:t}){let i;return i=t instanceof Error?{isError:!0,value:{message:t.message,name:t.name,stack:t.stack}}:{isError:!1,value:t},[i,[]]},deserialize(t){throw t.isError?Object.assign(new Error(t.value.message),t.value):t.value}}]]);function $(t,i=self){i.addEventListener("message",function E(p){if(!p||!p.data)return;let{id:C,type:P,path:b}=Object.assign({path:[]},p.data),k=(p.data.argumentList||[]).map(N),w;try{let S=b.slice(0,-1).reduce((M,D)=>M[D],t),_=b.reduce((M,D)=>M[D],t);switch(P){case 0:w=_;break;case 1:S[b.slice(-1)[0]]=N(p.data.value),w=!0;break;case 2:w=_.apply(S,k);break;case 3:w=T(new _(...k));break;case 4:{let{port1:M,port2:D}=new MessageChannel;$(t,D),w=O(M,[M])}break;case 5:w=void 0}}catch(S){w={value:S,[g]:0}}Promise.resolve(w).catch(S=>({value:S,[g]:0})).then(S=>{let[_,M]=H(S);i.postMessage(Object.assign(Object.assign({},_),{id:C}),M),P===5&&(i.removeEventListener("message",E),R(i))})}),i.start&&i.start()}function R(t){(function(i){return i.constructor.name==="MessagePort"})(t)&&t.close()}function n(t,i){return f(t,[],i)}function o(t){if(t)throw new Error("Proxy has been released and is not useable")}function f(t,i=[],E=function(){}){let p=!1,C=new Proxy(E,{get(P,b){if(o(p),b===h)return()=>A(t,{type:5,path:i.map(k=>k.toString())}).then(()=>{R(t),p=!0});if(b==="then"){if(i.length===0)return{then:()=>C};let k=A(t,{type:0,path:i.map(w=>w.toString())}).then(N);return k.then.bind(k)}return f(t,[...i,b])},set(P,b,k){o(p);let[w,S]=H(k);return A(t,{type:1,path:[...i,b].map(_=>_.toString()),value:w},S).then(N)},apply(P,b,k){o(p);let w=i[i.length-1];if(w===x)return A(t,{type:4}).then(N);if(w==="bind")return f(t,i.slice(0,-1));let[S,_]=a(k);return A(t,{type:2,path:i.map(M=>M.toString()),argumentList:S},_).then(N)},construct(P,b){o(p);let[k,w]=a(b);return A(t,{type:3,path:i.map(S=>S.toString()),argumentList:k},w).then(N)}});return C}function a(t){let i=t.map(H);return[i.map(p=>p[0]),(E=i.map(p=>p[1]),Array.prototype.concat.apply([],E))];var E}let d=new WeakMap;function O(t,i){return d.set(t,i),t}function T(t){return Object.assign(t,{[j]:!0})}function K(t,i=self,E="*"){return{postMessage:(p,C)=>t.postMessage(p,E,C),addEventListener:i.addEventListener.bind(i),removeEventListener:i.removeEventListener.bind(i)}}function H(t){for(let[i,E]of y)if(E.canHandle(t)){let[p,C]=E.serialize(t);return[{type:3,name:i,value:p},C]}return[{type:0,value:t},d.get(t)||[]]}function N(t){switch(t.type){case 3:return y.get(t.name).deserialize(t.value);case 0:return t.value}}function A(t,i,E){return new Promise(p=>{let C=new Array(4).fill(0).map(()=>Math.floor(Math.random()*Number.MAX_SAFE_INTEGER).toString(16)).join("-");t.addEventListener("message",function P(b){b.data&&b.data.id&&b.data.id===C&&(t.removeEventListener("message",P),p(b.data))}),t.start&&t.start(),t.postMessage(Object.assign({id:C},i),E)})}},162:function(s,c,m){var j=this&&this.__createBinding||(Object.create?function(n,o,f,a){a===void 0&&(a=f),Object.defineProperty(n,a,{enumerable:!0,get:function(){return o[f]}})}:function(n,o,f,a){a===void 0&&(a=f),n[a]=o[f]}),x=this&&this.__setModuleDefault||(Object.create?function(n,o){Object.defineProperty(n,"default",{enumerable:!0,value:o})}:function(n,o){n.default=o}),h=this&&this.__importStar||function(n){if(n&&n.__esModule)return n;var o={};if(n!=null)for(var f in n)f!=="default"&&Object.prototype.hasOwnProperty.call(n,f)&&j(o,n,f);return x(o,n),o};Object.defineProperty(c,"__esModule",{value:!0}),c.createDbWorker=void 0;let g=h(m(870));async function v(n){if(n.data&&n.data.action==="eval"){let o=new Int32Array(n.data.notify,0,2),f=new Uint8Array(n.data.notify,8),a;try{a={ok:await R(n.data.request)}}catch(O){console.error("worker request error",n.data.request,O),a={err:String(O)}}let d=new TextEncoder().encode(JSON.stringify(a));f.set(d,0),o[1]=d.length,Atomics.notify(o,0)}}function y(n){if(n.tagName==="BODY")return"body";let o=[];for(;n.parentElement&&n.tagName!=="BODY";){if(n.id){o.unshift("#"+n.id);break}{let f=1,a=n;for(;a.previousElementSibling;)a=a.previousElementSibling,f++;o.unshift(n.tagName.toLowerCase()+":nth-child("+f+")")}n=n.parentElement}return o.join(" > ")}function $(n){return Object.keys(n)}async function R(n){if(console.log("dom vtable request",n),n.type==="select")return[...document.querySelectorAll(n.selector)].map(o=>{let f={};for(let a of n.columns)a==="selector"?f.selector=y(o):a==="parent"?o.parentElement&&(f.parent=o.parentElement?y(o.parentElement):null):a==="idx"||(f[a]=o[a]);return f});if(n.type==="insert"){if(!n.value.parent)throw Error('"parent" column must be set when inserting');let o=document.querySelectorAll(n.value.parent);if(o.length===0)throw Error(`Parent element ${n.value.parent} could not be found`);if(o.length>1)throw Error(`Parent element ${n.value.parent} ambiguous (${o.length} results)`);let f=o[0];if(!n.value.tagName)throw Error("tagName must be set for inserting");let a=document.createElement(n.value.tagName);for(let d of $(n.value))if(n.value[d]!==null){if(d==="tagName"||d==="parent")continue;if(d==="idx"||d==="selector")throw Error(`${d} can't be set`);a[d]=n.value[d]}return f.appendChild(a),null}if(n.type==="update"){let o=document.querySelector(n.value.selector);if(!o)throw Error(`Element ${n.value.selector} not found!`);let f=[];for(let a of $(n.value)){let d=n.value[a];if(a!=="parent"){if(a!=="idx"&&a!=="selector"&&d!==o[a]){if(console.log("SETTING ",a,o[a],"->",d),a==="tagName")throw Error("can't change tagName");f.push(a)}}else if(d!==y(o.parentElement)){let O=document.querySelectorAll(d);if(O.length!==1)throw Error(`Invalid target parent: found ${O.length} matches`);O[0].appendChild(o)}}for(let a of f)o[a]=n.value[a];return null}throw Error(`unknown request ${n.type}`)}g.transferHandlers.set("WORKERSQLPROXIES",{canHandle:n=>!1,serialize(n){throw Error("no")},deserialize:n=>(n.start(),g.wrap(n))}),c.createDbWorker=async function(n,o,f,a=1/0){let d=new Worker(o),O=g.wrap(d),T=await O.SplitFileHttpDatabase(f,n,void 0,a);return d.addEventListener("message",v),{db:T,worker:O,configs:n}}},432:function(s,c,m){var j=this&&this.__createBinding||(Object.create?function(h,g,v,y){y===void 0&&(y=v),Object.defineProperty(h,y,{enumerable:!0,get:function(){return g[v]}})}:function(h,g,v,y){y===void 0&&(y=v),h[y]=g[v]}),x=this&&this.__exportStar||function(h,g){for(var v in h)v==="default"||Object.prototype.hasOwnProperty.call(g,v)||j(g,h,v)};Object.defineProperty(c,"__esModule",{value:!0}),x(m(162),c)}},r={};function l(s){var c=r[s];if(c!==void 0)return c.exports;var m=r[s]={exports:{}};return e[s].call(m.exports,m,m.exports,l),m.exports}return l.d=(s,c)=>{for(var m in c)l.o(c,m)&&!l.o(s,m)&&Object.defineProperty(s,m,{enumerable:!0,get:c[m]})},l.o=(s,c)=>Object.prototype.hasOwnProperty.call(s,c),l.r=s=>{typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(s,"__esModule",{value:!0})},l(432)})()})});window.createDbWorker=ae(G()).createDbWorker;})();
/* People of the Roman World: search page. Data: db/, data/office_tags.json and sources.json. */
(() => {
  const $ = id => document.getElementById(id);
  const PAGE = 100;
  const FIELDS = ['q', 'place', 'kin', 'office', 'status', 'gender', 'ethnicity', 'source', 'from', 'to', 'period', 'culture', 'auth', 'subtype'];
  const AUTHS = ['Civil', 'Military', 'Priesthood'];
  const CULTURES = ['Roman', 'Greek', 'Egyptian', 'Byzantine', 'Macedonian and Hellenistic', 'Jewish', 'Persian', 'Gallic', 'Italic and Punic', 'Gothic', 'Other peoples'];
  const SUBS = {
    Civil: ['Rulers', 'State magistrates and boards', 'Provincial government', 'Town and city government', 'Court, clerks and messengers', 'Finance and tax', 'Food supply and public works', 'Law and order', 'Rank and honours', 'Games, guilds and trades', 'Learning and the arts', 'Legal status'],
    Military: ['Commanders and officers', 'Centurions and junior officers', 'Soldiers and specialists', 'Cavalry and auxiliaries', 'Guard and city troops', 'Fleet and frontier'],
    Priesthood: ['Priests and colleges', 'Imperial cult', 'Mystery cults', 'Diviners and temple staff', 'Christian, Jewish and other faiths']
  };
  let TAGS = { periods: [], tags: [] }, SOURCES = {}, backend = null, offset = 0, busy = 0;

  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const words = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[a-z0-9]+/g) || [];
  // a reference such as "RIB 421", "HD069703" or "EDCS-07800701" becomes the mark stored in the database (build_site_db.py refkeys)
  const REF = /(edcs|edr|edh|hd|phi|rib|isic|iaph(?:2007)?|iospe|irt|ircyr|dprr)[\s:.-]*(?:hd|edr|isic|irt|c\.)?\s*(\d[\d.]*)/g;
  const refKey = (c, n) => ({ edh: 'hd', iaph: 'iaph2007' }[c] || c) + n.split('.').filter(Boolean).map(d => d.replace(/^0+(?=\d)/, '')).join('x');
  function placeTerms(s) {
    const refs = [], rest = (s || '').toLowerCase().replace(REF, (m, c, n) => { refs.push(refKey(c, n)); return ' '; });
    const w = words(rest), long = w.filter(x => x.length > 1);
    return [...refs, ...(long.length ? long : w).map(x => x + '*')];
  }
  const yearIn = s => { s = (s || '').trim().toUpperCase(); const n = parseInt(s.replace(/[^0-9-]/g, ''), 10); return isNaN(n) ? null : /BC/.test(s) ? -Math.abs(n) : n; };
  const yearOut = n => n < 0 ? -n + ' BC' : 'AD ' + n;
  const list = s => String(s || '').split('; ');

  // main filters, left to right: each one offers only what the choices before it leave. A tag is [name, authority, subtypes, cultures, seniority, people, people in each period, job summary, pay].
  function tagsFor(upTo) {
    const v = k => upTo.includes(k) ? $(k).value : '', p = TAGS.periods.indexOf(v('period'));
    return TAGS.tags.map((t, i) => i).filter(i => {
      const t = TAGS.tags[i];
      return t[5] && (p < 0 || t[6][p]) && (!v('culture') || list(t[3]).includes(v('culture'))) && (!v('auth') || t[1] === v('auth')) && (!v('subtype') || list(t[2]).includes(v('subtype')));
    });
  }
  function fillFilters(want) {
    const val = {}; ['period', 'culture', 'auth', 'subtype'].forEach(k => val[k] = want ? want(k) || '' : $(k).value);
    const put = (k, all) => { $(k).innerHTML = '<option value="">Any</option>' + all.map(v => `<option>${esc(v)}</option>`).join(''); $(k).value = val[k]; if ($(k).selectedIndex < 0) $(k).value = ''; };
    put('period', TAGS.periods);
    let t = tagsFor(['period']).map(i => TAGS.tags[i]);
    put('culture', CULTURES.filter(c => t.some(x => list(x[3]).includes(c))));
    t = tagsFor(['period', 'culture']).map(i => TAGS.tags[i]);
    put('auth', AUTHS.filter(a => t.some(x => x[1] === a)));
    t = tagsFor(['period', 'culture', 'auth']).map(i => TAGS.tags[i]);
    put('subtype', ($('auth').value ? SUBS[$('auth').value] : Object.values(SUBS).flat()).filter(s => t.some(x => list(x[2]).includes(s))));
  }

  // the stamp in config.json changes with every new database: a page left open since before an upload must start afresh, or it mixes old and new pieces and people go missing
  let stamp = null;
  const dbConfig = () => fetch(new URL('db/config.json?t=' + Date.now(), location.href), { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('db/config.json not found'); return r.json(); });
  async function outOfDate() {
    if (!stamp || performance.now() < 10000) return false;   // just loaded
    try { return (await dbConfig()).cacheBust !== stamp; } catch (e) { return false; }
  }
  // the database is read in small pieces over the web (sql.js-httpvfs)
  async function sqlBackend() {
    const base = new URL('.', location.href).toString();
    const cfg = await dbConfig(); stamp = cfg.cacheBust;
    const w = await createDbWorker([{ from: 'inline', config: { ...cfg, urlPrefix: base + 'db/' + cfg.urlPrefix } }], base + 'sqlite.worker.js', base + 'sql-wasm.wasm');
    return {
      search(q, from, limit) {
        const m = [], add = (col, s) => words(s).forEach(x => m.push(`${col}:${x}*`)), tag = a => m.push(a.length > 1 ? 'tags:(' + a.join(' OR ') + ')' : 'tags:' + a[0]);
        add('names', q.q); add('kin', q.kin); add('office', q.office); add('source', q.source); add('ethnicity', q.ethnicity);
        placeTerms(q.place).forEach(x => m.push('place:' + x));
        if (q.status) m.push(`status:"${q.status.toLowerCase()}"`);
        if (q.gender) tag(['g' + q.gender[0].toLowerCase()]);
        if (q.period >= 0) tag(['p' + q.period]);
        if (q.tags) tag(q.tags.map(i => 't' + i));
        const par = [], where = [];
        if (q.from !== null || q.to !== null) {          // each person carries a mark for every century he touches
          const c = y => Math.max(0, Math.min(30, Math.floor(y / 100) + 15)), a = [];
          for (let i = q.from === null ? 0 : c(q.from); i <= (q.to === null ? 30 : c(q.to)); i++) a.push('c' + i);
          tag(a.length ? a : ['none']);
          if (q.from !== null) { where.push('p.ey>=?'); par.push(q.from); }
          if (q.to !== null) { where.push('p.sy<=?'); par.push(q.to); }
        }
        const sql = m.length
          ? `SELECT p.* FROM f JOIN p ON p.id=f.rowid WHERE f MATCH ?${where.map(x => ' AND ' + x).join('')} ORDER BY f.rowid`
          : 'SELECT p.* FROM p ORDER BY p.id';
        return w.db.query(`${sql} LIMIT ${limit} OFFSET ${from}`, m.length ? [m.join(' AND '), ...par] : []);
      }
    };
  }

  async function init() {
    $('state').textContent = 'Loading...';
    [TAGS, SOURCES] = await Promise.all(['data/office_tags.json', 'sources.json'].map(f => fetch(new URL(f, location.href), { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(f + ' not found'); return r.json(); })));
    backend = window.NAMES_BACKEND ? await window.NAMES_BACKEND(TAGS) : await sqlBackend();
    const p = new URLSearchParams(location.search);
    FIELDS.forEach(f => { if (p.get(f) && $(f).tagName === 'INPUT' || ['status', 'gender'].includes(f)) $(f).value = p.get(f) || ''; });
    fillFilters(k => p.get(k));
    $('go').disabled = false;
    $('state').textContent = 'Ready. Type a name or choose a filter, then press Search.';
    if (FIELDS.some(f => p.get(f))) search(false);
  }

  async function search(more) {
    const me = ++busy, v = id => $(id).value.trim();
    if (!more) { offset = 0; $('rows').innerHTML = ''; }
    const chosen = ['culture', 'auth', 'subtype'].some(v);
    const q = { q: v('q'), place: v('place'), kin: v('kin'), office: v('office'), source: v('source'), ethnicity: v('ethnicity'), status: v('status'), gender: v('gender'), from: yearIn(v('from')), to: yearIn(v('to')), period: TAGS.periods.indexOf(v('period')), tags: chosen ? tagsFor(['period', 'culture', 'auth', 'subtype']) : null };
    $('state').textContent = 'Searching...'; $('more').hidden = true;
    if (await outOfDate()) {                             // the search is in the address, so it runs again on the new version
      const p = new URLSearchParams(); FIELDS.forEach(f => { if (v(f)) p.set(f, v(f)); });
      try { history.replaceState(null, '', p.toString() ? '?' + p : location.pathname); } catch (e) {}
      location.reload(); return;
    }
    if (me !== busy) return;
    let rows;
    try { rows = await backend.search(q, offset, PAGE + 1); }
    catch (e) { if (me === busy) $('state').textContent = 'Search error: ' + e.message; return; }
    if (me !== busy) return;                             // a newer search has started
    const next = rows.length > PAGE; rows = rows.slice(0, PAGE);
    $('rows').insertAdjacentHTML('beforeend', rows.map(rowHtml).join('')); offset += rows.length;
    $('state').textContent = offset ? `Showing ${offset} ${offset === 1 ? 'person' : 'people'}${next ? ', most senior first (more available)' : ''}` : 'No matches. Try fewer letters or remove a filter.';
    $('more').hidden = !next;
    const p = new URLSearchParams(); FIELDS.forEach(f => { if (v(f)) p.set(f, v(f)); });
    try { history.replaceState(null, '', p.toString() ? '?' + p : location.pathname); } catch (e) {}
  }

  function links(r) {
    const a = [], refs = (r.notes || '').split('Refs: ')[1] || '';
    for (const m of refs.matchAll(/EDH (HD\d+)/g)) a.push([m[1], 'https://edh.ub.uni-heidelberg.de/edh/inschrift/' + m[1]]);
    for (const m of refs.matchAll(/EDCS (\d+)/g)) a.push(['EDCS-' + m[1], 'https://db.edcs.eu/epigr/epi_url.php?s_sprache=en&p_edcs_id=EDCS-' + m[1]]);
    list(r.source).forEach(s => { const u = SOURCES[s] || SOURCES[s.replace(/( \d{4}-\d{4})?, (no\. |IC |SEG ).*$/, '')]; if (u) a.push([s, u]); });
    return a.slice(0, 30).map(([s, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(s)}</a>`).join(' &middot; ');
  }
  // the most senior job: titles and family ties count only when there is nothing else
  const isTitle = t => /Rank and honours|Legal status/.test(t[2]) || t[0] === 'Member of the Imperial House';
  // seniority is counted within civil, military and priestly posts: the first two commands stood below the dictator and the consul, and a general word gives way to an exact office
  const level = t => ({ 'Magister Equitum': 5.5, 'Legatus Legionis': 7, Prefect: 12, General: 40, Commander: 41, Officer: 42 })[t[0]] || t[4];
  function topJob(tags) {
    const job = tags.filter(t => !isTitle(t)), work = job.filter(t => t[1] !== 'Priesthood'); // a priesthood was held beside a career: it counts only when there is no other job
    const a = work.length ? work : job.length ? job : tags;
    return a.slice().sort((x, y) => level(x) - level(y) || AUTHS.indexOf(x[1]) - AUTHS.indexOf(y[1]))[0];
  }
  // pay for the years the person lived: the figure of that time, several if the dates are broad, or the nearest one known
  function payFor(pay, sy, ey) {
    if (!pay) return 'not known';
    if (typeof pay === 'string') return pay;
    const a = sy == null ? ey : sy, b = ey == null ? sy : ey, show = p => `${p[3]} (${p[2]}; ${p[4]})`;
    if (a == null) return pay.length === 1 ? show(pay[0]) : 'depends on the date: ' + pay.map(show).join('; ');
    const over = pay.map(p => [Math.min(b, p[1]) - Math.max(a, p[0]) + 1, p]).filter(x => x[0] > 0);
    if (!over.length) {
      const gap = p => p[0] > b ? p[0] - b : a - p[1], near = pay.slice().sort((x, y) => gap(x) - gap(y))[0];
      return 'not recorded for this period' + (gap(near) <= 100 || /^unpaid/.test(near[3]) ? '. Nearest known: ' + show(near) : ''); // a figure from over a century away says nothing about this person
    }
    const sum = over.reduce((n, x) => n + x[0], 0), best = over.slice().sort((x, y) => y[0] - x[0])[0];
    return best[0] >= sum * 0.6 ? show(best[1]) : 'depends on the date: ' + over.map(x => show(x[1])).join('; ');
  }
  function jobHtml(tags, r) {
    const t = topJob(tags); if (!t) return '';
    return `<div class="job"><p><b>${tags.length > 1 ? 'Most senior job' : 'Job'}: ${esc(t[0])}.</b> ${esc(t[7])}</p><p><b>Likely pay:</b> ${esc(payFor(t[8], r.sy, r.ey))}</p></div>`;
  }
  // family: parents from their own fields, the rest from phrases such as "brother of X; father of Y"
  const KIN = [['Brothers and sisters', /^(half-|foster-)?(brother|sister) of /], ['Husband or wife', /^(husband|wife|widow|spouse) of /], ['Children', /^(adoptive )?(father|mother) of /]];
  const firstOnly = s => String(s || '').replace(/ \(praenomen only\)/g, ' (first name only)');
  function familyHtml(r) {
    const rest = [], got = KIN.map(() => []);
    String(r.other || '').split(/;\s*/).filter(Boolean).forEach(x => {
      const i = KIN.findIndex(k => k[1].test(x)); if (i < 0) { rest.push(x); return; }
      const m = x.match(KIN[i][1]), note = /^adoptive/.test(x) ? ' (adopted)' : /^half-/.test(x) ? ' (half)' : /^foster-/.test(x) ? ' (foster)' : '';
      got[i].push(x.slice(m[0].length) + note);
    });
    const rows = [['Father', firstOnly(r.father)], ['Mother', firstOnly(r.mother)], ...KIN.map((k, i) => [k[0], got[i].join('; ')]), ['Other ties', rest.join('; ')]].filter(x => x[1]);
    return rows.length ? `<div class="fam"><b>Family</b><dl>${rows.map(x => `<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl></div>` : '';
  }
  function rowHtml(r) {
    const name = [r.praenomen, r.nomen, r.cognomen].filter(Boolean).join(' '), [note, refs] = String(r.notes || '').split('. Refs: ');
    const join = o => Object.entries(o).filter(x => x[1]).map(([k, x]) => k + x).join('; ');
    const family = join({ 'From: ': r.frm });
    const life = join({ 'Born: ': r.birth, 'Died: ': r.death, 'Reign: ': r.reign, 'Consul: ': r.consulships, 'Dictator: ': r.dictatorships, 'Occupation: ': r.occupation });
    const off = String(r.off || '').split(' ').filter(Boolean).map(i => TAGS.tags[+i]).sort((a, b) => a[4] - b[4]);
    const dates = r.sy == null && r.ey == null ? 'no dates' : r.sy == null ? 'to ' + yearOut(r.ey) : r.ey == null ? 'from ' + yearOut(r.sy) : r.sy === r.ey ? yearOut(r.sy) : yearOut(r.sy) + ' &ndash; ' + yearOut(r.ey);
    return `<tr class="hit" tabindex="0"><td><b>${esc(name)}</b><div class="sub">${[r.ethnicity, r.gender].filter(Boolean).map(esc).join(' &middot; ')}</div>${r.place ? `<div class="sub">${esc(r.place)}</div>` : ''}</td>
<td class="cls">${esc(r.status)}</td><td>${esc(r.rank)}</td><td class="sen">${r.sen == null ? '' : r.sen}</td><td class="yr">${dates}<div class="sub">${esc(r.basis)}</div></td><td class="src">${esc(r.source)}</td></tr>
<tr class="det" hidden><td colspan="6">${jobHtml(off, r)}${familyHtml(r)}${r.status ? `<p class="only-phone"><b>Class:</b> ${esc(r.status)}</p>` : ''}${note ? `<p>${esc(note)}</p>` : ''}${family ? `<p>${esc(family)}</p>` : ''}${life ? `<p>${esc(life)}</p>` : ''}${off.length ? `<p><b>${off.length > 1 ? 'Offices' : 'Office'}:</b></p><ul>${off.map(t => `<li>${esc(t[0])}: <span class="sub">${esc([t[1], t[2], t[3]].filter(Boolean).join(', '))}, seniority ${t[4]}</span></li>`).join('')}</ul>` : ''}${refs ? `<p class="sub">References: ${esc(refs)}</p>` : ''}<p class="lnk">${links(r)}</p>${r.last_updated ? `<p class="sub">Last updated: ${esc(r.last_updated)}</p>` : ''}</td></tr>`;
  }

  const toggle = tr => { const d = tr.nextElementSibling; d.hidden = !d.hidden; tr.classList.toggle('open', !d.hidden); };
  document.addEventListener('click', e => { const tr = e.target.closest('tr.hit'); if (tr && !e.target.closest('a')) toggle(tr); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('tr.hit')) toggle(e.target); });
  ['period', 'culture', 'auth', 'subtype'].forEach(k => $(k).addEventListener('change', () => fillFilters()));
  $('form').addEventListener('submit', e => { e.preventDefault(); search(false); });
  $('more').addEventListener('click', () => search(true));
  $('clear').addEventListener('click', () => { busy++; $('form').reset(); fillFilters(() => ''); $('rows').innerHTML = ''; $('more').hidden = true; try { history.replaceState(null, '', location.pathname); } catch (e) {} $('state').textContent = 'Ready.'; });
  init().catch(e => { $('state').textContent = 'Could not load the data: ' + e.message; });
})();
