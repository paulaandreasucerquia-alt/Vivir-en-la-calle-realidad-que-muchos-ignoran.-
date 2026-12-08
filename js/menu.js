// ---------- Menú desplegable en celular ----------
const boton = document.querySelector('.boton-menu');
const menu = document.getElementById('menu');

function cerrarMenu() {
  menu.classList.remove('abierto');
  boton.setAttribute('aria-expanded', 'false');
  boton.textContent = 'Menú';
}

if (boton && menu) {
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
    boton.textContent = abierto ? 'Cerrar' : 'Menú';
  });
  // Se cierra con la tecla Esc o al tocar fuera del menú
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { cerrarMenu(); boton.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (menu.classList.contains('abierto') && !menu.contains(e.target) && !boton.contains(e.target)) cerrarMenu();
  });
  // Si la pantalla se agranda, se deja el menú en su estado normal
  window.matchMedia('(min-width: 1061px)').addEventListener('change', (e) => { if (e.matches) cerrarMenu(); });
}

// ---------- Formulario "Escríbenos" ----------
// GitHub Pages no envía correos: el formulario abre la aplicación de correo con el mensaje listo.
const form = document.getElementById('form-contacto');

function armarEnlaceCorreo(destino, nombre, correo, mensaje) {
  const asunto = 'Reportaje "Vivir en la calle" — mensaje de ' + nombre;
  const cuerpo = mensaje + '\n\n— ' + nombre + (correo ? ' (' + correo + ')' : '');
  return 'mailto:' + destino + '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
}

if (form) {
  const estado = document.getElementById('estado-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    window.location.href = armarEnlaceCorreo(
      form.dataset.destino,
      form.nombre.value.trim(),
      form.correo.value.trim(),
      form.mensaje.value.trim()
    );
    estado.textContent = 'Se abrió tu aplicación de correo con el mensaje listo. Si no se abrió, copia el correo de abajo y escríbenos desde tu cuenta.';
  });
}

// Botón "Copiar correo"
const copiar = document.getElementById('copiar-correo');
if (copiar) {
  copiar.addEventListener('click', async () => {
    const correo = copiar.dataset.correo;
    try {
      await navigator.clipboard.writeText(correo);
      copiar.textContent = '¡Copiado!';
    } catch {
      copiar.textContent = correo; // si el navegador no deja copiar, al menos se muestra
    }
    setTimeout(() => { copiar.textContent = 'Copiar correo'; }, 2500);
  });
}
