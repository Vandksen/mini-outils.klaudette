// Outils du portail client (client.html), partagés avec son administration (client-admin.html)
// et avec les pages des outils. Valeurs par défaut ci-dessous ; l'administration du portail peut
// changer, pour chaque outil, le client qui le voit et le fournisseur qui le signe (table
// « outils_portail » de Supabase, depuis 1.126.0). charge() fusionne ces réglages.
// Exemple : { cle: "mon-outil", fichier: "mon-outil.html", nom: "Mon outil", description: "…", acces: ["tarifold"], fournisseur: "ariane" }
// beta: true ajoute la pastille « BÊTA » sur la carte de l'outil (depuis 1.131.0).
window.MiniPortail = {
  OUTILS: [
    { cle: "releve-factor", fichier: "releve-factor.html", nom: "Relevé du factor", description: "Lit les documents du factor (compte courant, réserves, comptes acheteurs), les contrôle et prépare l'écriture d'OD.", acces: ["tarifold"], fournisseur: "ariane", beta: true }
  ],
  // Types d'accès d'un domaine, dans l'ordre de la liste déroulante. Client et Tarifold ouvrent leur
  // espace du portail ; Cabinet les ouvre tous (depuis 1.130.0).
  TYPES: [["", "Aucun accès"], ["cabinet", "Cabinet"], ["externe", "Externe"], ["client", "Client"], ["tarifold", "Tarifold"]],
  PORTAIL: ["client", "tarifold", "cabinet"],
  // Client qui voit un outil : tous les comptes du portail, ou un type d'accès.
  CLIENTS: [["tous", "Tous les clients"], ["client", "Client"], ["tarifold", "Tarifold"]],
  // Fournisseur qui signe l'outil (« Un service … ») : logo officiel, ni recoloré ni déformé.
  FOURNISSEURS: {
    // Logo sur une ligne, sans la mention « Expertise comptable, audit, conseil » (depuis 1.129.1).
    // base : position de la ligne de base de « ariane EXPERTS » dans le logo (231,5 px sur 234),
    // pour aligner le texte « Un service » sur elle plutôt que sur le centre de l'image.
    ariane: { nom: "ARIANE EXPERTS", logo: "images/ariane-experts-logo.svg", hauteur: 18, ratio: 1576 / 234, base: 231.5 / 234 },
    // Logo carré illisible en petit : icône suivie du nom, comme dans le pied de page du site.
    structurre: { nom: "STRUCTURRE", logo: "icones/structurre.svg", hauteur: 20, ratio: 1, nomVisible: true }
  },
  // Outils qu'ouvre un type d'accès. Un administrateur et un compte Cabinet (qui suit les dossiers)
  // les ont tous ; un compte Externe a ceux de tous les clients et ceux du type Client (depuis 1.130.0).
  outilsDe: function (categorie, admin) {
    var tout = this.voitTout(categorie, admin);
    return this.OUTILS.filter(function (o) {
      return tout || o.acces.indexOf("tous") !== -1 || (!!categorie && o.acces.indexOf(categorie) !== -1) ||
             (categorie === "externe" && o.acces.indexOf("client") !== -1);
    });
  },
  voitTout: function (categorie, admin) { return !!admin || categorie === "cabinet"; },
  outil: function (cle) { return this.OUTILS.filter(function (o) { return o.cle === cle; })[0]; },
  // Relit les réglages de l'administration ; sans la table (script SQL pas relancé), garde les valeurs par défaut.
  // Rend true si les réglages ont pu être lus.
  charge: function (C) {
    var P = this;
    if (!C || !C.outilsPortail || !C.session()) return Promise.resolve(false);
    return C.outilsPortail().then(function (l) {
      (l || []).forEach(function (r) {
        var o = P.outil(r.outil);
        if (!o) return;
        if (r.client) o.acces = [r.client];
        if (P.FOURNISSEURS[r.fournisseur]) o.fournisseur = r.fournisseur;
      });
      return true;
    }, function () { return false; });
  },
  // Signature « Un service <logo> » du fournisseur.
  signature: function (cle) {
    var f = this.FOURNISSEURS[cle] || this.FOURNISSEURS.ariane;
    var s = document.createElement("span"), i = document.createElement("img");
    s.className = "signature";
    s.appendChild(document.createTextNode("Un service "));
    i.src = f.logo; i.alt = f.nom; i.height = f.hauteur; i.width = Math.round(f.hauteur * f.ratio);
    i.style.cssText = "display:inline-block;margin-left:6px;vertical-align:" + (f.base ? (-(1 - f.base) * f.hauteur).toFixed(2) + "px" : "middle");
    s.appendChild(i);
    if (f.nomVisible) {
      i.alt = "";
      var n = document.createElement("span");
      n.textContent = f.nom;
      n.style.cssText = "display:inline;margin:0 0 0 4px;vertical-align:baseline;font-size:inherit;color:#1b2430;font-weight:600;letter-spacing:.02em";
      s.appendChild(n);
    }
    return s;
  }
};
