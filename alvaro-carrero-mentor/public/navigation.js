(() => {
 'use strict';
 const header=document.querySelector('[data-navigation]');if(!header)return;
 const button=header.querySelector('[data-nav-toggle]'),nav=header.querySelector('[data-site-nav]');if(!button||!nav)return;
 // Match anchor offsets to the actual sticky header, including wrapped menus.
 function syncHeaderOffset(){const height=Math.ceil(header.getBoundingClientRect().height);if(height>0)document.documentElement.style.setProperty('--site-header-offset',height+'px')}
 syncHeaderOffset();
 if(typeof ResizeObserver!=='undefined'){new ResizeObserver(syncHeaderOffset).observe(header)}
 else window.addEventListener('resize',syncHeaderOffset);
 window.addEventListener('pageshow',syncHeaderOffset);
 if(document.fonts?.ready)document.fonts.ready.then(syncHeaderOffset);
 const english=document.documentElement.lang==='en';
 const mobile=matchMedia('(max-width: 760px)');
 // Scroll lock (Liquid Glass menu): while open the background must not move
 // at all. No position:fixed/overflow on body (that breaks the sticky pill
 // and the iPhone gesture); instead cancel gestures outside the sheet,
 // cancel scroll-chaining at the sheet edges, and snap any stray window
 // scroll (keyboard/scrollbar) straight back to the locked position.
 let lockedY=null,lastTouchY=null,restoring=false;
 function sheetCanScroll(deltaY){
  if(nav.scrollHeight<=nav.clientHeight+1)return false;
  if(deltaY>0)return nav.scrollTop+nav.clientHeight<nav.scrollHeight-1;
  if(deltaY<0)return nav.scrollTop>0;
  return true;
 }
 function onTouchStart(event){lastTouchY=event.touches&&event.touches[0]?event.touches[0].clientY:null}
 function onTouchMove(event){
  if(event.touches&&event.touches.length>1)return; // keep pinch zoom
  const touch=event.touches&&event.touches[0];if(!touch){event.preventDefault();return}
  const deltaY=lastTouchY===null?0:lastTouchY-touch.clientY;lastTouchY=touch.clientY;
  if(nav.contains(event.target)&&sheetCanScroll(deltaY))return;
  event.preventDefault();
 }
 function onWheel(event){
  if(nav.contains(event.target)&&sheetCanScroll(event.deltaY))return;
  event.preventDefault();
 }
 function onScroll(){
  if(lockedY===null||restoring||document.body.style.position==='fixed'||window.scrollY===lockedY)return;
  restoring=true;
  const root=document.documentElement,previous=root.style.scrollBehavior;
  root.style.scrollBehavior='auto';window.scrollTo(0,lockedY);root.style.scrollBehavior=previous;
  restoring=false;
 }
 function lockScroll(){
  if(lockedY!==null)return;lockedY=window.scrollY;lastTouchY=null;
  document.documentElement.classList.add('site-menu-open');
  // v21 absolute lock: freeze body in place (header pinned by CSS),
  // so no gesture/wheel/keyboard can move the background at all.
  const body=document.body;
  body.style.position='fixed';body.style.top=(-lockedY)+'px';
  body.style.left='0';body.style.right='0';body.style.width='100%';
  document.addEventListener('touchstart',onTouchStart,{passive:true});
  document.addEventListener('touchmove',onTouchMove,{passive:false});
  document.addEventListener('wheel',onWheel,{passive:false});
  window.addEventListener('scroll',onScroll,{passive:true});
 }
 function unlockScroll(){
  if(lockedY===null)return;const y=lockedY;lockedY=null;lastTouchY=null;
  document.documentElement.classList.remove('site-menu-open');
  const body=document.body;
  body.style.position='';body.style.top='';body.style.left='';
  body.style.right='';body.style.width='';
  window.scrollTo(0,y);
  document.removeEventListener('touchstart',onTouchStart);
  document.removeEventListener('touchmove',onTouchMove);
  document.removeEventListener('wheel',onWheel);
  window.removeEventListener('scroll',onScroll);
 }
 function close(restoreFocus=false){unlockScroll();nav.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label',english?'Open menu':'Abrir menú');if(restoreFocus)button.focus()}
 function open(){if(!mobile.matches)return;lockScroll();nav.classList.add('open');button.setAttribute('aria-expanded','true');button.setAttribute('aria-label',english?'Close menu':'Cerrar menú')}
 button.addEventListener('click',()=>button.getAttribute('aria-expanded')==='true'?close():open());
 nav.querySelectorAll('a[href]').forEach(link=>{const target=new URL(link.href,location.href);if(target.origin===location.origin&&target.pathname===location.pathname&&!target.hash){link.setAttribute('aria-current','page');if(!link.hasAttribute('lang'))link.setAttribute('data-current-page','')}});
 nav.addEventListener('click',event=>{
  const link=event.target.closest('a');if(!link)return;
  const target=new URL(link.href,location.href),samePage=target.origin===location.origin&&target.pathname===location.pathname&&!target.hash;
  close();
  if(samePage){event.preventDefault();const heading=document.querySelector('main h1')||document.querySelector('main');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});heading.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}
 });
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){event.preventDefault();close(true)}});
 window.addEventListener('pageshow',()=>close());
 window.addEventListener('pagehide',()=>close());
 window.addEventListener('popstate',()=>close());
 window.addEventListener('hashchange',()=>close());
 if(mobile.addEventListener)mobile.addEventListener('change',()=>close());else mobile.addListener(()=>close());
 close();
})();

/* menu-scroll-lock v21 absolute body freeze: no pointerdown/focusin close (a scroll gesture
   starting outside the sheet closed the menu and freed the background) */
