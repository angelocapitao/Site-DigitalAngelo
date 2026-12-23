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
  const copy = $('#copy');
  const clear = $('#clear');
  const waUrl = (message = '') => 'https://wa.me/' + phone + (message ? '?text=' + encodeURIComponent(message) : '');

  function compose(selected, note) {
    const lines = ['Olá, Ângelo!'];
    if (note) lines.push(note);
    if (selected.has('site') && selected.has('visual')) {
      lines.push('Queria comparar o preço do site com e sem os dois cartazes digitais.');
    } else if (selected.has('visual')) {
      lines.push('Queria saber quanto custa o site com os dois cartazes digitais.');
    } else if (selected.has('site')) {
      lines.push('Gostava de criar um site para o meu negócio.');
    }
    if (selected.has('cartazes')) {
      lines.push(selected.has('visual')
        ? 'Também queria conhecer as opções para cartazes e folhetos em separado.'
        : 'Queria saber mais sobre os cartazes e os folhetos digitais.');
    }
    if (selected.has('plataformas')) lines.push('Interessa-me ter uma área reservada para os meus clientes.');
    if (selected.has('manutencao')) lines.push('Podes explicar-me o que inclui a manutenção do site?');
    if (!selected.size && !note) lines.push('Gostava de falar contigo sobre o meu negócio.');
    if (!lines.at(-1).endsWith('?')) lines.push('Quando tens disponibilidade?');
    return lines.join('\n');
  }

  function update() {
    const selected = new Set(choices.filter(c => c.checked).map(c => c.value));
    const message = compose(selected, business.value.trim());
    bubble.textContent = message;
    if (validPhone) send.href = waUrl(message);
    feedback.textContent = '';
  }
  choices.forEach(c => c.addEventListener('change', update));
  business.addEventListener('input', update);
  clear.hidden = false;
  clear.addEventListener('click', () => {
    choices.forEach(c => c.checked = false);
    business.value = '';
    update();
    choices[0].focus();
    feedback.textContent = 'Podes começar uma nova mensagem.';
  });
  $$('.select-service').forEach(link => link.addEventListener('click', () => {
    const choice = choices.find(c => c.value === link.dataset.service);
    if (choice) {
      choice.checked = true;
      update();
      feedback.textContent = 'Incluí «' + choice.nextElementSibling.textContent + '» na mensagem.';
    }
  }));
  if (validPhone) {
    $('#aviso').textContent = 'Podes escrever só a tua pergunta. Antes de enviares a mensagem, ainda podes alterá-la no WhatsApp.';
    $$('.wa').forEach(link => {
      link.href = waUrl();
      if (!link.classList.contains('floating')) link.textContent = 'Vamos falar por WhatsApp?';
    });
    empty.href = waUrl();
    [...$$('.wa'), send, empty].forEach(link => {
      link.hidden = false;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  } else {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(bubble.textContent);
        feedback.textContent = 'Mensagem copiada. Podes colá-la nas tuas notas.';
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(bubble);
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent = 'Selecionei o texto. Escolhe «Copiar» no menu do teu dispositivo.';
      }
    });
  }
  update();

  const menu = $('#menu');
  const toggle = $('.menu-toggle');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target) && menu.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!menu.contains(event.target) && event.target !== toggle) setMenu(false);
  });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  const progress = $('.progress');
  const header = $('.header');
  function updateScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const fraction = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    progress.style.transform = 'scaleX(' + fraction + ')';
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', updateScroll, {passive: true});
  window.addEventListener('resize', updateScroll);
  updateScroll();
  const motion = $('.motion');
  motion.addEventListener('click', () => {
    const paused = $('.hero').classList.toggle('paused');
    motion.textContent = paused ? 'Retomar a animação' : 'Parar a animação';
  });
  // O diálogo nativo mantém o foco dentro da modal e trata Escape.
  const dialog=$('#cert-dialog');let lastFocus;
  function showCert(e){lastFocus=e.currentTarget;if(typeof dialog.showModal==='function'){dialog.showModal();$('.close').focus();}else window.open('assets/Certificado%20Anthropic.png','_blank','noopener');}
  $('.cert-open').addEventListener('click',showCert);
  $('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>lastFocus?.focus());
})();
