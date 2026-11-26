(function(){
var API='https://api.counterapi.dev/v1/catalystadsco-blog/';
function slugOf(h){var m=(h||'').match(/blog\/([^\/.?#]+)/);return m?m[1]:null}
function call(key,act){return fetch(API+key+(act?'/'+act:''),{mode:'cors'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){return typeof j.count==='number'?j.count:null}).catch(function(){return null})}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){}return null}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){}return null}
var EYE='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var HEART='<svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.7-8 11-8 11z"/></svg>';
function build(slug){
 var d=document.createElement('div');d.className='bstats';
 d.innerHTML='<span class="bs-v" hidden>'+EYE+'<b>0</b></span><button type="button" class="bs-l" hidden aria-label="Like this article">'+HEART+'<b>0</b></button>';
 var v=d.querySelector('.bs-v'),l=d.querySelector('.bs-l');
 var liked=ls('liked:'+slug)==='1';if(liked)l.classList.add('on');
 call('v-'+slug).then(function(n){if(n!==null){v.querySelector('b').textContent=n;v.hidden=false}});
 call('l-'+slug).then(function(n){if(n!==null){l.querySelector('b').textContent=n;l.hidden=false}});
 l.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();
  var on=!l.classList.contains('on');l.classList.toggle('on',on);ls('liked:'+slug,on?'1':'0');
  var b=l.querySelector('b'),c=parseInt(b.textContent,10)||0;b.textContent=Math.max(0,c+(on?1:-1));
  call('l-'+slug,on?'up':'down').then(function(n){if(n!==null)b.textContent=n})});
 return d}
function init(){
 var cards=document.querySelectorAll('.bl-card');
 if(cards.length){cards.forEach(function(c){var a=c.querySelector('h3 a');var s=slugOf(a&&a.getAttribute('href'));if(!s)return;
  var body=c.querySelector('.bl-body'),more=c.querySelector('.bl-more');body.insertBefore(build(s),more)})}
 var fb=document.querySelector('.bl-feat-body');if(fb){var fa=fb.querySelector('h2 a'),fs=slugOf(fa&&fa.getAttribute('href')),fm=fb.querySelector('.bl-more,.btn,a.bl-more')||fb.querySelector('p');if(fs&&fm)fm.parentNode.insertBefore(build(fs),fm.nextSibling)}
 var s=slugOf(location.pathname);var h=document.querySelector('.art h1,article h1,h1');
 if(s&&h&&!cards.length&&!fb){var d=build(s);h.parentNode.insertBefore(d,h.nextSibling);
  if(!ss('v:'+s)){ss('v:'+s,'1');call('v-'+s,'up').then(function(n){if(n!==null){var v=d.querySelector('.bs-v');v.querySelector('b').textContent=n;v.hidden=false}})}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
