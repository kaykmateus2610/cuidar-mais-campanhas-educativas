document.addEventListener('DOMContentLoaded',()=>{
  if(window.lucide) lucide.createIcons();
  const menuBtn=document.querySelector('.mobile-menu-toggle');
  const nav=document.querySelector('#nav-links');
  const body=document.body;
  const closeMenu=()=>{menuBtn?.classList.remove('is-open');nav?.classList.remove('is-open');body.classList.remove('menu-open');menuBtn?.setAttribute('aria-expanded','false');menuBtn?.setAttribute('aria-label','Abrir menu')};
  const openMenu=()=>{menuBtn?.classList.add('is-open');nav?.classList.add('is-open');body.classList.add('menu-open');menuBtn?.setAttribute('aria-expanded','true');menuBtn?.setAttribute('aria-label','Fechar menu')};
  menuBtn?.addEventListener('click',()=>menuBtn.getAttribute('aria-expanded')==='true'?closeMenu():openMenu());
  nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
  window.addEventListener('resize',()=>{if(window.innerWidth>780)closeMenu()});

  // Abas de serviços: teclado e clique.
  document.querySelectorAll('.service-tab').forEach(tab=>{
    const header=tab.querySelector('.tab-header');
    if(header){header.setAttribute('role','button');header.setAttribute('tabindex','0');header.setAttribute('aria-expanded',tab.classList.contains('active'))}
    const activate=()=>{
      document.querySelectorAll('.service-tab').forEach(other=>{
        other.classList.remove('active');
        const h=other.querySelector('.tab-header');h?.setAttribute('aria-expanded','false');
        const icon=other.querySelector('.tab-toggle i');if(icon)icon.setAttribute('data-lucide','plus');
      });
      tab.classList.add('active');header?.setAttribute('aria-expanded','true');
      const icon=tab.querySelector('.tab-toggle i');if(icon)icon.setAttribute('data-lucide','minus');
      if(window.lucide)lucide.createIcons();
    };
    header?.addEventListener('click',activate);
    header?.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}});
  });

  // Counters animate once when visible.
  const counters=document.querySelectorAll('.counter');
  const countUp=(el)=>{
    const target=Number(el.dataset.target||0),duration=1200,start=performance.now();
    const tick=now=>{const progress=Math.min((now-start)/duration,1);el.textContent=Math.round(target*(1-Math.pow(1-progress,3)));if(progress<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  };
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){countUp(entry.target);observer.unobserve(entry.target)}}),{threshold:.4});
    counters.forEach(el=>observer.observe(el));
  }else counters.forEach(countUp);

  // Motion with GSAP + ScrollTrigger; falls back gracefully if CDN is unavailable.
  if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-content',{opacity:0,y:28,duration:.75,ease:'power2.out'});
    gsap.from('.collage-card',{opacity:0,y:25,rotate:0,duration:.7,stagger:.12,ease:'power2.out',delay:.15});
    gsap.utils.toArray('.gs-reveal,.gs-reveal-right,.gs-stagger-item,.gs-metric').forEach(el=>{
      gsap.from(el,{opacity:0,y:22,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
    });
    gsap.utils.toArray('.sticker-pill').forEach((el,i)=>gsap.from(el,{scale:.85,opacity:0,duration:.45,delay:i*.07,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
  }
  // Validates local hash destinations, preserving a clear fallback instead of dead links.
  document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',()=>{
      const target=anchor.getAttribute('href');
      if(target&&target!=='#'&&!document.querySelector(target))console.warn('Destino de navegação não encontrado:',target);
    });
  });
});
