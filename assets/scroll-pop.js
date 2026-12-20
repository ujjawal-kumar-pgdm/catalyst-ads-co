(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  var de=document.documentElement,
      groups='.service-grid,.process-grid,.fit-grid,.ind-grid,.proof-grid,.hb-grid,.bl-grid,.story-list,.st-stats,.val-grid,.work-grid,.faq-list,.kr-g';
  var items=[];
  document.querySelectorAll(groups).forEach(function(g){
    [].slice.call(g.children).forEach(function(c,i){c.classList.add('sp');c.style.setProperty('--spd',(Math.min(i,7)*0.09)+'s');items.push(c)});
  });
  document.querySelectorAll('main .section-head>*').forEach(function(h,i){h.classList.add('sp','sp-head');h.style.setProperty('--spd',(i*0.1)+'s');items.push(h)});
  document.querySelectorAll('article h2,article figure,article blockquote,article .callout,main .faq-item:not(.sp)').forEach(function(h){if(h.closest('.sp'))return;h.classList.add('sp','sp-head');items.push(h)});
  document.querySelectorAll('.story-copy,.st-two>*:first-child').forEach(function(e){e.classList.add('sp','sp-left');items.push(e)});
  document.querySelectorAll('.story-list,.st-two>*:last-child').forEach(function(e){if(!e.classList.contains('sp')){e.classList.add('sp','sp-right');items.push(e)}});
  de.classList.add('pop-on');
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('sp-in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -8% 0px'});
  items.forEach(function(e){io.observe(e)});
  setTimeout(function(){items.forEach(function(e){e.classList.add('sp-in')})},9000);
  var bar=document.createElement('div');bar.id='scrollbar';document.body.appendChild(bar);
  var t=false;function up(){t=false;var m=de.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'}
  addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(up)}},{passive:true});up();
})();
