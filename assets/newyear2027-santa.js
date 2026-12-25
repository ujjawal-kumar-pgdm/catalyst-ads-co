/* NEW YEAR 2027 - Santa mascot (temporary). Loaded by newyear2027.js, removed together with it.
   Design rules (from motion/accessibility guidance): animate transform+opacity only, no blur filters, pause in background tabs,
   respect prefers-reduced-motion, decorative parts aria-hidden, visible "Hide Santa" control. */
(function(){
  var WA=window.NY_WA||'#contact',rm=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<700;
  var HAT='<svg class="ny-bhat" viewBox="0 0 60 52" aria-hidden="true"><path d="M6 40C8 18 22 4 44 6c-6 6-4 14-2 20l8 14z" fill="#e5342f"/><path d="M2 38c10 6 36 8 52 2l2 8C40 54 12 52 0 46z" fill="#fff"/><circle cx="46" cy="7" r="6" fill="#fff"/></svg>';
  var HEAD='<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="19" fill="#ffd9b8"/><path d="M12 30Q12 52 30 56Q48 52 48 30Q40 42 30 40Q20 42 12 30Z" fill="#fff"/><path d="M17 34Q30 30 43 34Q40 42 30 40Q20 42 17 34Z" fill="#fff"/><circle cx="23" cy="28" r="2" fill="#2b2b33"/><circle cx="37" cy="28" r="2" fill="#2b2b33"/><circle cx="30" cy="32" r="3" fill="#ffb4a0"/><path d="M9 22C10 6 24 1 34 4C44 7 50 15 51 24C42 17 22 17 9 22Z" fill="#e5342f"/><rect x="8" y="19" width="44" height="8" rx="4" fill="#fff"/><circle cx="52" cy="26" r="5" fill="#fff"/></svg>';
  var SANTA='<svg viewBox="0 0 120 176" aria-hidden="true"><defs><linearGradient id="nyc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f25049"/><stop offset="1" stop-color="#c62828"/></linearGradient><linearGradient id="nyb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e6ecf5"/></linearGradient></defs>'
  +'<ellipse class="shadow" cx="60" cy="171" rx="30" ry="4.5" fill="rgba(20,24,33,.2)"/><g class="all"><g class="bob">'
  +'<g class="legL"><rect x="44" y="126" width="13" height="28" rx="6" fill="#b71c1c"/><path d="M40 152h20v6q0 6-6 6H46q-6 0-6-6z" fill="#262631"/><rect x="40" y="150" width="20" height="5" rx="2.5" fill="#fff"/></g>'
  +'<g class="legR"><rect x="63" y="126" width="13" height="28" rx="6" fill="#b71c1c"/><path d="M60 152h20v6q0 6-6 6H66q-6 0-6-6z" fill="#262631"/><rect x="60" y="150" width="20" height="5" rx="2.5" fill="#fff"/></g>'
  +'<g class="armL"><rect x="20" y="86" width="14" height="34" rx="7" fill="url(#nyc)"/><circle cx="27" cy="122" r="8" fill="#fff"/><circle cx="27" cy="129" r="5.6" fill="#ffd9b8"/></g>'
  +'<path d="M34 82Q60 74 86 82L93 131Q60 141 27 131Z" fill="url(#nyc)"/><rect x="26" y="124" width="68" height="11" rx="5.5" fill="#fff"/><rect x="56" y="82" width="8" height="42" fill="#fff"/>'
  +'<rect x="28" y="108" width="64" height="10" rx="3" fill="#1f1f28"/><rect x="51" y="105" width="18" height="16" rx="3.5" fill="#ffc83d"/><rect x="55.5" y="109.5" width="9" height="7" rx="2" fill="#1f1f28"/>'
  +'<g class="armR"><rect x="86" y="86" width="14" height="34" rx="7" fill="url(#nyc)"/><circle cx="93" cy="122" r="8" fill="#fff"/><circle cx="93" cy="129" r="5.6" fill="#ffd9b8"/></g>'
  +'<g class="head"><circle cx="60" cy="58" r="25" fill="#ffd9b8"/><circle cx="44" cy="64" r="5.5" fill="#ff8f9a" opacity=".55"/><circle cx="76" cy="64" r="5.5" fill="#ff8f9a" opacity=".55"/>'
  +'<g class="eyes"><ellipse cx="51" cy="56" rx="2.7" ry="3.6" fill="#262631"/><ellipse cx="69" cy="56" rx="2.7" ry="3.6" fill="#262631"/><circle cx="52" cy="54.6" r="1" fill="#fff"/><circle cx="70" cy="54.6" r="1" fill="#fff"/></g>'
  +'<path d="M44 49q7-4 13-1M63 48q6-3 13 1" stroke="#fff" stroke-width="4.2" stroke-linecap="round" fill="none"/>'
  +'<path d="M33 62Q30 96 60 106Q90 96 87 62Q76 80 60 78Q44 80 33 62Z" fill="url(#nyb)"/>'
  +'<ellipse class="mouth" cx="60" cy="76" rx="4.2" ry="2.4" fill="#b53a45"/>'
  +'<path d="M60 64Q48 60 39 67Q40 77 52 73Q58 71 60 67Q62 71 68 73Q80 77 81 67Q72 60 60 64Z" fill="#fff"/><circle cx="60" cy="63" r="4.8" fill="#ffb09c"/>'
  +'<path d="M33 40C32 14 52 2 68 8C84 13 92 26 94 44C80 34 62 34 33 40Z" fill="url(#nyc)"/><rect x="31" y="36" width="64" height="13" rx="6.5" fill="#fff"/>'
  +'<g class="pom"><circle cx="95" cy="46" r="8" fill="#fff"/></g></g></g></g></svg>';
  function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
  ready(function(){
    hats();ride();
    if(sessionStorage.getItem('nySantaOff'))return;
    santa();
  });
  /* hats on primary buttons, nav CTA and WhatsApp float + tap hint on the offer button */
  function hats(){
    document.querySelectorAll('.btn.btn-primary,.pcta,#waFloat').forEach(function(b){
      if(b.querySelector('.ny-bhat'))return;var cs=getComputedStyle(b);if(cs.position==='static')b.style.position='relative';
      b.insertAdjacentHTML('beforeend',HAT);
    });
    var go=document.querySelector('#ny-card .go');
    if(go&&!rm){go.style.position='relative';go.insertAdjacentHTML('beforeend','<span class="ny-ring" aria-hidden="true"></span><svg class="ny-tap" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 5c2-1 4 0 4 2v11l2-1c2-1 4 0 4 2l2-.5c2-.5 4 .5 4 2.5l1.5-.3c2-.3 3.5 1 3.5 3v6c0 5-4 9-9 9h-5c-4 0-6-2-8-5l-6-9c-1-2 0-4 2-4s3 1 4 2l1 1V7c0-1 .5-1.6 1-2z" fill="#fff" stroke="#141821" stroke-width="1.6" stroke-linejoin="round"/></svg>')}
  }
  /* mini Santa riding the scroll progress bar */
  function ride(){
    var r=document.createElement('div');r.id='ny-ride';r.setAttribute('aria-hidden','true');r.innerHTML=HEAD;document.body.appendChild(r);
    var t=false;function up(){t=false;var m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;r.style.transform='translateX('+(p*innerWidth-13)+'px)'}
    addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(up)}},{passive:true});addEventListener('resize',up);up();
  }
  function santa(){
    var root=document.createElement('div');root.id='ny-santa';root.className='idle';
    root.innerHTML='<div id="ny-bub" role="status"></div><button class="hit" aria-label="Santa has a New Year offer. Press for 50% off any service.">'+SANTA+'</button>';
    document.body.appendChild(root);
    var bub=root.querySelector('#ny-bub'),hit=root.querySelector('.hit');
    var W=innerWidth,sw=root.offsetWidth||92,lo=8,hi=Math.max(lo+40,W-sw-(small?76:84)),x=lo+Math.random()*(hi-lo)*.3,dir=1,speed=small?42:56;
    var state='idle',until=0,msgI=0,hideT=0,last=performance.now(),run=true;
    var MSG=['Merry Christmas! \uD83C\uDF84','Happy New Year 2027! \uD83C\uDF89','New Year offer: 50% OFF any service','Psst... a free audit is waiting for you \uD83D\uDC47','Ho ho ho! Need more leads in 2027?','Tap me for a surprise \uD83C\uDF81'];
    function place(){root.style.transform='translateX('+x.toFixed(1)+'px)'}place();
    function set(s,ms){state=s;until=performance.now()+ms;root.classList.remove('walk','idle','wave','talk');
      if(s==='walk')root.classList.add('walk');if(s==='idle')root.classList.add('idle');if(s==='wave')root.classList.add('wave','talk')}
    function say(txt,link,ms){clearTimeout(hideT);bub.innerHTML='<span>'+txt+'</span>'+(link?'<br><a href="'+WA+'" target="_blank" rel="noopener">Claim 50% off \u2192</a>':'')+'<button type="button">Hide Santa</button>';
      bub.querySelector('button').onclick=function(){sessionStorage.setItem('nySantaOff','1');root.remove();run=false};
      var half=bub.offsetWidth/2,cx=x+sw/2;bub.style.left=Math.min(Math.max(cx,half+8),W-half-8)-x+'px';bub.style.transform='';bub.classList.add('on');
      hideT=setTimeout(function(){bub.classList.remove('on');root.classList.remove('talk')},ms||3800)}
    function pop(emojis){var r=hit.getBoundingClientRect();for(var i=0;i<7;i++){var s=document.createElement('span');s.className='ny-pop';s.textContent=emojis[i%emojis.length];s.style.left=(r.left+r.width/2+(Math.random()*50-25))+'px';s.style.top=(r.top+10)+'px';s.style.setProperty('--dx',(Math.random()*80-40)+'px');s.style.animationDelay=(i*.06)+'s';document.body.appendChild(s);setTimeout(function(){s.remove()},1500)}}
    hit.addEventListener('click',function(){root.classList.remove('jump');void root.offsetWidth;root.classList.add('jump');setTimeout(function(){root.classList.remove('jump')},750);pop(['\u2764\uFE0F','\u2B50','\u2728','\uD83C\uDF81']);set('wave',4200);say('Ho ho ho! 50% OFF any service this New Year \uD83C\uDF85',true,5200)});
    if(rm){root.classList.add('idle');setTimeout(function(){say('Merry Christmas & Happy New Year 2027!',true,6000)},1800);return}
    set('walk',5000+Math.random()*4000);
    document.addEventListener('visibilitychange',function(){run=!document.hidden&&!!root.parentNode;if(run){last=performance.now();loop()}});
    addEventListener('resize',function(){W=innerWidth;small=W<700;hi=Math.max(lo+40,W-sw-(small?76:84));x=Math.min(x,hi)});
    setTimeout(function(){say('Hi! I am Santa \uD83C\uDF85 Happy New Year 2027!',false,3200)},1600);
    function loop(){if(!run)return;var n=performance.now(),dt=Math.min(.05,(n-last)/1000);last=n;
      if(state==='walk'){x+=dir*speed*dt;if(x>=hi){x=hi;dir=-1}if(x<=lo){x=lo;dir=1}place();
        if(n>until){var big=msgI%3===2;set('wave',3600);say(MSG[msgI++%MSG.length],MSG[(msgI-1)%MSG.length].indexOf('50%')>-1,3400)}}
      else if(state==='wave'&&n>until){set('idle',900+Math.random()*900)}
      else if(state==='idle'&&n>until){set('walk',6000+Math.random()*6000)}
      requestAnimationFrame(loop)}
    loop();
  }
})();
