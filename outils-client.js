// Outils du portail client (client.html), partagés avec son administration (client-admin.html).
// Chaque outil précise les types d'accès qui le voient (« client », « tarifold »…, ou « tous »
// pour tout compte connecté). Le type d'accès se règle par domaine d'adresse mail.
// Exemple : { fichier: "mon-outil.html", nom: "Mon outil", description: "…", acces: ["client", "tarifold"] }
window.MiniPortail = {
  OUTILS: [
    { fichier: "releve-factor.html", nom: "Relevé du factor", description: "Lit le relevé du compte courant du factor, le contrôle et prépare l'écriture d'OD.", acces: ["tarifold"] }
  ],
  // Types d'accès d'un domaine, dans l'ordre de la liste déroulante. Client et Tarifold ouvrent le portail.
  TYPES: [["", "Aucun accès"], ["cabinet", "Cabinet"], ["externe", "Externe"], ["client", "Client"], ["tarifold", "Tarifold"]],
  PORTAIL: ["client", "tarifold"],
  // Outils qu'ouvre un type d'accès (un administrateur les a tous).
  outilsDe: function (categorie, admin) {
    return this.OUTILS.filter(function (o) {
      return admin || o.acces.indexOf("tous") !== -1 || (categorie && o.acces.indexOf(categorie) !== -1);
    });
  }
};
