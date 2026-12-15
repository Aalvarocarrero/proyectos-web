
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
