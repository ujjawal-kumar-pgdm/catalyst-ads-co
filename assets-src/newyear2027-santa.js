/* NEW YEAR 2027 - Santa mascot (temporary). Loaded by newyear2027.js, removed together with it.
   Design rules (from motion/accessibility guidance): animate transform+opacity only, no blur filters, pause in background tabs,
   respect prefers-reduced-motion, decorative parts aria-hidden, visible "Hide Santa" control. */
(function(){
  var WA=window.NY_WA||'#contact',rm=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<700;
  var HEAD='<svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="19" fill="#ffd9b8"/><path d="M12 30Q12 52 30 56Q48 52 48 30Q40 42 30 40Q20 42 12 30Z" fill="#fff"/><path d="M17 34Q30 30 43 34Q40 42 30 40Q20 42 17 34Z" fill="#fff"/><circle cx="23" cy="28" r="2" fill="#2b2b33"/><circle cx="37" cy="28" r="2" fill="#2b2b33"/><circle cx="30" cy="32" r="3" fill="#ffb4a0"/><path d="M9 22C10 6 24 1 34 4C44 7 50 15 51 24C42 17 22 17 9 22Z" fill="#e5342f"/><rect x="8" y="19" width="44" height="8" rx="4" fill="#fff"/><circle cx="52" cy="26" r="5" fill="#fff"/></svg>';
  var HEADG='<g class="head"><circle cx="70" cy="64" r="33" fill="url(#nys)"/><circle cx="49" cy="74" r="7.5" fill="#f2907c" opacity=".6"/><circle cx="91" cy="74" r="7.5" fill="#f2907c" opacity=".6"/>'
  +'<path d="M36 66Q29 94 48 104Q70 113 92 104Q111 94 104 66Q96 80 70 80Q44 80 36 66Z" fill="url(#nyb)"/><circle cx="41" cy="88" r="9" fill="url(#nyb)"/><circle cx="53" cy="99" r="9.5" fill="url(#nyb)"/><circle cx="70" cy="103" r="10.5" fill="url(#nyb)"/><circle cx="87" cy="99" r="9.5" fill="url(#nyb)"/><circle cx="99" cy="88" r="9" fill="url(#nyb)"/>'
  +'<g class="mouthg"><path class="mouth" d="M62 87Q70 98 78 87Q70 90 62 87Z" fill="#a5323b"/><ellipse cx="70" cy="92" rx="3.6" ry="2" fill="#ef8a93"/></g>'
  +'<ellipse cx="57" cy="83" rx="14" ry="8.5" fill="url(#nyb)" transform="rotate(16 57 83)"/><ellipse cx="83" cy="83" rx="14" ry="8.5" fill="url(#nyb)" transform="rotate(-16 83 83)"/>'
  +'<circle cx="70" cy="74" r="8" fill="#f2a07f"/><ellipse cx="67.5" cy="70.5" rx="3" ry="2" fill="#fff" opacity=".5"/>'
  +'<g class="eyes"><ellipse cx="57" cy="63" rx="4.2" ry="5.4" fill="#15151b"/><ellipse cx="83" cy="63" rx="4.2" ry="5.4" fill="#15151b"/><circle cx="58.6" cy="60.6" r="1.8" fill="#fff"/><circle cx="84.6" cy="60.6" r="1.8" fill="#fff"/><circle cx="55.8" cy="65.6" r=".8" fill="#fff"/><circle cx="81.8" cy="65.6" r=".8" fill="#fff"/></g>'
  +'<ellipse cx="56" cy="53" rx="7.5" ry="3.4" fill="#fff" transform="rotate(-10 56 53)"/><ellipse cx="84" cy="53" rx="7.5" ry="3.4" fill="#fff" transform="rotate(10 84 53)"/>'
  +'<g transform="translate(0 -10)"><path d="M38 52C35 18 58 4 80 8C99 12 109 26 117 45C102 40 72 38 38 52Z" fill="url(#nyc)"/><ellipse cx="62" cy="19" rx="14" ry="5.5" fill="#fff" opacity=".24" transform="rotate(-24 62 19)"/>'
  +'<rect x="33" y="44" width="76" height="17" rx="8.5" fill="url(#nyb)"/><ellipse cx="55" cy="48.5" rx="12" ry="2.6" fill="#fff" opacity=".7"/>'
  +'<g class="pom"><circle cx="118" cy="48" r="10" fill="url(#nyb)"/><ellipse cx="115" cy="44.5" rx="3.6" ry="2.2" fill="#fff"/></g></g></g>';
  var DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><radialGradient id="nyc" cx=".35" cy=".25" r=".95"><stop offset="0" stop-color="#ff5a4d"/><stop offset=".55" stop-color="#e02a22"/><stop offset="1" stop-color="#a80f10"/></radialGradient>'
  +'<radialGradient id="nys" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#ffe3c6"/><stop offset=".6" stop-color="#f7c59b"/><stop offset="1" stop-color="#e9a77c"/></radialGradient>'
  +'<radialGradient id="nyb" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f1f3f8"/><stop offset="1" stop-color="#d9dfeb"/></radialGradient>'
  +'<linearGradient id="nyg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7d595"/><stop offset="1" stop-color="#d79f4a"/></linearGradient>'
  +'<radialGradient id="nyk" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#4a4a58"/><stop offset="1" stop-color="#17171d"/></radialGradient></defs></svg>';
  var SANTA='<svg viewBox="0 0 140 192" aria-hidden="true">'
  +'<ellipse class="shadow" cx="70" cy="184" rx="36" ry="5" fill="rgba(20,24,33,.22)"/><g class="all"><g class="bob">'
  +'<g class="legL"><rect x="49" y="140" width="18" height="24" rx="9" fill="#a80f10"/><path d="M45 158h26v9q0 9-9 9H54q-9 0-9-9z" fill="url(#nyk)"/><rect x="46" y="153" width="24" height="9" rx="4.5" fill="url(#nyb)"/><ellipse cx="55" cy="168" rx="4" ry="1.6" fill="#fff" opacity=".28"/></g>'
  +'<g class="legR"><rect x="73" y="140" width="18" height="24" rx="9" fill="#a80f10"/><path d="M69 158h26v9q0 9-9 9H78q-9 0-9-9z" fill="url(#nyk)"/><rect x="70" y="153" width="24" height="9" rx="4.5" fill="url(#nyb)"/><ellipse cx="79" cy="168" rx="4" ry="1.6" fill="#fff" opacity=".28"/></g>'
  +'<path d="M37 102Q70 88 103 102L112 150Q70 166 28 150Z" fill="url(#nyc)"/><ellipse cx="50" cy="112" rx="10" ry="5" fill="#fff" opacity=".18" transform="rotate(-24 50 112)"/>'
  +'<rect x="27" y="143" width="86" height="15" rx="7.5" fill="url(#nyb)"/><rect x="64" y="102" width="12" height="42" fill="url(#nyb)"/>'
  +'<rect x="31" y="122" width="78" height="11" rx="4" fill="#22222b"/><rect x="59" y="118" width="22" height="19" rx="4.5" fill="#f6c445"/><rect x="64.5" y="123.5" width="11" height="8" rx="2.5" fill="#22222b"/>'
  +'<g class="gift" transform="translate(0 8)"><rect x="47" y="108" width="46" height="42" rx="5" fill="url(#nyg)"/><rect x="47" y="108" width="46" height="9" rx="4" fill="#fff" opacity=".22"/><rect x="64" y="108" width="12" height="42" fill="#e0301f"/><rect x="47" y="125" width="46" height="10" fill="#e0301f"/><rect x="64" y="108" width="3.5" height="42" fill="#fff" opacity=".2"/>'
  +'<ellipse cx="60" cy="104" rx="10" ry="6.5" fill="#e0301f" transform="rotate(-28 60 104)"/><ellipse cx="80" cy="104" rx="10" ry="6.5" fill="#e0301f" transform="rotate(28 80 104)"/><ellipse cx="60" cy="103" rx="4.5" ry="2" fill="#fff" opacity=".3" transform="rotate(-28 60 103)"/><circle cx="70" cy="107" r="5.2" fill="#c3221a"/><circle cx="68.5" cy="105.5" r="1.6" fill="#fff" opacity=".45"/></g>'
  +'<g class="armL"><path d="M40 104L50 135" stroke="url(#nyc)" stroke-width="16" stroke-linecap="round"/><circle cx="50.5" cy="138" r="8.6" fill="url(#nyb)"/><circle cx="52" cy="134" r="8" fill="url(#nyk)"/><ellipse cx="49.5" cy="131" rx="3" ry="1.6" fill="#fff" opacity=".35"/></g>'
  +'<g class="armR"><path d="M100 104L90 135" stroke="url(#nyc)" stroke-width="16" stroke-linecap="round"/><circle cx="89.5" cy="138" r="8.6" fill="url(#nyb)"/><circle cx="88" cy="134" r="8" fill="url(#nyk)"/><ellipse cx="90.5" cy="131" rx="3" ry="1.6" fill="#fff" opacity=".35"/></g>'
  +''+HEADG+'</g></g></svg>';
  var SIGN='<svg viewBox="0 -16 240 266" aria-hidden="true"><ellipse cx="120" cy="244" rx="74" ry="6" fill="rgba(0,0,0,.28)"/>'
  +'<g class="sg-legs"><rect x="92" y="196" width="22" height="32" rx="11" fill="#a80f10"/><rect x="126" y="196" width="22" height="32" rx="11" fill="#a80f10"/><path d="M86 222h30v10q0 10-10 10H96q-10 0-10-10z" fill="url(#nyk)"/><path d="M124 222h30v10q0 10-10 10h-10q-10 0-10-10z" fill="url(#nyk)"/><rect x="88" y="216" width="26" height="9" rx="4.5" fill="url(#nyb)"/><rect x="126" y="216" width="26" height="9" rx="4.5" fill="url(#nyb)"/></g>'
  +'<g class="sg-sleeves"><path d="M76 114L48 162" stroke="url(#nyc)" stroke-width="18" stroke-linecap="round"/><path d="M164 114L192 162" stroke="url(#nyc)" stroke-width="18" stroke-linecap="round"/></g>'
  +'<g class="sg-board"><rect x="46" y="104" width="148" height="116" rx="12" fill="#fff"/><rect x="46" y="104" width="148" height="116" rx="12" fill="none" stroke="#d6dce8" stroke-width="2.5"/><rect x="55" y="113" width="130" height="98" rx="7" fill="none" stroke="#e8ecf4" stroke-width="1.6" stroke-dasharray="5 5"/>'
  +'<text x="120" y="158" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-weight="800" font-size="46" fill="#e8501a">50%</text>'
  +'<text x="120" y="181" text-anchor="middle" font-family="Playfair Display,Georgia,serif" font-weight="800" font-size="24" fill="#141821" letter-spacing="3">OFF</text>'
  +'<text x="120" y="198" text-anchor="middle" font-family="DM Sans,Arial,sans-serif" font-weight="800" font-size="10.5" letter-spacing="3" fill="#141821">ANY SERVICE</text>'
  +'<text x="120" y="209" text-anchor="middle" font-family="DM Sans,Arial,sans-serif" font-weight="700" font-size="7.5" letter-spacing="2" fill="#8a93a5">NEW YEAR 2027</text></g>'
  +'<g class="sg-armL"><circle cx="48" cy="160" r="10" fill="url(#nyb)"/><circle cx="46" cy="168" r="10.5" fill="url(#nyk)"/><ellipse cx="42" cy="164" rx="3.2" ry="1.9" fill="#fff" opacity=".35"/></g>'
  +'<g class="sg-armR"><circle cx="192" cy="160" r="10" fill="url(#nyb)"/><circle cx="194" cy="168" r="10.5" fill="url(#nyk)"/><ellipse cx="190" cy="164" rx="3.2" ry="1.9" fill="#fff" opacity=".35"/></g>'
  +'<g class="sg-head" transform="translate(50 -6)">'+HEADG+'</g></svg>';
  var PEEK='<svg viewBox="0 0 180 96" aria-hidden="true"><g class="pk-head">'
  +'<path d="M52 44Q52 8 92 8Q128 8 130 44Z" fill="#e0301f"/><path d="M60 30Q90 16 124 30" stroke="#fff" stroke-opacity=".22" stroke-width="5" fill="none" stroke-linecap="round"/>'
  +'<circle class="pom" cx="132" cy="22" r="9" fill="#fff"/>'
  +'<path d="M54 40Q54 82 92 90Q128 82 128 40Z" fill="#fff"/>'
  +'<path d="M62 44Q62 64 91 66Q120 64 120 44Q91 52 62 44Z" fill="#f6c9a0"/>'
  +'<rect x="47" y="34" width="86" height="16" rx="8" fill="#fff"/>'
  +'<g class="eyes"><ellipse cx="78" cy="55" rx="3" ry="3.6" fill="#2a2230"/><ellipse cx="104" cy="55" rx="3" ry="3.6" fill="#2a2230"/><circle cx="79" cy="53.8" r="1" fill="#fff"/><circle cx="105" cy="53.8" r="1" fill="#fff"/></g>'
  +'<ellipse cx="91" cy="62" rx="5.5" ry="4.5" fill="#f08a73"/>'
  +'<ellipse cx="70" cy="62" rx="5" ry="3" fill="#f59a8a" opacity=".6"/><ellipse cx="112" cy="62" rx="5" ry="3" fill="#f59a8a" opacity=".6"/>'
  +'<path d="M64 68Q78 62 91 69Q104 62 118 68Q112 80 91 76Q70 80 64 68Z" fill="#fff"/><path d="M82 77Q91 84 100 77Q91 80 82 77Z" fill="#c9323a"/>'
  +'</g>'
  +'<g class="pk-mit pk-mL"><rect x="26" y="74" width="30" height="32" rx="14" fill="#d12a22"/><rect x="26" y="74" width="30" height="9" rx="4.5" fill="#fff"/><ellipse cx="35" cy="88" rx="4" ry="2" fill="#fff" opacity=".3"/></g>'
  +'<g class="pk-mit pk-mR"><rect x="124" y="74" width="30" height="32" rx="14" fill="#d12a22"/><rect x="124" y="74" width="30" height="9" rx="4.5" fill="#fff"/><ellipse cx="133" cy="88" rx="4" ry="2" fill="#fff" opacity=".3"/></g></svg>';
  function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
  ready(function(){
    document.body.insertAdjacentHTML('afterbegin',DEFS);hats();placeSantas(8);ride();
    if(sessionStorage.getItem('nySantaOff'))return;
    santa();
  });
  /* tap hint glove on the offer button */
  function hats(){
    var go=document.querySelector('#ny-card .go');
    if(go&&!rm&&!go.querySelector('.ny-tap')){go.style.position='relative';go.insertAdjacentHTML('beforeend','<span class="ny-ring" aria-hidden="true"></span><svg class="ny-tap" viewBox="0 0 40 40" aria-hidden="true"><path d="M13 5c2-1 4 0 4 2v11l2-1c2-1 4 0 4 2l2-.5c2-.5 4 .5 4 2.5l1.5-.3c2-.3 3.5 1 3.5 3v6c0 5-4 9-9 9h-5c-4 0-6-2-8-5l-6-9c-1-2 0-4 2-4s3 1 4 2l1 1V7c0-1 .5-1.6 1-2z" fill="#fff" stroke="#141821" stroke-width="1.6" stroke-linejoin="round"/></svg>')}
  }
  /* sign-holding Santa inside the offer card + peeking, pointing Santa above the contact form */
  function placeSantas(tries){
    var slot=document.querySelector('.ny-sign-slot');
    if(slot&&!slot.firstChild)slot.innerHTML='<div class="ny-sign">'+SIGN+'</div>';
    var form=document.querySelector('#contact .contact-form');
    if(form&&!form.querySelector('.ny-peek')){form.insertAdjacentHTML('afterbegin','<a class="ny-peek" href="'+WA+'" target="_blank" rel="noopener" aria-label="Santa says: claim 50% off any service on WhatsApp"><span class="ny-peek-tip">Tap to claim 50% off \u2192</span>'+PEEK+'</a>')}
    if(tries>0&&!(slot&&slot.firstChild)&&document.querySelector('#ny-card')==null)setTimeout(function(){placeSantas(tries-1)},300);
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
