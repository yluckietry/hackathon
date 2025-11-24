// script.js — controles de sidebar, reveals, contadores e rolagem
 
const sidebar = document.getElementById('sidebar');
const openSidebarBtn = document.getElementById('openSidebar');
const closeSidebarBtn = document.getElementById('closeSidebar');
const overlay = document.getElementById('overlay');

// safe add listener
function safeAddListener(el, evt, fn){
  if(el) el.addEventListener(evt, fn);
}

// Abre a sidebar (mobile)
function openSidebar(){
  sidebar.classList.remove('closed');
  sidebar.classList.add('open');
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
}

// Fecha a sidebar
function closeSidebar(){
  sidebar.classList.remove('open');
  sidebar.classList.add('closed');
  overlay.classList.remove('active');
  overlay.setAttribute('aria-hidden', 'true');
}

safeAddListener(openSidebarBtn, 'click', (e)=>{
  e.preventDefault();
  openSidebar();
});

safeAddListener(closeSidebarBtn, 'click', (e)=>{
  e.preventDefault();
  closeSidebar();
});

safeAddListener(overlay, 'click', (e)=>{
  closeSidebar();
});

// Close sidebar on Escape key
window.addEventListener('keydown', (e)=>{
  if(e.key === "Escape"){
    closeSidebar();
  }
});

// Close overlay on resize to large screens (UX safety)
window.addEventListener('resize', ()=>{
  if(window.innerWidth > 920){
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    // keep sidebar open on desktop by removing "closed" (optional)
    sidebar.classList.remove('closed');
  } else {
    // ensure mobile starts closed
    sidebar.classList.add('closed');
  }
});

// Scroll helper (global)
window.scrollToSection = function(sectionId){
  const el = document.getElementById(sectionId);
  if(!el) return;
  el.scrollIntoView({behavior:'smooth', block:'start'});
  // fechar sidebar após navegação
  closeSidebar();
};

// IntersectionObserver reveal animations
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
},{threshold:0.12});
reveals.forEach(r => observer.observe(r));

// Contadores animados
const counters = document.querySelectorAll('.stat-number');
counters.forEach(el=>{
  const target = +el.dataset.target || 0;
  let start = 0;
  const duration = 1000;
  let startTime = null;
  function step(timestamp){
    if(!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(progress * target);
    // formatação final
    if(target === 3){
      el.textContent = Math.ceil(progress * target) + 'x';
    } else {
      el.textContent = Math.floor(progress * target) + (target >= 10 ? '%' : '');
    }
    if(progress < 1) requestAnimationFrame(step);
    else {
      if(target === 3) el.textContent = '3x';
      else el.textContent = (target >= 10 ? target + '%' : target);
    }
  }
  // só animar quando visível
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        requestAnimationFrame(step);
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.25});
  io.observe(el);
});

// Initialize state on load
window.addEventListener('load', ()=>{
  if(window.innerWidth <= 920){
    sidebar.classList.add('closed');
  } else {
    sidebar.classList.remove('closed');
  }
});