(function(){
  var nav=document.querySelector('.emkx-nav'); if(!nav) return;
  function on(){ nav.classList.toggle('is-scrolled', window.scrollY>40); }
  on(); window.addEventListener('scroll', on, {passive:true});
  var b=nav.querySelector('.emkx-nav__burger'), m=document.querySelector('.emkx-mm');
  if(b&&m){
    function set(o){ m.classList.toggle('is-open',o); b.classList.toggle('is-open',o); b.setAttribute('aria-expanded',o?'true':'false');
      b.setAttribute('aria-label',o?'Stäng meny':'Öppna meny'); m.setAttribute('aria-hidden',o?'false':'true'); document.body.style.overflow=o?'hidden':''; }
    b.addEventListener('click', function(){ set(!m.classList.contains('is-open')); });
    m.addEventListener('click', function(e){ if(e.target.tagName==='A') set(false); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') set(false); });
  }
  var y=document.querySelectorAll('.emkx-year'); for(var i=0;i<y.length;i++) y[i].textContent=new Date().getFullYear();
})();
