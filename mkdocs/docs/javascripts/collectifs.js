/* Page « Annuaire » : les carnets d'adresses partagés du Parlement (les
   collectifs de rivières, les membres du comité de pilotage) en cartes, avec
   recherche, filtre par carnet et pagination.

   Ce fichier ne porte QUE ce qui est propre à l'annuaire : le chargement des
   données, les deux filtres, le balisage d'une carte. Les menus déroulants et
   la pagination viennent du socle commun des applications
   (javascripts/grille.js) et leurs styles de stylesheets/grille.css : ce sont
   les mêmes que sur les pages Actualités et Bibliothèque.

   Les données sont un fichier statique (../data/collectifs.json), écrit par
   scripts/collectifs_carddav.py : aucune requête à Nextcloud depuis le
   navigateur, aucun identifiant, aucun mot de passe.

   SÉCURITÉ : tout le contenu vient d'un carnet d'adresses, donc d'un champ
   libre. Rien n'est écrit par `innerHTML` : les cartes se construisent avec
   `createElement` et `textContent`, un nom contenant « <script> » s'affiche
   comme du texte.

   Sans #collectifs-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("collectifs-app");
    if (!app) { return; }

    /* Adresse des données résolue depuis l'emplacement du script : le site
       doit marcher à la racine comme dans un sous-dossier. */
    var script = document.currentScript ||
        document.querySelector('script[src*="collectifs.js"]');
    var urlDonnees = script
        ? new URL("../data/collectifs.json", script.src)
        : null;

    var grille = app.querySelector("#collectifs-grille");
    var vide = app.querySelector(".collectifs-vide");
    var pagination = app.querySelector("#collectifs-pagination");
    /* La pagination du haut : la page peut ne pas la déclarer, la variable
       vaut alors null et le socle l'ignore simplement. */
    var paginationHaut = app.querySelector("#collectifs-pagination-haut");
    var recherche = app.querySelector("#collectifs-recherche");
    var compteurNb = app.querySelector(".collectifs-compteur-nb");
    var compteurMot = app.querySelector(".collectifs-compteur-mot");

    /* Menu « Carnets d'adresse » : un seul choix à la fois (deux boutons
       radio), construit ici à partir des carnets que le JSON déclare. */
    var ddCarnets = app.querySelector("#collectifs-dd-carnets");
    var ddToggle = ddCarnets ? ddCarnets.querySelector(".actus-dd-toggle") : null;
    var ddMenu = ddCarnets ? ddCarnets.querySelector(".actus-dd-menu") : null;
    var ddResume = ddCarnets ? ddCarnets.querySelector(".actus-dd-resume") : null;

    var G = window.KslnGrille;
    if (!G) {
        erreur("Le socle des applications (grille.js) n'a pas pu être chargé.");
        return;
    }

    /* La pagination du haut se range dans la barre de filtres, juste avant le
       compteur. Le socle déplace le nœud lui-même, jamais une copie, et ne
       fait rien si la nav ou la barre manque dans la page. */
    G.pagination.ranger(paginationHaut, app.querySelector(".actus-bar"),
        app.querySelector(".actus-bar .actus-compteur"));

    /* Douze cartes par page, comme la bibliothèque : une seule constante à
       changer, elle n'est recopiée nulle part. */
    var PAR_PAGE = 12;

    var pageCourante = 0;
    var filtreTexte = "";
    var filtreCarnet = "";
    var fiches = [];
    var carnets = [];
    var carnetsParCle = {};
    var minuteur = null;
    /* Fonction de rendu des deux barres, remplie par le socle plus bas. Elle
       est déclarée ici pour que rendre() puisse l'appeler sans se demander
       dans quel ordre le fichier s'exécute. */
    var rendreBarres = null;

    /* --- Outils --------------------------------------------------- */

    /* Recherche insensible à la casse et aux accents : ligatures décomposées,
       apostrophes typographiques ramenées à droite, diacritiques retirés. */
    function normaliser(v) {
        var s = (v === null || v === undefined) ? "" : String(v).toLowerCase();
        s = s.replace(/\u0153/g, "oe").replace(/\u00e6/g, "ae");
        s = s.replace(/[\u2018\u2019\u02bc\u00b4`\u2032]/g, "'");
        s = s.replace(/[\u2010-\u2015]/g, "-");
        s = s.replace(/\u00a0/g, " ");
        if (s.normalize) {
            s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        }
        return s;
    }

    function el(tag, classe, texte) {
        var noeud = document.createElement(tag);
        if (classe) { noeud.className = classe; }
        if (texte !== undefined && texte !== null) { noeud.textContent = texte; }
        return noeud;
    }

    /* --- Cartes --------------------------------------------------- */

    function paragraphes(texte) {
        return String(texte || "")
            .split(/\n\s*\n/)
            .map(function (bloc) { return bloc.replace(/\s+/g, " ").trim(); })
            .filter(function (bloc) { return bloc.length > 0; });
    }

    function boutonLien(lien, principal) {
        var a = el("a", "md-button collectifs-lien" + (principal
            ? " md-button--primary collectifs-lien--principal"
            : " collectifs-lien--secondaire"));
        a.href = lien.url;
        a.target = "_blank";
        a.rel = "noopener";
        /* L'adresse entière reste lisible au survol : le libellé d'un bouton
           est un nom de domaine, parfois répété dans une même fiche. */
        a.title = lien.url;
        a.textContent = lien.libelle || lien.url;
        return a;
    }

    function carte(c) {
        var carnet = carnetsParCle[c.carnet];
        if (carnet && carnet.type === "personnes") {
            return cartePersonne(c, carnet);
        }
        var article = el("article", "actus-card collectifs-card");

        var corps = el("div", "collectifs-corps");
        corps.appendChild(el("span", "actus-titre collectifs-nom", c.nom));

        var blocs = paragraphes(c.description);
        var desc = el("div", "collectifs-desc");
        if (blocs.length) {
            blocs.forEach(function (bloc) {
                desc.appendChild(el("p", "actus-texte", bloc));
            });
        } else {
            /* Fiche sans note dans le carnet : une mention discrète plutôt
               qu'un blanc, et elle dit quoi faire pour la compléter. */
            var p = el("p", "actus-texte collectifs-texte--vide");
            p.appendChild(el("em", null, "(fiche à compléter)"));
            desc.appendChild(p);
        }
        corps.appendChild(desc);
        article.appendChild(corps);

        /* Un seul lien, toujours appelé « Lien web » : la fiche est une porte
           d'entrée vers l'acteur, pas une revue de ses publications. */
        var lien = (c.urls || [])[0];
        var pied = el("div", "collectifs-pied");
        /* Le schéma est revérifié ici : le générateur ne laisse déjà passer
           que http(s), mais une donnée retouchée à la main ne doit jamais
           pouvoir poser un `javascript:` dans un href. */
        if (lien && /^https?:\/\//i.test(lien.url || "")) {
            var rangee = el("div", "collectifs-liens");
            rangee.appendChild(boutonLien(lien, true));
            pied.appendChild(rangee);
        }
        if (c.email) {
            var mail = el("a", "collectifs-mail", c.email);
            mail.href = "mailto:" + c.email;
            mail.title = "Écrire à " + (c.nom || "ce collectif");
            pied.appendChild(mail);
        } else {
            /* Pas d'adresse dans le carnet : on le dit, plutôt que de laisser
               un blanc que le lecteur prendrait pour un oubli d'affichage. */
            pied.appendChild(el("span", "collectifs-mail collectifs-mail--vide",
                "(aucun contact renseigné)"));
        }
        article.appendChild(el("hr", "collectifs-sep"));
        article.appendChild(pied);

        return article;
    }

    /* Une personne d'un carnet (aujourd'hui les membres du comité de
       pilotage) : le nom, et rien d'autre. Pas de description longue, pas de
       bouton « lien web », pas d'adresse : les coordonnées personnelles des
       membres ne sont pas publiées (décision CEO du 15/12/2026). Pour joindre
       le Parlement, la page Contact donne l'adresse du collectif. */
    function cartePersonne(c, carnet) {
        var article = el("article",
            "actus-card collectifs-card collectifs-card--personne");

        var corps = el("div", "collectifs-corps");
        corps.appendChild(el("span", "actus-titre collectifs-nom", c.nom));

        /* Quand la page montre TOUS les carnets, l'étiquette dit d'où vient la
           fiche. Quand un carnet est sélectionné, elle serait redondante. */
        if (!filtreCarnet) {
            corps.appendChild(el("span", "collectifs-etiquette", carnet.nom));
        }

        var blocs = paragraphes(c.description);
        if (blocs.length) {
            var desc = el("div", "collectifs-desc");
            blocs.forEach(function (bloc) {
                desc.appendChild(el("p", "actus-texte", bloc));
            });
            corps.appendChild(desc);
        }
        article.appendChild(corps);

        return article;
    }

    /* --- Filtres -------------------------------------------------- */

    function cherche(c) {
        if (filtreCarnet && c.carnet !== filtreCarnet) { return false; }
        if (!filtreTexte) { return true; }
        return (c._cherchable || "").indexOf(filtreTexte) !== -1;
    }

    function visibles() {
        return fiches.filter(cherche);
    }

    /* Un seul carnet à la fois : le résumé du bouton, l'état « actif » du
       bouton et la liste se mettent à jour ensemble, jamais séparément. */
    function choisirCarnet(cle) {
        filtreCarnet = cle || "";
        if (ddMenu) {
            Array.prototype.forEach.call(
                ddMenu.querySelectorAll("input[type=radio]"),
                function (r) { r.checked = (r.value === filtreCarnet); });
        }
        if (ddResume) {
            var carnet = carnetsParCle[filtreCarnet];
            ddResume.textContent = carnet ? carnet.nom : "Tous";
        }
        if (ddToggle) { ddToggle.classList.toggle("actif", !!filtreCarnet); }
        changerFiltre();
    }

    /* Le menu est construit à partir des carnets déclarés par le JSON : la
       page n'a pas à recopier leurs noms, et un carnet ajouté dans le nuage
       apparaît sans toucher au HTML. */
    function construireMenu() {
        if (!ddMenu) { return; }
        ddMenu.textContent = "";

        var tout = el("button", "actus-dd-all", "Tout afficher");
        tout.type = "button";
        tout.addEventListener("click", function () {
            choisirCarnet("");
            if (menusCarnets) { menusCarnets.fermerTout(); }
        });
        ddMenu.appendChild(tout);

        carnets.forEach(function (carnet) {
            var opt = el("label", "actus-dd-opt");
            var radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "collectifs-carnet";
            radio.value = carnet.cle;
            radio.checked = (carnet.cle === filtreCarnet);
            radio.addEventListener("change", function () {
                if (radio.checked) { choisirCarnet(carnet.cle); }
            });
            opt.appendChild(radio);
            opt.appendChild(el("span", null, carnet.nom));
            if (carnet.total !== undefined) {
                opt.appendChild(el("span", "collectifs-dd-nb",
                    "(" + carnet.total + ")"));
            }
            ddMenu.appendChild(opt);
        });
    }

    /* --- Rendu ---------------------------------------------------- */

    function rendre() {
        if (!grille) { return; }
        var liste = visibles();
        var totalPages = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }

        var debut = pageCourante * PAR_PAGE;
        var page = liste.slice(debut, debut + PAR_PAGE);

        grille.textContent = "";
        var fragment = document.createDocumentFragment();
        page.forEach(function (c) { fragment.appendChild(carte(c)); });
        grille.appendChild(fragment);

        if (vide) { vide.hidden = liste.length !== 0; }
        if (compteurNb) { compteurNb.textContent = String(liste.length); }
        if (compteurMot) {
            /* Le mot suit ce qui est affiché : des collectifs, des membres,
               ou des fiches quand tous les carnets sont mêlés. */
            var carnet = carnetsParCle[filtreCarnet];
            compteurMot.textContent = carnet
                ? (liste.length > 1 ? carnet.mot_pluriel : carnet.mot)
                : (liste.length > 1 ? "fiches" : "fiche");
        }
        /* Le socle écrit le même HTML dans les deux barres, ou rien si la
           page n'en déclare aucune. */
        if (rendreBarres) {
            rendreBarres(pageCourante, totalPages);
        }
    }

    function changerFiltre() {
        pageCourante = 0;
        rendre();
    }

    /* La paire de barres est créée une seule fois ici, avant tout rendu : le
       socle branche le clic sur chaque nav et renvoie la fonction qui écrit le
       HTML dans les deux. Les navs absentes sont ignorées, donc une page qui
       n'a qu'une barre continue de marcher. */
    rendreBarres = G.pagination.barres([paginationHaut, pagination], {
        page: function () { return pageCourante; },
        aller: function (n) { pageCourante = n; rendre(); },
        remonter: function () {
            G.remonter(app.querySelector(".actus-bar") || app);
        }
    });

    /* --- Menu des carnets ------------------------------------------ */
    /* Le socle ouvre et ferme le menu ; ici on ne fait que le remplir. */
    var menusCarnets = ddCarnets ? G.menus([ddCarnets]) : null;

    /* --- Recherche ------------------------------------------------- */
    if (recherche) {
        recherche.addEventListener("input", function () {
            window.clearTimeout(minuteur);
            minuteur = window.setTimeout(function () {
                filtreTexte = normaliser(recherche.value).trim()
                    .replace(/\s+/g, " ");
                changerFiltre();
            }, 150);
        });
    }

    /* --- Démarrage -------------------------------------------------- */

    function erreur(message) {
        if (!grille) { return; }
        grille.textContent = "";
        grille.appendChild(el("p", "collectifs-erreur", message));
        if (compteurNb) { compteurNb.textContent = "0"; }
    }

    if (!urlDonnees) {
        erreur("L'annuaire n'a pas pu être chargé.");
        return;
    }

    /* Phrase d'attente : la page est souvent affichée dans une iframe, on ne
       laisse pas une grille vide pendant le téléchargement du JSON. */
    if (grille) {
        grille.appendChild(el("p", "collectifs-attente",
            "Chargement de l'annuaire…"));
    }

    /* `no-cache` : GitHub Pages sert le JSON avec un cache de 10 minutes, ce
       qui s'ajoute au délai du build. Sans cette option, une fiche modifiée
       sur le nuage pouvait mettre près d'une demi-heure à paraître. */
    window.fetch(urlDonnees.href, { cache: "no-cache" }).then(function (reponse) {
        if (!reponse.ok) { throw new Error("HTTP " + reponse.status); }
        return reponse.json();
    }).then(function (donnees) {
        /* Les carnets (les deux entrées du filtre) sont déclarés par le JSON :
           noms, type d'affichage et mot du compteur viennent de là. */
        carnets = (donnees.carnets || []).map(function (c) {
            return {
                cle: c.cle || "",
                nom: c.nom || c.cle || "",
                type: c.type || "collectifs",
                mot: c.mot || "fiche",
                mot_pluriel: c.mot_pluriel || "fiches",
                total: typeof c.total === "number" ? c.total : undefined
            };
        });
        carnets.forEach(function (c) { carnetsParCle[c.cle] = c; });

        /* « entrees » est la clé courante ; « collectifs » celle des fichiers
           écrits avant le passage aux deux carnets (15/12/2026). */
        var brutes = donnees.entrees || donnees.collectifs || [];
        fiches = brutes.map(function (c) {
            c._cherchable = normaliser([
                c.nom, c.description, c.email,
                (c.urls || []).map(function (l) {
                    return (l.libelle || "") + " " + (l.url || "");
                }).join(" ")
            ].join(" "));
            return c;
        });
        /* Le JSON est déjà trié par carnet puis par nom ; on retrie quand
           même côté page : une donnée retouchée à la main ne doit pas casser
           l'ordre. */
        fiches.sort(function (a, b) {
            var ta = normaliser(a.nom), tb = normaliser(b.nom);
            if (ta < tb) { return -1; }
            return ta > tb ? 1 : 0;
        });
        construireMenu();
        rendre();
    }).catch(function () {
        erreur("L'annuaire n'a pas pu être chargé.");
    });
}());
