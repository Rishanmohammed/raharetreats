(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const bar=$('header'),menu=$('.menu'),nav=$('nav')
function scrollBar(){bar.classList.toggle('solid',scrollY>45)}
scrollBar();addEventListener('scroll',scrollBar,{passive:true})
function toggle(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
const photos=all('.view'),lines=all('.lines b')
let current=0
function move(n){
 current=(current+n+photos.length)%photos.length
 photos.forEach((el,i)=>{el.classList.toggle('on',current===i);lines[i].classList.toggle('on',current===i)})
 $('.gallery span').textContent=photos[current].dataset.caption
}
all('.gallery button').forEach((el,i)=>el.onclick=()=>move(i?1:-1))
$('.gallery').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')move(e.key==='ArrowLeft'?-1:1)}
let initial
$('.hero').addEventListener('touchstart',e=>initial=e.touches[0],{passive:true})
$('.hero').addEventListener('touchend',e=>{if(!initial)return;let t=e.changedTouches[0],dx=t.clientX-initial.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-initial.clientY)*1.5)move(dx<0?1:-1)},{passive:true})
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{rootMargin:'0px 0px 25px'})
 all('main .wrap').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');observer.observe(el)}})
}
})()
