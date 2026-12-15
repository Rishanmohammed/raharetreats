/* Small vanilla JavaScript renderer for the original interactive page data. */
class DCLogic {
    setState(patch) {
        Object.assign(this.state, patch);
        this.refresh();
    }
}
function mountRaha(page) {
    const root = document.getElementById('page-content');
    const source = root.cloneNode(true);
    const expression = /\{\{\s*([^}]+?)\s*\}\}/g;
    function get(scope, key) {
        return key.trim().split('.').reduce((value, part) => value?.[part], scope);
    }
    function resolve(text, scope) {
        return text.replace(expression, (_, key) => String(get(scope, key) ?? ''));
    }
    function render(node, scope) {
        if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(resolve(node.textContent, scope));
        if (node.nodeType !== Node.ELEMENT_NODE) return node.cloneNode(true);
        if (node.tagName === 'TEMPLATE') {
            const fragment = document.createDocumentFragment();
            const key = (node.dataset.each || node.dataset.if).replace(/[{}]/g, '').trim();
            const value = get(scope, key);
            const append = context => Array.from(node.content.childNodes).forEach(child => fragment.append(render(child, context)));
            if (node.dataset.each) (value || []).forEach(item => append({...scope, [node.getAttribute('as')]: item}));
            else if (value) append(scope);
            return fragment;
        }
        const element = node.cloneNode(false);
        for (const attr of Array.from(node.attributes)) {
            if (attr.name.startsWith('data-event-')) {
                const handler = get(scope, attr.value.replace(/[{}]/g, ''));
                if (typeof handler === 'function') element.addEventListener(attr.name.slice(11), handler);
                element.removeAttribute(attr.name);
            } else if (attr.name === 'data-style') {
                const styles = resolve(attr.value, scope);
                element.style.cssText = styles;
                element.removeAttribute(attr.name);
            } else if (attr.value.includes('{{')) {
                element.setAttribute(attr.name, resolve(attr.value, scope));
            }
        }
        Array.from(node.childNodes).forEach(child => element.append(render(child, scope)));
        return element;
    }
    page.refresh = () => {
        const active = document.activeElement;
        const inputs = Array.from(root.querySelectorAll('input'));
        const index = inputs.indexOf(active);
        let selection;
        if (index >= 0) selection = [active.selectionStart, active.selectionEnd];
        const next = render(source, page.renderVals());
        root.replaceChildren(...next.childNodes);
        if (index >= 0) {
            const input = root.querySelectorAll('input')[index];
            if (input) {
                input.focus({preventScroll:true});
                if (selection[0] !== null) input.setSelectionRange(...selection);
            }
        }
    };
    page.refresh();
}

