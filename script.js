// year
document.getElementById('yr').textContent = new Date().getFullYear();

// nav scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 24);
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

// reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, {threshold:0.15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// parallax
const par = document.getElementById('parallax');
if (par){
  const onP = () => {
    const r = par.getBoundingClientRect();
    const ratio = Math.max(-1, Math.min(1, 1 - r.top / window.innerHeight));
    par.style.transform = `translate3d(0, ${ratio * -40}px, 0) scale(1.08)`;
  };
  window.addEventListener('scroll', onP, {passive:true});
  onP();
}
