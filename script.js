/* O número profissional pode ser definido em #contact-phone quando estiver disponível. */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const phone = $('#contact-phone').textContent.trim().replace(/\D/g,'');
  const validPhone = /^\d{8,15}$/.test(phone);
  const choices = $$('.choice input');
  const business = $('#negocio');
  const bubble = $('#mensagem');
  const feedback = $('#feedback');
  const send = $('#send');
  const empty = $('#empty');
  const topics = {
    cartazes: 'os cartazes e folhetos digitais',
    site: 'a criação de um site para o meu negócio',
    visual: 'o site com os dois cartazes digitais',
    plataformas: 'as plataformas com uma área reservada',
    manutencao: 'a gestão e manutenção do meu site'
  };
  const list = new Intl.ListFormat('pt-PT', {type: 'conjunction'});
  const waUrl = (message='') => 'https://wa.me/' + phone + (message ? '?text=' + encodeURIComponent(message) : '');
  function update() {
    const selected = choices.filter(i => i.checked).map(i => topics[i.value]);
    const note = business.value.trim();
    const lines = ['Olá, Ângelo!'];
    if (note) lines.push(note);
    if (selected.length) lines.push('Gostava de saber mais sobre ' + list.format(selected) + '.');
    else if (!note) lines.push('Gostava de saber como me podes ajudar a divulgar o meu negócio.');
    lines.push('Quando podemos falar?');
    bubble.textContent = lines.join('\n');
    bubble.classList.remove('pulse');
    requestAnimationFrame(() => bubble.classList.add('pulse'));
    send.href = validPhone ? waUrl(bubble.textContent) : '#pedido';
    empty.href = validPhone ? waUrl() : '#pedido';
    feedback.textContent = '';
  }
  choices.forEach(c => c.addEventListener('change', update));
  business.addEventListener('input', update);
  $('#clear').addEventListener('click', () => { choices.forEach(c => c.checked=false);business.value='';update();choices[0].focus(); });
  $$('.select-service').forEach(l => l.addEventListener('click', () => {const c=choices.find(i=>i.value===l.dataset.service);if(c){c.checked=true;update();}}));
  if (validPhone) {
    $('#aviso').hidden = true;
    empty.hidden = false;
    send.lastChild.textContent = ' Abrir a mensagem no WhatsApp';
    $('.floating').setAttribute('aria-label','Contacta-me por WhatsApp');
    $('.wa').forEach(a => { a.href = waUrl(); a.target='_blank'; a.rel='noopener noreferrer'; });
    [send,empty].forEach(a=>{a.target='_blank';a.rel='noopener noreferrer';});
  } else {
    send.addEventListener('click', async e => {
      e.preventDefault();
      try { await navigator.clipboard.writeText(bubble.textContent);feedback.textContent='A mensagem foi copiada.'; }
      catch { const sel=window.getSelection();const range=document.createRange();range.selectNodeContents(bubble);sel.removeAllRanges();sel.addRange(range);feedback.textContent='A mensagem está selecionada. Escolhe «Copiar» no menu do teu dispositivo.'; }
    });
  }
  update();
  // Navegação, progresso e movimento.
  const menu=$('#menu'), menuToggle=$('.menu-toggle');
  function closeMenu(){menu.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Abrir menu');}
  menuToggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');});
  $$('#menu a').forEach(a=>a.addEventListener('click',closeMenu));
  window.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  const updateScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;$('.progress').style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';$('.header').classList.toggle('scrolled',window.scrollY>8);};
  window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
  const motion=$('.motion');motion.addEventListener('click',()=>{const paused=$('.hero').classList.toggle('paused');motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Retomar a animação':'Parar a animação';});
  const reveals=$$('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {const observer=new IntersectionObserver(entries=>{document.documentElement.classList.add('js-anim');entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:.08});
    reveals.forEach((el,i)=>{el.style.setProperty('--delay',(i%3)*55+'ms');observer.observe(el);});
    } catch {document.documentElement.classList.remove('js-anim');}
  }
  // O diálogo nativo mantém o foco dentro da modal e trata Escape.
  const dialog=$('#cert-dialog');let lastFocus;
  function showCert(e){lastFocus=e.currentTarget;if(typeof dialog.showModal==='function'){dialog.showModal();$('.close').focus();}else window.open('assets/Certificado%20Anthropic.png','_blank','noopener');}
  $$('.cert-image,.cert-open').forEach(b=>b.addEventListener('click',showCert));
  $('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>lastFocus?.focus());
})();
