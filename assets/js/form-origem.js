// Guarda a origem do acesso (UTM) e preenche o campo oculto "origem" dos formulários antes do envio.
(function () {
  var p = new URLSearchParams(location.search);
  var utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].map(function (k) { return p.get(k); }).filter(Boolean).join(' / ');
  try { if (utm) sessionStorage.setItem('gold_utm', utm); else utm = sessionStorage.getItem('gold_utm') || ''; } catch (e) {}
  document.querySelectorAll('input[name="origem"]').forEach(function (el) { el.value = utm || 'acesso direto'; });
})();
