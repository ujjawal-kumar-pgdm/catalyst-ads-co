/* NEW YEAR 2027 CAMPAIGN (temporary)
   To remove everything: delete the line  <!-- NEWYEAR2027 --><script src="/assets/newyear2027.js" defer></script>  from every page
   (one command: grep -rl NEWYEAR2027 --include=*.html . | xargs sed -i '/NEWYEAR2027/d'), then delete newyear2027.js/.css.
   It also switches itself off after END below, so nothing stays live by accident. */
(function(){
  var END=new Date('2027-01-10T23:59:59+05:30'),NY=new Date('2027-01-01T00:00:00+05:30');
  if(Date.now()>END.getTime())return;
  var WA='https://wa.me/919798948007?text='+encodeURIComponent("Hi Catalyst Ads Co., I'd like to claim the New Year 2027 offer: 50% off on a service.");
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<700;
  var l=document.createElement('link');l.rel='stylesheet';l.href='/assets/newyear2027.css';document.head.appendChild(l);
  function el(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstChild}
  function pad(n){return n<10?'0'+n:''+n}
  function parts(){var t=NY-Date.now();if(t<=0)return null;return{d:Math.floor(t/864e5),h:Math.floor(t%864e5/36e5),m:Math.floor(t%36e5/6e4),s:Math.floor(t%6e4/1e3)}}
  function ready(f){document.readyState!=='loading'?f():document.addEventListener('DOMContentLoaded',f)}
  ready(function(){
    /* 1 top strip */
    var strip=el('<div id="ny-strip" role="region" aria-label="New Year offer"><span>\uD83C\uDF85 <b>New Year 2027 Offer:</b> 50% OFF on any service</span><span class="cd" id="ny-cd"></span><a href="'+WA+'" target="_blank" rel="noopener">Claim offer \u2192</a><button aria-label="Close offer bar">\u00D7</button></div>');
    document.body.insertBefore(strip,document.body.firstChild);
    strip.querySelector('button').onclick=function(){strip.remove()};
    /* 2 santa hat on the logo */
    var logo=document.querySelector('header .logo');
    if(logo){logo.style.position='relative';logo.insertAdjacentHTML('beforeend','<svg class="ny-hat" viewBox="0 0 60 52" aria-hidden="true"><path d="M6 40C8 18 22 4 44 6c-6 6-4 14-2 20l8 14z" fill="#e5342f"/><path d="M2 38c10 6 36 8 52 2l2 8C40 54 12 52 0 46z" fill="#fff"/><circle cx="46" cy="7" r="6" fill="#fff"/></svg>')}
    /* 3 floating offer chip */
    if(!sessionStorage.getItem('nyChipOff')){
      var chip=el('<a id="ny-chip" href="'+WA+'" target="_blank" rel="noopener"><span class="em">\uD83C\uDF85</span><span><b>50% OFF</b> any service<small>New Year 2027 \u00B7 tap to claim</small></span><button class="x" aria-label="Hide">\u00D7</button></a>');
      document.body.appendChild(chip);
      chip.querySelector('.x').onclick=function(e){e.preventDefault();e.stopPropagation();sessionStorage.setItem('nyChipOff','1');chip.remove()};
    }
    /* 4 festive section + floaters on the homepage */
    var hero=document.querySelector('section.hero-new');
    if(hero){
      [['\uD83C\uDF84','6%','62%','0s'],['\uD83C\uDF81','92%','70%','1.3s'],['\u2B50','88%','14%','.6s'],['\uD83C\uDF86','4%','18%','2s'],['\uD83C\uDF85','46%','90%','3s']].forEach(function(f){
        var s=document.createElement('span');s.className='ny-float';s.textContent=f[0];s.style.cssText='left:'+f[1]+';top:'+f[2]+';animation-delay:'+f[3];s.setAttribute('aria-hidden','true');hero.appendChild(s)});
      var sec=el('<section id="ny-sec" aria-label="New Year 2027 offer"><div id="ny-card"><canvas id="ny-fw" aria-hidden="true"></canvas><span class="emo" style="right:5%;top:7%" aria-hidden="true">\uD83C\uDF85</span><span class="emo" style="right:4%;bottom:8%;animation-delay:1s" aria-hidden="true">\uD83C\uDF81</span><div><span class="tag">\uD83C\uDF89 New Year special</span><h2>New year, new leads. <em>50% off</em> any service.</h2><p>Start 2027 with a plan that is built around your numbers. Pick any Catalyst service, message us on WhatsApp, and we will set it up at half price.</p><div class="btns"><a class="go" href="'+WA+'" target="_blank" rel="noopener">Claim 50% off \u2192</a><a class="go" style="background:rgba(255,255,255,.12);box-shadow:none;border:1px solid rgba(255,255,255,.3)" href="#contact">Free audit first</a></div><div class="fine">Limited-time offer. Terms apply. Confirm scope and timing on WhatsApp.</div></div><div class="off"><div class="big">2027</div><div class="sub">HAPPY NEW YEAR</div><div class="clock" id="ny-clock"></div></div></div></section>');
      hero.parentNode.insertBefore(sec,hero.nextSibling);
      fireworks(document.getElementById('ny-fw'),document.getElementById('ny-card'));
    }
    /* countdown */
    function tick(){var p=parts(),cd=document.getElementById('ny-cd'),ck=document.getElementById('ny-clock');
      if(!p){if(cd)cd.textContent='Happy New Year 2027! \uD83C\uDF89';if(ck)ck.innerHTML='<div style="min-width:0;padding:10px 20px"><b style="font-size:1.1rem">Happy New Year! \uD83C\uDF89</b></div>';return}
      if(cd)cd.textContent='Ends in '+p.d+'d '+pad(p.h)+'h '+pad(p.m)+'m '+pad(p.s)+'s';
      if(ck)ck.innerHTML='<div><b>'+pad(p.d)+'</b><span>Days</span></div><div><b>'+pad(p.h)+'</b><span>Hours</span></div><div><b>'+pad(p.m)+'</b><span>Mins</span></div><div><b>'+pad(p.s)+'</b><span>Secs</span></div>'}
    tick();setInterval(function(){if(!document.hidden)tick()},1000);
    /* 5 snow */
    if(!rm)snow();
  });
  function snow(){
    var c=document.createElement('canvas');c.id='ny-snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
    var x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),N=small?26:55,f=[];
    function rs(){W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
    for(var i=0;i<N;i++)f.push({x:Math.random()*W,y:Math.random()*H,r:1.2+Math.random()*3,v:.4+Math.random()*1.1,p:Math.random()*6,a:.35+Math.random()*.5});
    var run=true;document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run)loop()});
    function loop(){if(!run)return;x.clearRect(0,0,W,H);
      f.forEach(function(s){s.y+=s.v;s.p+=.015;s.x+=Math.sin(s.p)*.5;if(s.y>H+5){s.y=-6;s.x=Math.random()*W}
        x.beginPath();x.fillStyle='rgba(255,255,255,'+s.a+')';x.shadowColor='rgba(120,150,200,.5)';x.shadowBlur=4;x.arc(s.x,s.y,s.r,0,6.283);x.fill()});
      requestAnimationFrame(loop)}
    loop();
  }
  function fireworks(c,card){
    if(!c||rm)return;var x=c.getContext('2d'),W,H,P=[],cols=['#ff6b35','#ffd27a','#ffffff','#ff9ec4','#8fd3ff'],vis=false;
    function rs(){var r=card.getBoundingClientRect();W=c.width=r.width;H=c.height=r.height}rs();addEventListener('resize',rs);
    function burst(bx,by){var col=cols[Math.random()*cols.length|0],n=small?26:42;for(var i=0;i<n;i++){var a=6.283*i/n,s=1.5+Math.random()*2.6;P.push({x:bx,y:by,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:col})}}
    new IntersectionObserver(function(e){vis=e[0].isIntersecting;if(vis)loop()}).observe(card);
    card.addEventListener('click',function(e){var r=card.getBoundingClientRect();burst(e.clientX-r.left,e.clientY-r.top)});
    var t=0,running=false;
    function loop(){if(running||!vis)return;running=true;(function f(){if(!vis||document.hidden){running=false;if(vis)setTimeout(loop,500);return}
      x.clearRect(0,0,W,H);t++;if(t%70===0)burst(W*(.15+Math.random()*.7),H*(.12+Math.random()*.45));
      for(var i=P.length-1;i>=0;i--){var p=P[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.985;p.l-=.014;if(p.l<=0){P.splice(i,1);continue}
        x.globalAlpha=p.l;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,2,0,6.283);x.fill()}
      x.globalAlpha=1;requestAnimationFrame(f)})()}
  }
})();
