/* marketerr: registers the offline service worker and offers "Install app" where the browser allows it. */
(function () {
  if ('serviceWorker' in navigator && location.protocol !== 'file:' && !/^(\/admin|\/portal)/.test(location.pathname)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
  var ev = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); ev = e;
    var host = document.querySelector('.sf-bottom'); if (!host || document.getElementById('mkInstall')) return;
    var b = document.createElement('button'); b.id = 'mkInstall'; b.type = 'button'; b.textContent = 'Install app'; b.className = 'mk-calm-btn';
    b.addEventListener('click', function () { if (!ev) return; ev.prompt(); ev.userChoice.then(function () { ev = null; b.remove(); try { if (window.gtag) window.gtag('event', 'pwa_install_prompt'); } catch (x) {} }); });
    host.appendChild(b);
  });
  window.addEventListener('appinstalled', function () { var b = document.getElementById('mkInstall'); if (b) b.remove(); });
})();
