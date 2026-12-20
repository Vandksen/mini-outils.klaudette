/* Mini-outils devient Le Fil d'Ariane : chaque page de mini-outils.fr renvoie vers la même page
   sur fildariane.fr (même chemin, mêmes paramètres, même ancre : un lien de connexion reçu par
   e-mail reste valable).

   Les données gardées par le navigateur (dossiers enregistrés dans IndexedDB, réglages et session
   dans localStorage) sont attachées à l'adresse mini-outils.fr : fildariane.fr ne peut pas les lire.
   S'il y en a, la page propose de les transférer avant de partir : un clic ouvre
   fildariane.fr/reprise.html dans un nouvel onglet, qui reçoit les données par postMessage (origine
   vérifiée des deux côtés), les ajoute sans rien écraser, puis se ferme. Une fois le transfert
   fait (ou refusé), les visites suivantes partent directement.

   Ce script est chargé en tête de chaque page, avant tout le reste : la page reste masquée. */
(function () {
  "use strict";
  var CIBLE = "https://fildariane.fr";
  var DEJA = "fildariane-transfere";
  var destination = CIBLE + location.pathname + location.search + location.hash;
  var racine = document.documentElement;
  racine.style.visibility = "hidden";

  // Plus de mise en cache hors ligne ici : l'ancien service worker est retiré, et commun.js ne
  // doit pas en réinscrire un.
  if ("serviceWorker" in navigator) {
    try { navigator.serviceWorker.register = function () { return new Promise(function () {}); }; } catch (e) {}
    try { navigator.serviceWorker.getRegistrations().then(function (l) { l.forEach(function (r) { r.unregister(); }); }); } catch (e) {}
  }

  function part() { location.replace(destination); }

  var dejaFait = false;
  try { dejaFait = !!localStorage.getItem(DEJA); } catch (e) {}
  if (dejaFait) { part(); return; }

  // ---------- Relevé des données du poste ----------
  // localStorage est relevé tout de suite, avant que les scripts de la page n'y écrivent : un poste
  // qui n'a jamais ouvert Mini-outils part ainsi directement.
  var releve = local();
  function local() {
    var l = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k !== DEJA) l[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return l;
  }
  function fiches() {
    return new Promise(function (ok) {
      if (!window.indexedDB) { ok([]); return; }
      var d, fin = false;
      function rend(v) { if (!fin) { fin = true; ok(v); } }
      setTimeout(function () { rend([]); }, 4000);
      try { d = indexedDB.open("mini-outils"); } catch (e) { rend([]); return; }
      // Base absente : ne pas la créer pour rien (l'ouverture sans version en créerait une vide).
      d.onupgradeneeded = function () { try { d.transaction.abort(); } catch (e) {} };
      d.onerror = function () { rend([]); };
      d.onsuccess = function () {
        var db = d.result;
        if (!db.objectStoreNames.contains("fiches")) { db.close(); rend([]); return; }
        try {
          var r = db.transaction("fiches", "readonly").objectStore("fiches").getAll();
          r.onsuccess = function () { db.close(); rend(r.result || []); };
          r.onerror = function () { db.close(); rend([]); };
        } catch (e) { db.close(); rend([]); }
      };
    });
  }

  fiches().then(function (f) {
    var paquet = { format: "fildariane-transfert", version: 1, local: releve, fiches: f };
    var nbReglages = Object.keys(paquet.local).length;
    if (!nbReglages && !f.length) { part(); return; }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { ecran(paquet, nbReglages); });
    else ecran(paquet, nbReglages);
  });

  // ---------- Écran de transfert ----------
  function ecran(paquet, nbReglages) {
    var nbDossiers = {}, n = paquet.fiches.length;
    paquet.fiches.forEach(function (x) { nbDossiers[x.dossier] = 1; });
    var nbD = Object.keys(nbDossiers).length;
    var detail = n
      ? n + " enregistrement" + (n > 1 ? "s" : "") + " dans " + nbD + " dossier" + (nbD > 1 ? "s" : "") + ", et vos réglages"
      : "vos réglages (préférences, carnet, session)";

    document.title = "Mini-outils devient Le Fil d’Ariane";
    document.body.innerHTML =
      '<main id="dem-ecran" style="max-width:560px;margin:12vh auto;padding:32px;font:16px/1.55 \'Inter Tight\',system-ui,sans-serif;color:#0B1B4D;background:#F4EFE3;border-radius:16px">' +
        '<h1 style="margin:0 0 12px;font-size:28px;color:#1136DB">Mini-outils devient Le Fil d’<em style="font-family:\'Instrument Serif\',serif;font-weight:400">Ariane</em></h1>' +
        '<p>Le site s’appelle désormais <strong>fildariane.fr</strong>. Les mêmes outils vous y attendent.</p>' +
        '<p>Ce navigateur garde des données de Mini-outils : <strong>' + detail + '</strong>. Elles restent attachées à l’ancienne adresse ; transférez-les pour les retrouver sur fildariane.fr.</p>' +
        '<p id="dem-etat" role="status" style="min-height:1.5em;color:#B3261E"></p>' +
        '<p style="display:flex;gap:12px;flex-wrap:wrap;margin:20px 0 0">' +
          '<button id="dem-transfert" type="button" style="font:inherit;font-weight:600;padding:12px 20px;border:0;border-radius:10px;background:#1136DB;color:#fff;cursor:pointer">Transférer mes données et continuer</button>' +
          '<button id="dem-sans" type="button" style="font:inherit;padding:12px 20px;border:1px solid #1136DB;border-radius:10px;background:transparent;color:#1136DB;cursor:pointer">Continuer sans transférer</button>' +
        '</p>' +
        '<p style="margin-top:20px;font-size:13px;opacity:.75">Le transfert se fait d’un onglet à l’autre dans votre navigateur : rien n’est envoyé à un serveur. Les données déjà présentes sur fildariane.fr ne sont pas écrasées.</p>' +
      '</main>';
    document.body.style.cssText = "margin:0;background:#1136DB";
    // Ce que les scripts de la page ajoutent ensuite (bandeau de mesure d'audience, menus) reste masqué.
    var style = document.createElement("style");
    style.textContent = "body > :not(#dem-ecran) { display: none !important; }";
    document.head.appendChild(style);
    racine.style.visibility = "visible";

    var etat = document.getElementById("dem-etat"), bouton = document.getElementById("dem-transfert");
    document.getElementById("dem-sans").onclick = function () {
      if (!confirm("Sans transfert, vos dossiers et réglages ne seront pas sur fildariane.fr. Ils resteront dans ce navigateur, à l’ancienne adresse. Continuer ?")) return;
      try { localStorage.setItem(DEJA, "refuse " + new Date().toISOString()); } catch (e) {}
      part();
    };
    bouton.onclick = function () {
      etat.textContent = "";
      var fenetre = window.open(CIBLE + "/reprise.html", "fildariane-reprise");
      if (!fenetre) { etat.textContent = "Le navigateur a bloqué l’ouverture de fildariane.fr. Autorisez les fenêtres pour ce site, puis recommencez."; return; }
      bouton.disabled = true;
      bouton.textContent = "Transfert en cours…";
      var delai = setTimeout(function () {
        window.removeEventListener("message", recoit);
        bouton.disabled = false;
        bouton.textContent = "Transférer mes données et continuer";
        etat.textContent = "fildariane.fr n’a pas répondu. Vérifiez la connexion, puis recommencez.";
      }, 20000);
      function recoit(e) {
        if (e.origin !== CIBLE || e.source !== fenetre || !e.data) return;
        if (e.data.type === "pret") fenetre.postMessage({ type: "donnees", paquet: paquet }, CIBLE);
        else if (e.data.type === "fait") {
          clearTimeout(delai);
          window.removeEventListener("message", recoit);
          try { localStorage.setItem(DEJA, new Date().toISOString()); } catch (er) {}
          part();
        } else if (e.data.type === "erreur") {
          clearTimeout(delai);
          window.removeEventListener("message", recoit);
          bouton.disabled = false;
          bouton.textContent = "Transférer mes données et continuer";
          etat.textContent = "Le transfert a échoué : " + (e.data.message || "erreur inconnue") + ". Recommencez.";
        }
      }
      window.addEventListener("message", recoit);
    };
  }
})();
