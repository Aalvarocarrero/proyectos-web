
/* YouTube banner player: loads the embed only after a tap (visual/UX only). */
(function(){
  var cards=document.querySelectorAll('[data-yt-video]');
  cards.forEach(function(card){
    card.addEventListener('click',function(){
      if(card.dataset.playing)return;
      var id=card.getAttribute('data-yt-video');
      var title=card.getAttribute('data-yt-title')||'YouTube';
      var frame=document.createElement('iframe');
      frame.className='yt-frame';
      frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0';
      frame.title=title;
      frame.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; web-share';
      frame.allowFullscreen=true;
      frame.referrerPolicy='strict-origin-when-cross-origin';
      card.dataset.playing='1';
      card.innerHTML='';
      card.appendChild(frame);
      var meta=document.createElement('span');meta.className='yt-meta';
      var strong=document.createElement('strong');strong.textContent=title;meta.appendChild(strong);
      card.appendChild(meta);
    });
  });
})();

/* Footer social logos: same Liquid Glass circles everywhere (visual only). */
(function(){
  var paths={
    'instagram.com':'M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z',
    'facebook.com':'M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z',
    'tiktok.com':'M16.6 3c.4 2.2 1.8 3.6 4.1 3.8v3c-1.6 0-3-.5-4.1-1.3v6.6c0 3.4-2.4 5.9-5.7 5.9A5.7 5.7 0 0 1 5.2 15c0-3.2 2.6-5.8 6-5.6v3.1c-1.6-.3-3 .8-3 2.5 0 1.5 1.2 2.7 2.7 2.7 1.6 0 2.7-1.2 2.7-3V3h3Z',
    'youtube.com':'M23 12s0-3.85-.46-5.58a2.9 2.9 0 0 0-2-2C18.75 4 12 4 12 4s-6.75 0-8.54.42a2.9 2.9 0 0 0-2 2C1 8.15 1 12 1 12s0 3.85.46 5.58a2.9 2.9 0 0 0 2 2C5.25 20 12 20 12 20s6.75 0 8.54-.42a2.9 2.9 0 0 0 2-2C23 15.85 23 12 23 12ZM9.75 15.5v-7L15.5 12l-5.75 3.5Z',
    'threads.com':'M12 2a10 10 0 0 0-3.6 19.3c.1-.8.2-2.1.3-3l.6-2.6s-.3.1-.8.1c-2 0-3.4-1.3-3.4-3.2 0-2.2 1.7-3.9 4-3.9 1.9 0 3.3 1.1 3.7 2.8.3 1.3-.1 2.6-.9 3.4-.6.6-1.4.9-2.1.7-.6-.2-1-.8-.9-1.6l.5-3.4H7.6l-.7 4.4c-.3 1.9.6 3.4 2.2 3.9 1.5.5 3.2-.1 4.4-1.4 1.5-1.6 2.1-4.1 1.6-6.5-.5-2.5-2.5-4.2-5.2-4.2-3.4 0-6 2.6-6 6 0 2.9 2 5 4.7 5.2l-.4 2.1A10 10 0 1 1 12 2Z',
    'pinterest.com':'M12 2a10 10 0 0 0-3.7 19.3c-.1-.8-.2-2 .1-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.3-4.4-4.3a4.6 4.6 0 0 0-4.7 4.6c0 .9.3 1.9.8 2.4.1.1.1.2.1.3l-.3 1.2c0 .2-.2.3-.4.2-1.2-.6-2-2.3-2-3.8 0-3.1 2.2-5.9 6.5-5.9 3.4 0 6 2.4 6 5.7 0 3.4-2.1 6.1-5.1 6.1-1 0-1.9-.5-2.3-1.1l-.6 2.4c-.2.9-.8 2-1.2 2.6A10 10 0 1 0 12 2Z',
    'linkedin.com':'M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.4v6.3ZM5.3 7.4a2 2 0 1 1 0-4.1 2 2 0 0 1 0 4.1ZM7.1 20.4H3.6V9h3.5v11.4Z',
    'x.com':'M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.3-8.3L2.8 2h6.4l4.4 5.9L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z'
  };
  document.querySelectorAll('footer nav a[href]').forEach(function(a){
    if(a.querySelector('svg'))return;
    var key=Object.keys(paths).find(function(k){return a.href.indexOf(k)>-1});
    if(!key)return;
    var label=a.textContent.replace(/[↗\s]+$/,'').trim();
    a.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="'+paths[key]+'"/></svg><span></span>';
    a.querySelector('span').textContent=label;
    a.setAttribute('aria-label',label);
  });
})();

/* liquid-glass-final */
/*lg2*/
/*lg3*/

/* v27 reveal demo: banners de texto se desplazan con Liquid Glass al entrar */
(function(){if(!('IntersectionObserver' in window))return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var els=document.querySelectorAll('.pillar-grid article,.mentoring-grid article,.community-grid article,.day-card,.question-card,.reflection-card,.section-head,.community-section,.mentoring,.reflections .wrap,.yt-card');
els.forEach(function(el,i){el.classList.add('lg-reveal');el.style.transitionDelay=((i%3)*0.08)+'s'});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('lg-in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(el){io.observe(el)});})();
