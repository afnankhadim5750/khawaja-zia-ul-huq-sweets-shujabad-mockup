(function(){
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  if(!location.hash) window.scrollTo(0,0);
  var btn=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-menu]');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var open=menu.hidden;
      menu.hidden=!open;
      btn.setAttribute('aria-expanded',String(open));
      btn.setAttribute('aria-label',open?'Close menu':'Open menu');
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){menu.hidden=true;btn.setAttribute('aria-expanded','false');});
    });
  }
  // scrollspy
  var links={};
  document.querySelectorAll('.main-nav a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a;});
  var spy=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting&&links[e.target.id]){
        Object.values(links).forEach(function(a){a.classList.remove('active');});
        links[e.target.id].classList.add('active');
      }
    });
  },{rootMargin:'-40% 0px -55% 0px'});
  Object.keys(links).forEach(function(id){var s=document.getElementById(id);if(s)spy.observe(s);});
  // reveal
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
    },{threshold:.08});
    document.querySelectorAll('.tile,.steps article,.why-grid article,.gallery button').forEach(function(el){
      el.classList.add('reveal');io.observe(el);
    });
  }
  // lightbox
  var lb=document.getElementById('lightbox');
  var lbImg=lb?lb.querySelector('img'):null;
  var lastFocus=null;
  function closeLb(){lb.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus();}
  document.querySelectorAll('[data-lightbox]').forEach(function(b){
    b.addEventListener('click',function(){
      var img=b.querySelector('img');
      lbImg.src=img.currentSrc||img.src;
      lbImg.alt=img.alt;
      lastFocus=b;
      lb.hidden=false;
      document.body.style.overflow='hidden';
      lb.querySelector('.lb-close').focus();
    });
  });
  if(lb){
    lb.querySelector('.lb-close').addEventListener('click',closeLb);
    lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb();});
  }
})();
