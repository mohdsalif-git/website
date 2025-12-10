// ...existing code...
(function(){
  const filters = document.querySelectorAll('.filter');
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const grid = document.getElementById('projectsGrid');

  filters.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      filters.forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const tag = btn.dataset.filter;
      cards.forEach(c=>{
        const tags = (c.dataset.tags || '').split(' ');
        const show = tag === '*' || tags.includes(tag);
        // animate hide/show using WAAPI if available
        try {
          if(!show){
            c.animate([{opacity:1, transform:'translateY(0)'},{opacity:0, transform:'translateY(10px)'}], {duration:220, easing:'ease'}).onfinish = ()=> c.style.display = 'none';
          } else {
            c.style.display = '';
            c.animate([{opacity:0, transform:'translateY(8px)'},{opacity:1, transform:'translateY(0)'}], {duration:280, easing:'cubic-bezier(.2,.9,.3,1)'});
          }
        } catch(e){
          c.style.display = show ? '' : 'none';
        }
        if(show) c.classList.add('is-visible');
      });
    });
  });

  // modal
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const closeBtn = modal.querySelector('.modal-close');

  function openModal(title, meta){
    modalContent.innerHTML = `<h3 style="margin-top:0">${title}</h3><p class="meta">${meta}</p><p style="color:var(--muted)">Project details and case study go here. Replace with real content.</p>`;
    modal.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    // focus trap hint
    closeBtn?.focus();
    // subtle modal panel animation handled by CSS, but ensure accessible announce
  }
  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    modalContent.innerHTML = '';
  }

  cards.forEach(card=>{
    card.addEventListener('click', ()=>{
      openModal(card.querySelector('h3').textContent, card.querySelector('.meta').textContent);
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e=> { if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', e=> { if(e.key === 'Escape') closeModal(); });

})();