(function () {
  'use strict';
  var WA = 'https://wa.me/5585981848437';
  var doc = document.documentElement;
  doc.classList.add('js');

  // Cabeçalho: fundo ao rolar
  var hdr = document.querySelector('.hdr');
  function onScroll() { hdr.classList.toggle('on', window.scrollY > 10); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu mobile
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Entrada discreta ao rolar
  var els = document.querySelectorAll('.card, .proj, .steps li, .about > *, .contact > *, h2');
  els.forEach(function (el) { el.classList.add('rv'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (i) { if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Botão "Solicitar orçamento" já seleciona o tipo de solução
  var form = document.getElementById('form');
  document.querySelectorAll('[data-tipo]').forEach(function (a) {
    a.addEventListener('click', function () { form.elements.tipo.value = a.getAttribute('data-tipo'); });
  });

  // Formulário -> WhatsApp
  function setErr(field, msg) {
    field.setAttribute('aria-invalid', msg ? 'true' : 'false');
    var s = field.parentNode.querySelector('.err');
    if (s) s.textContent = msg;
  }
  var rules = {
    nome: 'Informe seu nome.',
    contato: 'Informe um e-mail ou telefone para contato.',
    tipo: 'Escolha o tipo de solução.',
    descricao: 'Descreva brevemente o que você precisa.'
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true, first = null;
    Object.keys(rules).forEach(function (k) {
      var bad = !f[k].value.trim();
      setErr(f[k], bad ? rules[k] : '');
      if (bad) { ok = false; first = first || f[k]; }
    });
    if (!ok) { first.focus(); return; }
    var msg = 'Olá! Vim pelo site da Omnia Solvere e gostaria de solicitar um projeto.\n\n' +
      'Nome: ' + f.nome.value.trim() + '\n' +
      'Empresa: ' + (f.empresa.value.trim() || 'Não informada') + '\n' +
      'Contato: ' + f.contato.value.trim() + '\n' +
      'Tipo de solução: ' + f.tipo.value + '\n' +
      'Descrição: ' + f.descricao.value.trim();
    window.open(WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
  form.addEventListener('input', function (e) { if (rules[e.target.name]) setErr(e.target, ''); });

  document.getElementById('ano').textContent = new Date().getFullYear();
})();
