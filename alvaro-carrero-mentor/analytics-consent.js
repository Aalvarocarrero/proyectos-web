(() => {
 'use strict';
 const ID='G-EZDFMD4GW4', KEY='mentor-analytics-consent-v1', DAYS=180, DISABLE='ga-disable-'+ID;
 const english=document.documentElement.lang==='en';
 const privacy=english?'/en/privacy/':'/privacidad/';
 // Only these public editorial routes may load analytics. Never load on forms,
 // private feedback, session requests, unknown paths, or incoming query strings.
 const routes=new Set(['/','/en/','/recurso/','/en/resource/','/sobre-alvaro/','/en/about/','/mentoria-individual/','/en/individual-mentoring/','/mentoria-grupal/','/en/group-mentoring/','/contacto/','/en/contact/','/privacidad/','/en/privacy/','/condiciones/','/en/conditions/']);
 const eligible=location.hostname==='alvarocarreromentor.com'&&routes.has(location.pathname)&&!location.search&&!document.querySelector('form');
 let loaded=false, choice=null, opener=null;
 window[DISABLE]=true;
 function readChoice(){try{const saved=JSON.parse(localStorage.getItem(KEY));if(saved&&['accepted','rejected'].includes(saved.value)&&saved.expires>Date.now())return saved.value}catch{}return null}
 function saveChoice(value){choice=value;try{localStorage.setItem(KEY,JSON.stringify({value,expires:Date.now()+DAYS*86400000}))}catch{}}
 function clearAnalyticsCookies(){for(const part of document.cookie.split(';')){const name=part.trim().split('=')[0];if(!/^_ga(?:_|$)/.test(name))continue;for(const domain of ['',location.hostname,'.'+location.hostname])document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+(domain?'; Domain='+domain:'')}}
 function loadAnalytics(){
  if(loaded||!eligible||choice!=='accepted')return;
  loaded=true;window[DISABLE]=false;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments)};
  const deny={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  window.gtag('consent','default',deny);
  window.gtag('consent','update',{...deny,analytics_storage:'granted'});
  window.gtag('set','ads_data_redaction',true);
  window.gtag('set','url_passthrough',false);
  window.gtag('js',new Date());
  const page={page_location:'https://alvarocarreromentor.com'+location.pathname,page_referrer:'',page_title:document.title};
  window.gtag('config',ID,{...page,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:DAYS*86400,cookie_update:false,cookie_flags:'SameSite=Lax;Secure'});
  window.gtag('event','page_view',{...page,send_to:ID});
  const script=document.createElement('script');script.async=true;script.referrerPolicy='no-referrer';script.src='https://www.googletagmanager.com/gtag/js?id='+ID;script.id='mentor-google-tag';document.head.append(script);
 }
 const panel=document.createElement('section');panel.className='analytics-consent';panel.id='analytics-preferences';panel.setAttribute('role','region');panel.setAttribute('aria-labelledby','analytics-consent-title');panel.hidden=true;
 const title=document.createElement('h2');title.id='analytics-consent-title';title.textContent=english?'Optional visit analytics':'Estadísticas de visitas opcionales';
 const text=document.createElement('p');text.textContent=english?'With your permission, Google Analytics uses cookies to measure visits to public pages and basic device information. We do not load it on signup, feedback or session-request pages. Rejecting does not limit this website.':'Con tu permiso, Google Analytics utiliza cookies para medir visitas a páginas públicas e información básica del dispositivo. No lo cargamos en páginas de registro, comentarios o solicitudes de sesión. Rechazar no limita el uso de esta web.';
 const link=document.createElement('a');link.href=privacy;link.textContent=english?'Privacy and analytics details':'Privacidad y detalles de analítica';
 const actions=document.createElement('div');actions.className='analytics-actions';
 function finish(value){saveChoice(value);panel.hidden=true;if(value==='accepted'){loadAnalytics()}else{window[DISABLE]=true;clearAnalyticsCookies();if(loaded){window.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});document.getElementById('mentor-google-tag')?.remove();location.reload();return}}opener?.focus()}
 for(const [value,label] of [['rejected',english?'Reject analytics':'Rechazar analítica'],['accepted',english?'Accept analytics':'Aceptar analítica']]){const b=document.createElement('button');b.type='button';b.dataset.analyticsChoice=value;b.textContent=label;b.addEventListener('click',()=>finish(value));actions.append(b)}
 const close=document.createElement('button');close.type='button';close.className='analytics-close';close.textContent=english?'Close':'Cerrar';close.addEventListener('click',()=>{panel.hidden=true;opener?.focus()});
 panel.append(title,text,link,actions,close);document.body.append(panel);
 function open(event){opener=event?.currentTarget||null;panel.hidden=false;close.hidden=choice===null;panel.querySelector('button').focus()}
 const footer=document.querySelector('footer')||document.body;
 const preferences=document.createElement('button');preferences.type='button';preferences.className='analytics-preferences-link';preferences.textContent=english?'Analytics preferences':'Preferencias de analítica';preferences.addEventListener('click',open);footer.append(preferences);
 document.querySelectorAll('[data-open-analytics-preferences]').forEach(b=>b.addEventListener('click',open));
 choice=readChoice();if(choice!=='accepted')clearAnalyticsCookies();if(choice==='accepted')loadAnalytics();else if(choice===null){panel.hidden=false;close.hidden=true}
 // Rejecting in another tab also stops this page; do not auto-enable from another tab.
 window.addEventListener('storage',event=>{if((event.key===KEY||event.key===null)&&readChoice()!=='accepted'){window[DISABLE]=true;clearAnalyticsCookies();if(loaded)location.reload();else choice=readChoice()}});
 window.addEventListener('pageshow',()=>{if(loaded&&readChoice()!=='accepted'){window[DISABLE]=true;clearAnalyticsCookies();location.reload()}});
})();
