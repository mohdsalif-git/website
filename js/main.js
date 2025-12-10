// ...existing code...
(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  navToggle?.addEventListener('click', ()=> navList.classList.toggle('open'));

  // smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); navList.classList.remove('open'); }
    });
  });

  // reveal on scroll using IntersectionObserver with stagger support
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animEls = Array.from(document.querySelectorAll('[data-animate]'));
  if(!prefersReduce){
    const io = new IntersectionObserver((entries, obs)=>{
      entries.forEach((entry)=>{
        if(entry.isIntersecting){
          const el = entry.target;
          // if container with children, add stagger classes & set --i
          if(el.classList.contains('stagger')){
            Array.from(el.children).forEach((child, i)=>{ child.style.setProperty('--i', i); child.classList.add('is-visible'); });
          }
          el.classList.add('is-visible');
          obs.unobserve(el);
        }
      });
    }, {threshold: 0.12});
    animEls.forEach(el => io.observe(el));
  } else {
    animEls.forEach(el => el.classList.add('is-visible'));
  }

  // footer year
  document.getElementById('year').textContent = new Date().getFullYear();

  // simple contact form submit (no backend)
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn && (btn.textContent = 'Sent ✓');
    form.reset();
    setTimeout(()=> btn && (btn.textContent = 'Send'), 2200);
  });

  /* Preloader: hide after load or small timeout */
  const loader = document.getElementById('loader');
  window.addEventListener('load', ()=> {
    setTimeout(()=> loader?.setAttribute('aria-hidden','true'), 420);
  });
  setTimeout(()=> loader?.setAttribute('aria-hidden','true'), 2200); // fallback

  /* Parallax hero visual based on mouse */
  const hero = document.getElementById('heroVisual');
  if(hero && !prefersReduce){
    const tiles = hero.querySelectorAll('.tile');
    let raf = null;
    function onMove(e){
      const rect = hero.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top + rect.height/2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(()=>{
        hero.style.transform = `rotateY(${dx * 6}deg) rotateX(${-dy * 6}deg) translateZ(8px)`;
        tiles.forEach((t, idx)=>{
          const depth = (idx - 1.5) * 6;
          t.style.transform = `translate3d(${dx * depth}px, ${dy * depth}px, ${Math.abs(depth)}px)`;
        });
      });
    }
    window.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', ()=> { hero.style.transform = ''; tiles.forEach(t=> t.style.transform=''); });
  }

  /* Custom cursor */
  const cursor = document.getElementById('cursor');
  const cursorBlur = document.getElementById('cursorBlur');
  if(cursor && cursorBlur && !prefersReduce){
    let cx = 0, cy = 0, bx = 0, by = 0;
    window.addEventListener('mousemove', (e)=>{
      cx = e.clientX; cy = e.clientY;
      cursor.style.transform = `translate(${cx}px, ${cy}px)`;
      // smooth blur follow
      bx += (cx - bx) * 0.18; by += (cy - by) * 0.12;
      cursorBlur.style.transform = `translate(${bx}px, ${by}px)`;
    });
    // hover enlarge on interactive elements
    const hoverables = document.querySelectorAll('a, button, .project-card, .btn');
    hoverables.forEach(el=>{
      el.addEventListener('pointerenter', ()=> { cursor.classList.add('cursor--hover'); cursorBlur.classList.add('cursor-blur--hover'); });
      el.addEventListener('pointerleave', ()=> { cursor.classList.remove('cursor--hover'); cursorBlur.classList.remove('cursor-blur--hover'); });
    });
  }

  /* 3D tilt for project cards */
  const cards = Array.from(document.querySelectorAll('.project-card'));
  cards.forEach(card=>{
    card.setAttribute('data-tilt','true');
    let last = null;
    card.addEventListener('pointermove', (e)=>{
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 12;
      const rotateX = (py - 0.5) * -10;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
    });
    card.addEventListener('pointerleave', ()=> { card.style.transform = ''; });
  });

})();