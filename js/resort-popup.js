/* Raha Retreats — compact shared resort dialog */
(() => {
    if (document.getElementById('raha-resort-popup')) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'raha-resort-popup';
    dialog.className = 'raha-resort-popup';
    dialog.setAttribute('aria-labelledby', 'resort-popup-title');
    dialog.innerHTML = `
        <div class="rp-header">
            <button type="button" class="rp-close" aria-label="Close resort details">×</button>
            <h2 id="resort-popup-title"></h2>
            <p class="rp-location"></p><p class="rp-airport"></p>
            <nav class="rp-tabs" aria-label="Resort sections"></nav>
        </div>
        <div class="rp-content"></div>
        <footer class="rp-footer">
            <a class="rp-whatsapp" target="_blank" rel="noopener noreferrer">Ask about this stay</a>
            <button type="button" class="rp-enquire">Add this stay to my enquiry</button>
        </footer>`;
    document.body.append(dialog);
    const q = selector => dialog.querySelector(selector);
    const content = q('.rp-content');
    let resort, tabs = [], active = '', roomIndex = 0, changeSlide = null, request = 0;
    const array = value => Array.isArray(value) ? value : [];
    const name = () => resort.displayName || resort.name || 'Resort';
    function el(tag, text, cls) {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (cls) node.className = cls;
        return node;
    }
    function photos(items) {
        return array(items).map(item => typeof item === 'string' ? {src:item} : item)
            .filter(item => item && typeof item.src === 'string' && item.src.trim())
            .map(item => ({type:'image', src:RahaResorts.asset(item.src), caption:item.caption || 'Resort photograph'}));
    }
    function youtubeId(value) {
        try {
            const u = new URL(value);
            if (!['https:', 'http:'].includes(u.protocol)) return null;
            let id;
            if (u.hostname === 'youtu.be') id = u.pathname.split('/')[1];
            else if (['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(u.hostname)) {
                id = u.searchParams.get('v') || (/^\/(embed|shorts)\//.test(u.pathname) ? u.pathname.split('/')[2] : '');
            }
            return /^[\w-]{11}$/.test(id || '') ? id : null;
        } catch { return null; }
    }
    function videos() {
        return array(resort.videos).filter(v => v?.type === 'youtube').map(v => ({type:'video', id:youtubeId(v.url), caption:v.caption || 'Explore the resort'})).filter(v => v.id);
    }
    function gallery(parent, slides) {
        changeSlide = null;
        if (!slides.length) return;
        let index = 0, touch = null;
        const frame = el('div', '', 'rp-frame');
        const stage = el('div', '', 'rp-stage');
        const prev = el('button','‹','rp-arrow rp-prev');
        const next = el('button','›','rp-arrow rp-next');
        const counter = el('span','','rp-counter');
        counter.setAttribute('aria-live','polite');
        prev.type = next.type = 'button';
        prev.setAttribute('aria-label','Previous slide'); next.setAttribute('aria-label','Next slide');
        const caption = el('p','','rp-caption');
        const thumbs = el('div','','rp-thumbs');
        frame.append(stage,prev,next,counter); parent.append(frame,caption,thumbs);
        slides.forEach((slide,i) => {
            const b = el('button','','rp-thumb'); b.type='button'; b.setAttribute('aria-label',`${i+1}: ${slide.caption}`);
            if (slide.type === 'image') { const img = el('img'); img.src=slide.src; img.alt=''; img.loading='lazy'; b.append(img); }
            else b.textContent='▶ Video';
            b.addEventListener('click',()=>{index=i; render();}); thumbs.append(b);
        });
        function render() {
            const slide=slides[index]; stage.replaceChildren();
            if (slide.type==='video') {
                const iframe=el('iframe'); iframe.src=`https://www.youtube-nocookie.com/embed/${slide.id}`;
                iframe.title=slide.caption; iframe.allowFullscreen=true; iframe.allow='encrypted-media; picture-in-picture; fullscreen'; iframe.referrerPolicy='strict-origin-when-cross-origin'; stage.append(iframe);
            } else { const img=el('img'); img.src=slide.src; img.alt=slide.caption; img.draggable=false; stage.append(img); }
            caption.textContent=slide.caption; counter.textContent=`${index+1} / ${slides.length}`;
            [...thumbs.children].forEach((b,i)=>{b.classList.toggle('active',i===index); b.setAttribute('aria-current',String(i===index));});
            const selected=thumbs.children[index]; if(selected) thumbs.scrollLeft=selected.offsetLeft-thumbs.offsetLeft-(thumbs.clientWidth-selected.clientWidth)/2;
        }
        changeSlide=direction=>{index=(index+direction+slides.length)%slides.length;render();};
        prev.onclick=()=>changeSlide(-1); next.onclick=()=>changeSlide(1);
        prev.hidden=next.hidden=thumbs.hidden=slides.length<2;
        stage.addEventListener('touchstart',e=>{touch=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;},{passive:true});
        stage.addEventListener('touchcancel',()=>{touch=null;});
        stage.addEventListener('touchend',e=>{if(!touch)return; const dx=e.changedTouches[0].clientX-touch[0],dy=e.changedTouches[0].clientY-touch[1];touch=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))changeSlide(dx<0?1:-1);},{passive:true});
        render();
    }
    function infoRow(title, value) {
        if (!value) return;
        const row=el('div','','rp-info-row'); row.append(el('h4',title),el('p',value)); content.append(row);
    }
    function airportText() {
        const a=resort.airport; if(!a)return '';
        return [a.name, a.code ? `(${a.code})` : '', a.transferTime ? `· ${a.transferTime}${a.transferTime==='Time on request'?'':' by car'}` : ''].filter(Boolean).join(' ');
    }
    const textValue = value => typeof value==='string'?value.trim():array(value).filter(v=>typeof v==='string').join(' · ');
    function showTab(key) {
        active=key; changeSlide=null; content.replaceChildren(); content.scrollTop=0;
        q('.rp-tabs').querySelectorAll('button').forEach(b=>{const selected=b.dataset.tab===key;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
        const tab=tabs.find(t=>t.key===key); if(!tab)return;
        if(key==='rooms') {
            content.append(el('h3','Your space to unwind'));
            const categories=el('div','','rp-room-tabs'); const roomBody=el('div'); content.append(categories,roomBody);
            const select=i=>{roomIndex=i;roomBody.replaceChildren();const room=tab.rooms[i]; [...categories.children].forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',String(i===j));});if(room.description)roomBody.append(el('p',room.description,'rp-description'));gallery(roomBody,photos(room.gallery));};
            tab.rooms.forEach((room,i)=>{const b=el('button',room.name);b.type='button';b.onclick=()=>select(i);categories.append(b);}); select(Math.min(roomIndex,tab.rooms.length-1));
        } else if(key==='information') {
            content.append(el('h3','Before you arrive'));infoRow('Getting here',airportText());infoRow('Family stays',textValue(resort.familyStay));infoRow('About the resort',resort.description);infoRow('Facilities',textValue(resort.facilities));
        } else {
            if(tab.description)content.append(el('p',tab.description,'rp-description'));
            gallery(content,tab.slides);
        }
    }
    function buildTabs() {
        const cover=resort.images?.cover;
        const overview=photos([...(cover?[{src:cover,caption:name()}]:[]),...array(resort.images?.gallery)]).filter((s,i,a)=>a.findIndex(x=>x.src===s.src)===i);
        const rooms=array(resort.rooms).filter(r=>r&&photos(r.gallery).length);
        const dining=photos(resort.images?.diningWellness), surroundings=photos(resort.images?.surroundings), films=videos();
        tabs=[{key:'overview',label:'Overview',slides:overview,description:resort.description}];
        if(rooms.length)tabs.push({key:'rooms',label:'Rooms',rooms});
        if(dining.length||textValue(resort.dining))tabs.push({key:'dining',label:'Dining & wellness',slides:dining,description:textValue(resort.dining)});
        if(films.length)tabs.push({key:'videos',label:'Videos',slides:films});
        if(surroundings.length)tabs.push({key:'surroundings',label:'Surroundings',slides:surroundings});
        if(airportText()||resort.description||textValue(resort.familyStay)||textValue(resort.facilities))tabs.push({key:'information',label:'Information'});
        q('.rp-tabs').replaceChildren(...tabs.map(tab=>{const b=el('button',tab.label);b.type='button';b.dataset.tab=tab.key;b.onclick=()=>showTab(tab.key);return b;}));
    }
    async function open(id) {
        const token=++request;
        try {
            const data=await RahaResorts.getById(id); if(!data||token!==request)return;
            resort=data; roomIndex=0;
            q('#resort-popup-title').textContent=name(); q('.rp-location').textContent=[resort.location,resort.setting].filter(Boolean).join(' · '); q('.rp-airport').textContent=airportText();
            buildTabs(); showTab('overview');
            const message=['Hello Raha Retreats,','','I would like to enquire about this stay.',`Retreat: ${document.getElementById('programme')?.value||'Ayurvedic retreat'}`,`Preferred stay: ${name()}`,`Location: ${resort.location||''}`].join('\n');
            q('.rp-whatsapp').href=`https://wa.me/971557396766?text=${encodeURIComponent(message)}`;
            const button=q('.rp-enquire'), setting=document.getElementById('setting');
            button.hidden=typeof window.choose!=='function'||!setting||![...setting.options].some(o=>o.value===name());
            button.onclick=()=>{dialog.close();window.choose('setting',name());};
            if(!dialog.open)dialog.showModal(); content.scrollTop=0;
        } catch(error){console.error('Unable to open resort:',error);}
    }
    q('.rp-close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
    dialog.addEventListener('close',()=>{request++;content.replaceChildren();changeSlide=null;});
    dialog.addEventListener('keydown',e=>{if(!changeSlide||e.target.closest('.rp-tabs,.rp-room-tabs,input,textarea,select,iframe'))return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeSlide(e.key==='ArrowRight'?1:-1);}});
    document.addEventListener('click',e=>{const card=e.target.closest('[data-resort-id]');if(card)open(card.dataset.resortId);});
    window.RahaResortPopup={open};
})();
