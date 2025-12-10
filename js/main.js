// Basic UI: menu toggle, smooth scroll, reveal-on-scroll, footer year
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

  // reveal on scroll using IntersectionObserver
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!prefersReduce){
    const io = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('is-visible');
      });
    }, {threshold: 0.12});
    document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('[data-animate]').forEach(el => el.classList.add('is-visible'));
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
})();