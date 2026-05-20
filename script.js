// Minimal JS: mobile nav toggle, smooth scroll, theme toggle, reveal on scroll
document.addEventListener('DOMContentLoaded',function(){
  // nav toggle
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav ul');
  if(btn){btn.addEventListener('click',()=>{nav.classList.toggle('open')})}

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({behavior:'smooth',block:'start'});
        // close mobile
        nav && nav.classList.remove('open');
      }
    })
  })

  // theme toggle
  const themeBtn = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('theme');
  if(stored) root.setAttribute('data-theme',stored);
  themeBtn && themeBtn.addEventListener('click',()=>{
    const cur = root.getAttribute('data-theme');
    const next = cur === 'dark' ? '' : 'dark';
    if(next) root.setAttribute('data-theme',next); else root.removeAttribute('data-theme');
    localStorage.setItem('theme', next || 'light');
  })

  // reveal on scroll
  const reveals = document.querySelectorAll('.fade-up');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})
  },{threshold:0.12});
  reveals.forEach(r=>io.observe(r));
});

(function(){
  const projects = Array.from(document.querySelectorAll('.project'));
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lightbox-image');
  const lbCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');
  let currentIndex = -1;

  function openLightbox(index){
    const p = projects[index];
    if(!p) return;
    const src = p.dataset.full || p.querySelector('img')?.src;
    const title = p.querySelector('.title')?.textContent || '';
    const desc = p.querySelector('.desc')?.textContent || '';
    lbImage.src = src;
    lbImage.alt = title;
    lbCaption.textContent = title + (desc ? ' — ' + desc : '');
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
    currentIndex = index;
    // move focus to close button
    closeBtn && closeBtn.focus();
  }

  function closeLightbox(){
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    lbImage.src = '';
    currentIndex = -1;
  }

  function showPrev(){
    if(currentIndex<=0) return;
    openLightbox(currentIndex-1);
  }
  function showNext(){
    if(currentIndex<0 || currentIndex>=projects.length-1) return;
    openLightbox(currentIndex+1);
  }

  projects.forEach((p,i)=>{
    p.addEventListener('click',()=>openLightbox(i));
    p.addEventListener('keydown',e=>{if(e.key==='Enter' || e.key===' ') {e.preventDefault();openLightbox(i)}});
  });

  closeBtn && closeBtn.addEventListener('click',closeLightbox);
  prevBtn && prevBtn.addEventListener('click',showPrev);
  nextBtn && nextBtn.addEventListener('click',showNext);

  document.addEventListener('keydown',e=>{
    if(lightbox.getAttribute('aria-hidden')==='false'){
      if(e.key==='Escape') closeLightbox();
      if(e.key==='ArrowLeft') showPrev();
      if(e.key==='ArrowRight') showNext();
    }
  });

  // contact form basic validation + demo submit
  const form = document.getElementById('contact-form');
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      alert('Please complete all fields before sending.');
      return;
    }
    // demo success
    alert('Thanks ' + name + '! This is a demo. Configure backend to receive messages.');
    form.reset();
  });

  // download cv -> create a simple blob PDF download demo
  const dl = document.getElementById('download-cv');
  dl && dl.addEventListener('click', (e)=>{
    e.preventDefault();
    const blob = new Blob(["%PDF-1.4\n%Demo PDF for Sampanna Pandey\n"], {type:'application/pdf'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'Sampanna_Pandey_CV.pdf'; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  });
})();
