// Formulários do site: guarda a origem (UTM), envia por e-mail via FormSubmit (AJAX) e, se o serviço
// de e-mail falhar, abre o WhatsApp da Gold com os mesmos dados, para nenhum cadastro se perder.
(function () {
  var WHATS = '5531989907238';
  var p = new URLSearchParams(location.search);
  var utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(function (k) { return p.get(k); }).filter(Boolean).join(' / ');
  try { if (utm) sessionStorage.setItem('gold_utm', utm); else utm = sessionStorage.getItem('gold_utm') || ''; } catch (e) {}
  document.querySelectorAll('input[name="origem"]').forEach(function (el) { el.value = utm || 'acesso direto'; });
  var ROT = { nome: 'Nome', susep: 'SUSEP', email: 'E-mail', telefone: 'Telefone', 'cidade-estado': 'Cidade/UF', mensagem: 'Mensagem', origem: 'Origem' };
  document.querySelectorAll('form[action^="https://formsubmit.co/"]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var hp = form.querySelector('[name="_honey"]'); if (hp && hp.value) return;
      var dados = {}; new FormData(form).forEach(function (v, k) { dados[k] = v; });
      var next = dados._next || '/obrigado.html';
      var btn = form.querySelector('button[type="submit"]'); if (btn) { btn.disabled = true; btn.style.opacity = '.6'; }
      var whats = function () {
        var l = [form.name === 'cadastro-corretor' ? 'Quero ser corretor parceiro da Gold.' : 'Olá, vim pelo site da Gold.', ''];
        Object.keys(ROT).forEach(function (k) { if (dados[k]) l.push(ROT[k] + ': ' + dados[k]); });
        location.href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(l.join('\n'));
      };
      fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(dados)
      }).then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
        .then(function (j) { if (!j || String(j.success) !== 'true') throw j; location.href = next; })
        .catch(whats);
    });
  });
})();
