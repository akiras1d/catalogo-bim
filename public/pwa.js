(() => {
  'use strict';
  const install = document.getElementById('pwa-install');
  const status = document.getElementById('pwa-status');
  const dialog = document.getElementById('pwa-install-dialog');
  const help = document.getElementById('pwa-install-help');
  const note = document.getElementById('pwa-install-note');
  if (!install || !status || !dialog || !help || !note) return;
  const display = matchMedia('(display-mode: standalone)');
  let prompt = null;
  let installed = false;
  const standalone = () => display.matches || navigator.standalone === true;
  const syncButton = () => { install.hidden = installed || standalone(); };
  const setStatus = (message, state) => {
    status.textContent = message;
    status.dataset.state = state;
    status.hidden = false;
  };
  function showHelp() {
    if (location.protocol === 'file:' || !isSecureContext) {
      help.textContent = 'Para instalar, abra o endereço HTTPS do catálogo no navegador.';
      note.textContent = 'A instalação não está disponível ao abrir o HTML diretamente.';
    }
    if (!dialog.open) dialog.showModal();
  }
  syncButton();
  display.addEventListener?.('change', syncButton);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    prompt = event;
    syncButton();
  });
  window.addEventListener('appinstalled', () => {
    prompt = null;
    installed = true;
    syncButton();
  });
  install.addEventListener('click', async () => {
    if (installed || standalone()) return;
    if (!prompt) {
      showHelp();
      return;
    }
    const event = prompt;
    prompt = null;
    install.disabled = true;
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice?.outcome === 'accepted') installed = true;
    } catch {
      showHelp();
    } finally {
      install.disabled = false;
      syncButton();
    }
  });
  if (location.protocol === 'file:') return;
  if (!('serviceWorker' in navigator) || !isSecureContext) {
    setStatus('Instalação: abra o catálogo por HTTPS', 'error');
    return;
  }
  setStatus('Preparando uso offline…', 'loading');
  navigator.serviceWorker.register('./sw.js', {scope: './', updateViaCache: 'none'})
    .then(() => navigator.serviceWorker.ready)
    .then(() => setStatus('Disponível offline', 'ready'))
    .catch(() => setStatus('Cache offline indisponível', 'error'));
})();
