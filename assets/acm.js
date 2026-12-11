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
    // Tavola A / B
    var tavBtns = root.querySelectorAll('[data-acm-tav]');
    tavBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-acm-tav');
        tavBtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        root.querySelectorAll('[data-acm-tavola]').forEach(function (el) {
          el.hidden = el.getAttribute('data-acm-tavola') !== t;
        });
      });
    });

    // Formato: prezzo, misura, etichetta, anteprima tavola/cartolina
    var radios = root.querySelectorAll('input[type="radio"][name="id"]');
    var prezzo = root.querySelector('[data-acm-prezzo]');
    var misura = root.querySelector('[data-acm-misura]');
    var label = root.querySelector('[data-acm-label]');
    function aggiorna(r) {
      if (prezzo) prezzo.textContent = r.dataset.prezzo;
      if (misura && r.dataset.misura) misura.textContent = r.dataset.misura;
      if (label) label.textContent = r.dataset.label;
      var cart = r.dataset.cartolina === 'true';
      root.querySelectorAll('[data-acm-anteprima]').forEach(function (el) {
        el.hidden = (el.getAttribute('data-acm-anteprima') === 'cartolina') !== cart;
      });
      if (window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('variant', r.value);
        window.history.replaceState({}, '', url.toString());
      }
    }
    radios.forEach(function (r) {
      r.addEventListener('change', function () { if (r.checked) aggiorna(r); });
    });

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
