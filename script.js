(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('menu');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  var pl=document.getElementById('player');
  if(pl){pl.querySelector('.play').addEventListener('click',function(){
    var f=document.createElement('iframe');f.src=pl.getAttribute('data-src');
    f.title='Shredy live at house//minimal, full mix (his set is the first 1 hr 15 min)';
    f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.referrerPolicy='strict-origin-when-cross-origin';f.allowFullscreen=true;
    pl.innerHTML='';pl.appendChild(f);});}
  document.getElementById('year').textContent=new Date().getFullYear();
  if(/[?&]sent=1/.test(location.search)){document.getElementById('thanks').hidden=false}
})();
