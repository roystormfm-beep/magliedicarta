/* Archivio Calcio Minore · comportamenti minimi del tema.
   Tutto funziona anche senza JavaScript: qui si aggiorna solo l'interfaccia. */
(function () {
  'use strict';

  // Menu mobile
  document.querySelectorAll('[data-acm-menu]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  });

  // Scheda prodotto
  document.querySelectorAll('[data-acm-prodotto]').forEach(function (root) {
    // La variante scelta comanda foto, prezzo, misura ed etichetta.
    var radios = root.querySelectorAll('input[type="radio"][name="id"]');
    var tavBtns = root.querySelectorAll('[data-acm-tav]');
    var panes = root.querySelectorAll('[data-acm-pane]');
    var prezzo = root.querySelector('[data-acm-prezzo]');
    var confronto = root.querySelector('[data-acm-confronto]');
    var misura = root.querySelector('[data-acm-misura]');
    var piazza = root.querySelector('[data-acm-piazza]');
    var label = root.querySelector('[data-acm-label]');

    function mostra(pane) {
      var esiste = Array.prototype.some.call(panes, function (el) { return el.getAttribute('data-acm-pane') === pane; });
      if (!esiste) return;
      panes.forEach(function (el) { el.hidden = el.getAttribute('data-acm-pane') !== pane; });
      tavBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-acm-tav') === pane)); });
    }

    function aggiorna(r) {
      if (prezzo) prezzo.textContent = r.dataset.prezzo;
      if (confronto) {
        confronto.hidden = !r.dataset.confronto;
        if (r.dataset.confronto) confronto.querySelector('s').textContent = r.dataset.confronto;
      }
      if (misura && r.dataset.misura) misura.textContent = r.dataset.misura;
      if (piazza && r.dataset.piazza) piazza.textContent = r.dataset.piazza;
      if (label) label.textContent = r.dataset.label;
      if (r.dataset.pane) mostra(r.dataset.pane);
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', r.value);
        window.history.replaceState({}, '', url.toString());
      }
    }
    radios.forEach(function (r) {
      r.addEventListener('change', function () { if (r.checked) aggiorna(r); });
    });
    // Tornando indietro il browser può ripristinare una scelta diversa da quella scritta nella pagina.
    window.addEventListener('pageshow', function () {
      var scelta = root.querySelector('input[type="radio"][name="id"]:checked');
      if (scelta && !scelta.defaultChecked) aggiorna(scelta);
    });

    // Pulsanti Tavola A / Tavola B / Dittico: scelgono la variante, nello stesso formato se esiste.
    tavBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-acm-tav');
        var attuale = root.querySelector('input[type="radio"][name="id"]:checked');
        var adatte = Array.prototype.filter.call(radios, function (r) { return r.dataset.pane === t && !r.disabled; });
        if (!adatte.length) { mostra(t); return; }
        if (attuale && attuale.dataset.pane === t) return;
        var scelta = adatte.filter(function (r) { return attuale && r.dataset.formato === attuale.dataset.formato; })[0] || adatte[0];
        scelta.checked = true;
        aggiorna(scelta);
      });
    });

    // Foto della galleria: si ingrandiscono in una finestra; senza <dialog> resta il collegamento al file.
    var zoom = root.querySelector('[data-acm-dialogo]');
    if (zoom && typeof zoom.showModal === 'function') {
      var zoomImg = zoom.querySelector('img');
      root.querySelectorAll('[data-acm-zoom]').forEach(function (a) {
        a.addEventListener('click', function (ev) {
          if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
          ev.preventDefault();
          var img = a.querySelector('img');
          zoomImg.src = a.href;
          zoomImg.alt = img ? img.alt : '';
          zoom.showModal();
        });
      });
      zoom.addEventListener('click', function () { zoom.close(); });
      zoom.addEventListener('close', function () { zoomImg.removeAttribute('src'); });
    }

    // Preferiti: solo nel browser del visitatore
    var KEY = 'acm-preferiti';
    function leggi() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
    function scrivi(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage non disponibile */ } }
    root.querySelectorAll('[data-acm-preferito]').forEach(function (b) {
      var h = b.getAttribute('data-acm-preferito');
      b.setAttribute('aria-pressed', String(leggi().indexOf(h) > -1));
      b.addEventListener('click', function () {
        var lista = leggi();
        var i = lista.indexOf(h);
        if (i > -1) lista.splice(i, 1); else lista.push(h);
        scrivi(lista);
        b.setAttribute('aria-pressed', String(i === -1));
      });
    });
  });
})();
