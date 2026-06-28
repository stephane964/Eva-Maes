// NAV SCROLL
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scr', window.scrollY > 60);
}, {passive:true});

// BURGER MENU
const burger = document.getElementById('burger');
const drawer = document.getElementById('drawer');
burger.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  burger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
document.querySelectorAll('.drawer-link').forEach(l => {
  l.addEventListener('click', () => {
    drawer.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if(!t) return;
    e.preventDefault();
    window.scrollTo({top: t.offsetTop - nav.offsetHeight - 8, behavior:'smooth'});
  });
});

// SCROLL REVEAL
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if(en.isIntersecting){
      const sibs = [...en.target.parentElement.querySelectorAll('.rev')];
      setTimeout(() => en.target.classList.add('on'), Math.min(sibs.indexOf(en.target)*80, 400));
      obs.unobserve(en.target);
    }
  });
}, {threshold:.1, rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.rev').forEach(el => obs.observe(el));

// LIGHTBOX
let lbImgs = [...document.querySelectorAll('.gal-item img')];
let lbIdx = 0;

function openLb(item){
  const img = item.querySelector('img');
  lbIdx = lbImgs.findIndex(i => i.src === img.src);
  document.getElementById('lb-img').src = img.src;
  document.getElementById('lb').classList.add('on');
  document.getElementById('lb-bg').classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeLb(){
  document.getElementById('lb').classList.remove('on');
  document.getElementById('lb-bg').classList.remove('on');
  document.body.style.overflow = '';
}
function nextLb(){
  lbIdx = (lbIdx+1) % lbImgs.length;
  document.getElementById('lb-img').src = lbImgs[lbIdx].src;
}
function prevLb(){
  lbIdx = (lbIdx-1+lbImgs.length) % lbImgs.length;
  document.getElementById('lb-img').src = lbImgs[lbIdx].src;
}
document.addEventListener('keydown', e => {
  if(!document.getElementById('lb').classList.contains('on')) return;
  if(e.key==='Escape') closeLb();
  if(e.key==='ArrowRight') nextLb();
  if(e.key==='ArrowLeft') prevLb();
});

// FORMULAIRE EMAILJS
const EJ_KEY = 'CEopeyh3gQJCDp0mS';
const EJ_SVC = 'service_6rzeztt';
const EJ_TPL = 'template_ws9tmgu';
if(typeof emailjs !== 'undefined' && EJ_KEY !== 'VOTRE_PUBLIC_KEY'){
  emailjs.init({publicKey: EJ_KEY});
}

document.getElementById('cform').addEventListener('submit', async e => {
  e.preventDefault();
  const btn  = document.getElementById('sbtn');
  const fb   = document.getElementById('ffb');
  const name = document.getElementById('f-name').value.trim();
  const mail = document.getElementById('f-email').value.trim();
  const msg  = document.getElementById('f-msg').value.trim();
  fb.className = 'ffb';
  fb.textContent = '';
  if(!name || !mail || !msg){
    fb.classList.add('err');
    fb.textContent = 'Veuillez remplir tous les champs.';
    return;
  }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)){
    fb.classList.add('err');
    fb.textContent = 'Email invalide.';
    return;
  }
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Envoi…';
  try {
    if(typeof emailjs !== 'undefined' && EJ_KEY !== 'VOTRE_PUBLIC_KEY'){
      await emailjs.send(EJ_SVC, EJ_TPL, {
        name, email: mail,
        subject: document.getElementById('f-sub').value,
        message: msg
      });
    } else {
      await new Promise(r => setTimeout(r, 1100));
    }
    fb.classList.add('ok');
    fb.textContent = '✓ Message envoyé !';
    e.target.reset();
  } catch(err) {
    fb.classList.add('err');
    fb.textContent = 'Erreur. Contactez-moi sur WhatsApp.';
  } finally {
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Envoyer le message';
  }
});