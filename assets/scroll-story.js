(function(){
  var list=document.querySelector('#why .story-list');
  if(!list||!('IntersectionObserver' in window))return;
  var items=[].slice.call(list.querySelectorAll('.story-item'));
  function upd(){
    if(innerWidth<981){items.forEach(function(i){i.classList.add('on')});return}
    var mid=innerHeight*0.5,best=0,bd=1e9;
    items.forEach(function(it,i){var r=it.getBoundingClientRect(),c=r.top+r.height/2,d=Math.abs(c-mid);if(d<bd){bd=d;best=i}});
    items.forEach(function(it,i){it.classList.toggle('on',i===best)});
    var lr=list.getBoundingClientRect(),p=Math.min(1,Math.max(0,(mid-lr.top)/lr.height));
    list.style.setProperty('--p',p.toFixed(3));
  }
  var t=false;function sch(){if(!t){t=true;requestAnimationFrame(function(){t=false;upd()})}}
  addEventListener('scroll',sch,{passive:true});addEventListener('resize',sch);upd();
})();
