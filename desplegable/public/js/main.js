document.addEventListener('DOMContentLoaded', function() {
  // Oculta los botones al cargar
  document.getElementById('iso-btns').style.display = 'none';
  document.getElementById('iso9001-options').style.display = 'none';

  // Login handler
  document.getElementById('login-form').onsubmit = function(e) {
    e.preventDefault();
    document.getElementById('login-modal').style.display = 'none';
    // Quita el blur y habilita los eventos
    var mainContent = document.getElementById('main-content-blur');
    mainContent.style.filter = 'none';
    mainContent.style.pointerEvents = 'auto';
    document.getElementById('login-error').style.display = 'none';
    // Mostrar los botones ISO
    document.getElementById('iso-btns').style.display = 'block';
  };

  // Mostrar los botones de ISO 9001 al hacer click
  document.getElementById('btn-iso9001').onclick = function() {
    document.getElementById('iso-btns').style.display = 'none';
    document.getElementById('iso9001-options').style.display = 'block';
  };
});