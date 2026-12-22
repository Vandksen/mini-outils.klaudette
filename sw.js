/* Mini-outils devient Le Fil d'Ariane (fildariane.fr) : plus de mise en cache sur mini-outils.fr.
   Ce service worker remplace l'ancien pour le retirer : il prend la main aussitôt, efface tous les
   caches, laisse chaque demande au réseau, puis se désinscrit. Les pages, servies à jour, chargent
   demenagement.js qui renvoie vers fildariane.fr.
   VERSION est gardée pour la procédure de publication (numéro à monter à chaque envoi). */
const VERSION = "mini-outils-v477";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((noms) => Promise.all(noms.map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
      .then(() => self.registration.unregister())
  );
});
