/* +Sustentable — landing (massustentable.cl). JS vainilla, sin dependencias. */

/* Logo del header: volver arriba con scroll suave (antes era un onclick inline) */
(function(){
  var brand = document.getElementById('brandLink');
  if(!brand) return;
  brand.addEventListener('click', function(e){
    e.preventDefault();
    window.scrollTo({top:0, behavior:'smooth'});
  });
})();

/* Slider de banners: flechas, dots, autoplay cada 7 s y alto adaptable en mobile */
(function(){
  var slider = document.querySelector('.slider');
  var track = document.getElementById('sliderTrack');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot'));
  var prevBtn = document.getElementById('prevArrow');
  var nextBtn = document.getElementById('nextArrow');
  if(!slider || !track || !dots.length) return;
  var idx = 0, timer = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mq = window.matchMedia('(max-width:860px)');

  function syncHeight(){
    if(mq.matches){
      var active = track.children[idx];
      if(active){
        var inner = active.querySelector('.card-inner');
        var h = inner ? inner.offsetHeight : active.offsetHeight;
        slider.style.height = h + 'px';
      }
    } else {
      slider.style.height = '';
    }
  }
  function goTo(i){
    idx = (i + dots.length) % dots.length;
    track.style.transform = 'translateX(-' + (idx * 100) + '%)';
    dots.forEach(function(d, j){ d.classList.toggle('active', j === idx); });
    syncHeight();
  }
  function autoplay(){
    if(reduceMotion) return;
    timer = setInterval(function(){ goTo(idx + 1); }, 7000);
  }
  function resetAutoplay(){ clearInterval(timer); autoplay(); }

  dots.forEach(function(d, i){
    d.addEventListener('click', function(){ goTo(i); resetAutoplay(); });
  });
  if(prevBtn) prevBtn.addEventListener('click', function(){ goTo(idx - 1); resetAutoplay(); });
  if(nextBtn) nextBtn.addEventListener('click', function(){ goTo(idx + 1); resetAutoplay(); });
  /* El modal del video pausa el carrusel mientras está abierto */
  document.addEventListener('videomodal:open', function(){ clearInterval(timer); });
  document.addEventListener('videomodal:close', resetAutoplay);
  window.addEventListener('resize', syncHeight);
  window.addEventListener('load', syncHeight);
  syncHeight();
  autoplay();
})();

/* Modal del video "Cómo funciona": abre desde el botón play y el link "Ver video" */
(function(){
  var modal = document.getElementById('videoModal');
  var player = document.getElementById('videoPlayer');
  if(!modal || !player) return;
  var lastFocus = null;

  function open(e){
    if(e) e.preventDefault();
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.dispatchEvent(new Event('videomodal:open'));
    modal.querySelector('.video-modal-close').focus();
    var p = player.play();
    if(p && p.catch) p.catch(function(){}); /* si el navegador bloquea el autoplay, queda con controles */
  }
  function close(){
    if(modal.hidden) return;
    player.pause();
    modal.hidden = true;
    document.body.style.overflow = '';
    document.dispatchEvent(new Event('videomodal:close'));
    if(lastFocus && lastFocus.focus) lastFocus.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-video-open]'), function(el){
    el.addEventListener('click', open);
  });
  Array.prototype.forEach.call(modal.querySelectorAll('[data-video-close]'), function(el){
    el.addEventListener('click', close);
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') close(); });
})();
