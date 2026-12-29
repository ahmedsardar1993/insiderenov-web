{
  // El formulario solo prepara un mensaje de WhatsApp o un correo; no guarda ni envía nada a la web.
  const f = document.getElementById('demande');
  const v = id => document.getElementById(id).value.trim();
  f.addEventListener('submit', e => {
    e.preventDefault();
    const [hola, trabajos, lugar, proyecto, nombre, telefono] = JSON.parse(f.dataset.m);
    const t = [...f.querySelectorAll('input[name=travaux]:checked')].map(i => i.value).join(', ');
    const msg = [hola, ...[[nombre, v('nom')], [telefono, v('tel')], [trabajos, t], [lugar, v('lieu')], [proyecto, v('projet')]].filter(x => x[1]).map(x => x.join(' : '))].join('\n');
    if (e.submitter?.value === 'mail') location.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent('Inside Renov : ' + (t || v('nom')))}&body=${encodeURIComponent(msg.replaceAll('\n', '\r\n'))}`;
    else window.open(`https://wa.me/${f.dataset.num}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}