if(document.body.classList.contains("page-index")){
(() => {

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { open: 0, where: '', nights: '', who: '', pname: '', pphone: '', perr: '', sent: false };
  }
  opts(key, list) {
    return list.map(([label, sub]) => {
      const on = this.state[key] === label;
      return { label, sub, on: on ? 'true' : 'false', bg: on ? '#1E3B2C' : '#FFFFFF', fg: on ? '#F8F0E3' : '#1E3B2C',
        border: on ? '2px solid #1E3B2C' : '1px solid #DCCBAE', pick: () => this.setState({ [key]: label, perr: '' }) };
    });
  }
  renderVals() {
    const s = this.state;
    const v = {};
    for (let i = 0; i < 6; i++) {
      v['open' + i] = s.open === i;
      v['sign' + i] = s.open === i ? '−' : '+';
      v['toggle' + i] = () => this.setState({ open: s.open === i ? -1 : i });
    }
    v.whereOpts = this.opts('where', [['In the forest', 'Palakkad'], ['By the sea', 'Kovalam coast'], ['On the backwaters', 'Joining soon'], ['Not sure', 'Suggest one']]);
    v.nightOpts = this.opts('nights', [['3–4', 'Long weekend'], ['5–7', 'A week'], ['10–14', 'A deeper reset'], ['Not sure', 'Suggest one']]);
    v.whoOpts = this.opts('who', [['Just me', ''], ['Two', ''], ['3 or more', 'Family or friends']]);
    v.pname = s.pname; v.pphone = s.pphone;
    v.setPName = (e) => this.setState({ pname: e.target.value, perr: '' });
    v.setPPhone = (e) => this.setState({ pphone: e.target.value, perr: '' });
    v.pHasErr = !!s.perr; v.pErr = s.perr;
    v.pOpen = !s.sent; v.pDone = s.sent;
    v.pSend = () => {
      if (!s.where || !s.nights || !s.who) { this.setState({ perr: 'Choose where, how many nights and how many of you.' }); return; }
      if (!s.pname.trim() || s.pphone.replace(/[^0-9]/g, '').length < 8) { this.setState({ perr: 'Add your name and a WhatsApp number so we can reach you.' }); return; }
      const message = `Hello Raha Retreats, I would like retreat options.\nName: ${s.pname}\nWhatsApp: ${s.pphone}\nSetting: ${s.where}\nNights: ${s.nights}\nGuests: ${s.who}`;
      window.location.href = 'https://wa.me/971557396766?text=' + encodeURIComponent(message);
    };
    v.pFirst = s.pname.trim().split(' ')[0] || 'you';
    v.pSummary = [s.where, s.nights === 'Not sure' ? 'nights to suggest' : s.nights + ' nights', s.who].filter(Boolean).join(' · ');
    v.pRestart = () => this.setState({ where: '', nights: '', who: '', pname: '', pphone: '', perr: '', sent: false });
    return v;
  }
}

const page = new Component();
mountRaha(page);
})();



}
if(document.body.classList.contains("page-how-it-works")){
(() => {

const IC = {
  chat: 'M4 20l1.3-3.8A8 8 0 1 1 8 19z', plane: 'M3 13l18-7-5 14-4-6-9-1zM12 14l4-4',
  doc: 'M7 3h7l4 4v14H7zM14 3v4h4M9.5 12h6M9.5 16h6', shield: 'M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6zM9 12l2 2 4-4',
  car: 'M4 16v-4l2-5h12l2 5v4zM4 16v2M20 16v2M4 12h16', bed: 'M3 18V8M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6',
  leaf: 'M5 19c0-8 6-14 15-14 0 9-6 15-14 15M5 19l7-7', person: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z', plus: 'M12 5v14M5 12h14',
  bag: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5', case: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', moon: 'M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z'
};
const STEPS = [
  { title: 'Tell us what you need', time: 'About two minutes',
    you: 'Tell us where you’d like to go, how long you have and who’s coming. Use our planner or send a WhatsApp.',
    we: 'Note what matters to you: your dates, the setting you like and anything the resort’s doctor should know.',
    chat: [['me', 'Hi! I’d love 7 nights by the sea in March. Just me 🙂'], ['raha', 'Lovely. Any therapies you have in mind, or shall we suggest some?']] },
  { title: 'Choose from 2–3 options', time: 'Within [24 hours]',
    you: 'Look through your short list and ask us anything. There’s no obligation.',
    we: 'Pick the retreats and resorts that suit you, and send them to you on WhatsApp.',
    chat: [['raha', 'Here are 3 options for you: two by the sea and one in the forest, all 7 nights.'], ['me', 'The forest one looks beautiful. Is yoga included?']] },
  { title: 'Confirm, and we handle the rest', time: 'One message',
    you: 'Choose your retreat, pay in full or in two parts, and send us a copy of your passport.',
    we: 'Book your flights, visa, travel insurance, transfers, resort and therapies, and send you everything in one place.',
    chat: [['me', 'Let’s go with the forest one!'], ['raha', 'All booked ✈️ Your flights, visa, insurance and resort details are in your travel pack.']] },
  { title: 'Rest. We’ll stay close.', time: '3 to 14 nights',
    you: 'Rest. The resort’s doctor plans your therapies, food and routine from the day you arrive.',
    we: 'Stay a message away, in Kerala, in Dubai or both, and welcome you home.',
    chat: [['raha', 'Landed safely? Your driver is waiting at Arrivals.'], ['me', 'Yes! On my way. Thank you 🌿']] }
];
const INC = [
  ['chat', 'A consultation with our Dubai team', 'Before you travel, in person or on a call'], ['plane', 'Return flights from Dubai', 'Booked for your dates'],
  ['doc', 'Your visa', 'We arrange it; you send a passport copy'], ['shield', 'Travel insurance', 'Policy details sent with your booking'],
  ['car', 'Private airport transfers', 'Both ways, in Kerala'], ['bed', 'Your room or villa', 'With three meals a day'],
  ['leaf', 'Doctor consultation and daily therapies', 'Planned around you by the resort’s Ayurveda doctor'], ['chat', 'An Arabic-speaking assistant', 'If required'],
  ['person', 'Female assistant and therapists', 'On request']
];
const EXC = [['plus', 'Extra therapies or upgrades', 'Anything you add during your stay'], ['bag', 'Shopping and personal spending', 'Souvenirs, the resort shop and so on'], ['map', 'Optional trips', 'Unless they’re part of your package']];
const GOOD = {
  before: [['doc', 'Your visa', 'We arrange the right Indian visa for your passport. You just send us a copy.'],
    ['cal', 'When to go', 'Any time of year. Many guests choose July and August, the monsoon months traditionally seen in Kerala as the best season for Ayurveda.'],
    ['case', 'What to pack', 'Light, loose clothes, comfortable sandals and something good to read. We’ll send you a list for your resort.'],
    ['heart', 'Your health', 'Tell us about any health conditions or medicines before you travel, so the resort’s doctor can plan around you.']],
  during: [['chat', 'Someone to call', 'Your Raha contact is on WhatsApp throughout your stay: in Kerala, in Dubai, or both, whichever you prefer.'],
    ['leaf', 'Your doctor', 'You meet the resort’s Ayurveda doctor when you arrive. Your therapies, food and routine are planned from there.'],
    ['person', 'In your language', 'An Arabic-speaking assistant, if required, and female therapists on request.'],
    ['moon', 'Staying longer', 'Want extra nights or a few days on the backwaters? Tell us and we’ll arrange it.']]
};
const FAQ = [
  ['Why book through Raha instead of the resort directly?', 'Because we take care of everything a resort can’t: your flights, visa, travel insurance, transfers and someone to call in your language. You get one booking and one team looking after you, from Dubai to Kerala and back.'],
  ['How quickly will I hear back?', 'Within [24 hours], on WhatsApp.'],
  ['Can I travel with my partner or a friend?', 'Yes. Every retreat can be booked for one guest or two sharing.'],
  ['Is a Raha retreat a medical treatment?', 'No. Raha retreats are wellness stays. If you have a health condition, tell us before you travel and the resort’s doctor will take it into account.'],
  ['What if I need help during my stay?', 'Message your Raha contact on WhatsApp at any time. We can have someone in Kerala, in Dubai, or both.'],
  ['What happens if I need to cancel?', 'You can cancel up to one month before you travel. See our full cancellation policy for the details.']
];
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { step: 0, inc: 'in', tab: 'before', open: 0 }; }
  renderVals() {
    const { step, inc, tab, open } = this.state;
    const cur = STEPS[step];
    const set = (k, v) => () => this.setState({ [k]: v });
    const tile = ([ic, title, note], out) => ({ icon: IC[ic], title, note, iconBg: out ? 'rgba(201,130,111,0.18)' : 'rgba(231,207,154,0.16)', iconFg: out ? '#E3A893' : '#E7CF9A' });
    return {
      steps: STEPS.map((s, i) => ({ num: String(i + 1), title: s.title, time: s.time, on: i === step ? 'true' : 'false', pick: set('step', i),
        bg: i === step ? '#1E3B2C' : '#FFFDF8', fg: i === step ? '#F8F0E3' : '#1E3B2C', border: i === step ? '#1E3B2C' : '#E8DCC6',
        numBg: i === step ? '#E7CF9A' : '#F2E8D8', numFg: i === step ? '#1E3B2C' : '#8E3B2E' })),
      curNum: String(step + 1), curTitle: cur.title, curYou: cur.you, curWe: cur.we, progress: ((step + 1) * 25) + '%',
      chat: cur.chat.map(([who, text]) => ({ text, side: who === 'me' ? 'flex-end' : 'flex-start', bg: who === 'me' ? '#D9F2C9' : '#FFFFFF' })),
      back: () => this.setState({ step: Math.max(0, step - 1) }), backOp: step === 0 ? '0.4' : '1',
      next: () => this.setState({ step: step === 3 ? 0 : step + 1 }), nextLabel: step === 3 ? 'Start again ↺' : 'Next step →',
      incTabs: [['in', 'Included (' + INC.length + ')'], ['out', 'Not included (' + EXC.length + ')']].map(([id, label]) => ({ label, on: inc === id ? 'true' : 'false', pick: set('inc', id), bg: inc === id ? '#F8F0E3' : 'transparent', fg: inc === id ? '#1E3B2C' : '#F8F0E3' })),
      incTiles: inc === 'in' ? INC.map(t => tile(t, false)) : EXC.map(t => tile(t, true)),
      goodTabs: [['before', 'Before you fly'], ['during', 'While you’re there']].map(([id, label]) => ({ label, on: tab === id ? 'true' : 'false', pick: set('tab', id), bg: tab === id ? '#1E3B2C' : 'transparent', fg: tab === id ? '#F8F0E3' : '#1E3B2C', arrow: tab === id ? '→' : '' })),
      goodTiles: GOOD[tab].map(([ic, title, text]) => ({ icon: IC[ic], title, text })),
      faqs: FAQ.map(([q, a], i) => ({ q, a, open: open === i, on: open === i ? 'true' : 'false', sign: open === i ? '−' : '+', signBg: open === i ? '#1E3B2C' : '#F2E8D8', signFg: open === i ? '#F8F0E3' : '#8E3B2E', toggle: () => this.setState({ open: open === i ? -1 : i }) }))
    };
  }
}

mountRaha(new Component());
})();

}

