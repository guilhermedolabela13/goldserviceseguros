// Formulários do site: guarda a origem (UTM), envia por e-mail via Web3Forms e, se o envio falhar
// (ou a chave ainda não estiver configurada), abre o WhatsApp da Gold com os mesmos dados.
(function () {
  var WEB3FORMS_KEY = ''; // chave de acesso do Web3Forms (e-mail de destino: victor@goldseguros.com.br)
  var WHATS = '5531989907238';
  var p = new URLSearchParams(location.search);
  var utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(function (k) { return p.get(k); }).filter(Boolean).join(' / ');
  try { if (utm) sessionStorage.setItem('gold_utm', utm); else utm = sessionStorage.getItem('gold_utm') || ''; } catch (e) {}
  document.querySelectorAll('input[name="origem"]').forEach(function (el) { el.value = utm || 'acesso direto'; });
  var ROT = { nome: 'Nome', susep: 'SUSEP', email: 'E-mail', telefone: 'Telefone', 'cidade-estado': 'Cidade/UF', mensagem: 'Mensagem', origem: 'Origem' };
  document.querySelectorAll('form[data-envio]').forEach(function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var hp = form.querySelector('[name="botcheck"]'); if (hp && hp.checked) return;
      var dados = {}; new FormData(form).forEach(function (v, k) { dados[k] = v; });
      var btn = form.querySelector('button[type="submit"]'); if (btn) { btn.disabled = true; btn.style.opacity = '.6'; }
      var whats = function () {
        var l = [form.dataset.envio === 'cadastro' ? 'Quero ser corretor parceiro da Gold.' : 'Olá, vim pelo site da Gold.', ''];
        Object.keys(ROT).forEach(function (k) { if (dados[k]) l.push(ROT[k] + ': ' + dados[k]); });
        location.href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(l.join('\n'));
      };
      if (!WEB3FORMS_KEY) return whats();
      var corpo = { access_key: WEB3FORMS_KEY, subject: dados._subject, from_name: 'Site Gold Service Seguros', botcheck: '' };
      Object.keys(ROT).forEach(function (k) { corpo[ROT[k]] = dados[k] || ''; });
      if (dados.email) corpo.replyto = dados.email;
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(corpo) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j || j.success !== true) throw j; location.href = '/obrigado.html'; })
        .catch(whats);
    });
  });
})();
