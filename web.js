{
  // El formulario solo abre WhatsApp con el mensaje escrito; no guarda ni envía nada a la web.
  const f = document.getElementById('demande');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const [hola, trabajos, lugar, proyecto] = JSON.parse(f.dataset.m);
    const t = [...f.querySelectorAll('input[name=travaux]:checked')].map(i => i.value).join(', ');
    const l = document.getElementById('lieu').value.trim(), p = document.getElementById('projet').value.trim();
    const msg = [hola, t && `${trabajos} : ${t}`, l && `${lugar} : ${l}`, p && `${proyecto} : ${p}`].filter(Boolean).join('\n');
    window.open(`https://wa.me/${f.dataset.num}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}