(() => {
    const init = () => {
        const top = document.createElement('button');
        top.id='raha-top'; top.type='button'; top.setAttribute('aria-label','Back to top'); top.title='Back to top';
        top.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
        document.body.append(top);
        const update=()=>{const show=window.scrollY>300;top.classList.toggle('visible',show);top.tabIndex=show?0:-1;};
        window.addEventListener('scroll',update,{passive:true});update();
        top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
        if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
        const ring=document.createElement('div');ring.id='raha-cursor';ring.setAttribute('aria-hidden','true');document.body.append(ring);
        let x=0,y=0,tx=0,ty=0,frame=0,visible=false;
        function animate(){x+=(tx-x)*.22;y+=(ty-y)*.22;ring.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;if(Math.abs(tx-x)+Math.abs(ty-y)>.1)frame=requestAnimationFrame(animate);else frame=0;}
        document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;if(!visible){x=tx;y=ty;visible=true;}ring.classList.add('active');ring.classList.toggle('hover',!!e.target.closest('a,button,input,select,textarea,[role="button"]'));if(!frame)frame=requestAnimationFrame(animate);},{passive:true});
        const hide=()=>{visible=false;ring.classList.remove('active');};document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* Shared navigation, filters and enquiry */
(() => {
 const nav=document.querySelector('#site-nav'), toggle=document.querySelector('.menu-toggle');
 const setMenu=open=>{nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close ✕':'Menu ☰';};
 toggle.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
 nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
 window.addEventListener('resize',()=>{if(innerWidth>860)setMenu(false)});
 const filters=[...document.querySelectorAll('[data-filter]')];
 filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));document.querySelectorAll('[data-setting]').forEach(card=>card.hidden=btn.dataset.filter!=='all'&&card.dataset.setting!==btn.dataset.filter)}));
 const goals=[...document.querySelectorAll('[data-action="f.pick"]')];
 goals.forEach((btn,i)=>{btn.setAttribute('aria-pressed',String(i===0));btn.addEventListener('click',()=>{goals.forEach(b=>{b.setAttribute('aria-pressed',String(b===btn));b.classList.toggle('inactive-filter',b!==btn)});const goal=btn.textContent.trim().toLowerCase();document.querySelectorAll('[data-goals]').forEach(card=>card.hidden=goal!=='all'&&!card.dataset.goals.toLowerCase().split('|').includes(goal));})});
 const wa=document.createElement('a');wa.className='floating-whatsapp';wa.href='https://wa.me/971557396766';wa.target='_blank';wa.rel='noopener noreferrer';wa.setAttribute('aria-label','Chat on WhatsApp');wa.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i>';'<svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 21l1.5-5A9 9 0 1 1 8 20z"/><path d="M8 7c-2 2 3 8 6 8l2-2-3-2-1 1-2-2 1-1-2-3z"/></svg>';document.body.append(wa);
 const hero = document.querySelector('.page-index .div-style-2');
 if (hero) {
   const header = document.querySelector('.site-header');
   const updateHeader = () => document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
   const updateWhatsApp = () => wa.classList.toggle('is-visible', hero.getBoundingClientRect().bottom <= (header ? header.getBoundingClientRect().bottom : 0) + 1);
   if (header) { updateHeader(); if ('ResizeObserver' in window) new ResizeObserver(() => { updateHeader(); updateWhatsApp(); }).observe(header); }
   window.addEventListener('scroll', updateWhatsApp, { passive: true });
   window.addEventListener('resize', () => { if (header) updateHeader(); updateWhatsApp(); });
   updateWhatsApp();
 }else {
  const updateWhatsApp = () => {
    wa.classList.toggle('is-visible', window.scrollY > 300);
  };

  window.addEventListener('scroll', updateWhatsApp, { passive: true });

  updateWhatsApp();
}


 const form=document.querySelector('form[data-action="enquiry"]');if(form){const selected=new URLSearchParams(location.search).get('retreat');if(selected&&[...form.elements.retreat.options].some(o=>o.value===selected))form.elements.retreat.value=selected;form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const text=['Hello Raha Retreats, I would like to enquire about a retreat.',...Array.from(data).filter(([k,v])=>k!=='consent'&&v).map(([k,v])=>`${k}: ${v}`)].join('\n');location.href='https://wa.me/971557396766?text='+encodeURIComponent(text);});}
})();
