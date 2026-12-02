(function(){
  var b=document.querySelector('.burger'),n=document.getElementById('menu');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  document.getElementById('year').textContent=new Date().getFullYear();
  if(/[?&]sent=1/.test(location.search)){document.getElementById('thanks').hidden=false}
})();
