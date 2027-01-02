(function(){
  var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* button ripple + press feedback */
  document.addEventListener('pointerdown',function(e){
    var b=e.target.closest&&e.target.closest('.btn');if(!b||rm)return;
    var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),d=document.createElement('span');
    d.className='rip';d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';
    b.appendChild(d);setTimeout(function(){d.remove()},650);
  },{passive:true});
  /* form success state */
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(){
      setTimeout(function(){
        var n=f.querySelector('[name=name]'),m=f.querySelector('[name=email]');if(n&&!n.value.trim())return;if(m&&!/^\S+@\S+\.\S+$/.test(m.value.trim()))return;
        var b=f.querySelector('button[type=submit]');if(!b||b.classList.contains('is-done'))return;
        var t=b.textContent;b.classList.add('is-done');b.textContent='Sent. Opening WhatsApp';
        setTimeout(function(){b.classList.remove('is-done');b.textContent=t},3200);
      },0);
    });
  });
  /* hero glass tilt (fine pointers only) */
  var hc=document.querySelector('.hero-cards');
  if(hc&&!rm&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    hc.querySelectorAll('.hc-card').forEach(function(c){
      c.addEventListener('animationend',function(){c.style.animation='none';c.style.opacity='1';c.style.transform='none'},{once:true});
      c.addEventListener('pointermove',function(e){
        var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
        c.classList.add('tilt');
        c.style.setProperty('--tilt','perspective(900px) rotateX('+((.5-y)*9).toFixed(2)+'deg) rotateY('+((x-.5)*11).toFixed(2)+'deg) translateY(-8px)');
        c.style.setProperty('--mx',(x*100)+'%');c.style.setProperty('--my',(y*100)+'%');
      });
      c.addEventListener('pointerleave',function(){c.style.setProperty('--tilt','none');setTimeout(function(){c.classList.remove('tilt')},200)});
    });
  }
  /* night to day scene */
  var nd=document.getElementById('nd');
  if(nd&&!rm){
    var t=false;
    function up(){t=false;var r=nd.getBoundingClientRect(),m=r.height-innerHeight,p=m>0?Math.min(1,Math.max(0,-r.top/m)):0;
      nd.style.setProperty('--p',p.toFixed(3));nd.classList.toggle('is-day',p>.55)}
    addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(up)}},{passive:true});addEventListener('resize',up);up();
  }
})();
