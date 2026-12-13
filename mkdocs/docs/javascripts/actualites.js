/* Page « Actualités » : menus « Sources » et « Affichage », interrupteur
   « non lu / lu » et croix « masquer la carte ».
   Le site est statique : les états de lecture et de masquage vivent dans le
   localStorage du visiteur, jamais sur un serveur. Sans #actus-app dans la
   page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("actus-app");
    if (!app) { return; }

    /* Plusieurs menus déroulants cohabitent : « Sources » (une case par
       média) et « Affichage » (les lus, les cartes masquées). Le menu des
       sources est celui qui porte le bouton « Tout afficher ». */
    var dds = Array.prototype.slice.call(app.querySelectorAll(".actus-dd"))
        .map(function (racine) {
            return {
                racine: racine,
                toggle: racine.querySelector(".actus-dd-toggle"),
                menu: racine.querySelector(".actus-dd-menu"),
                resume: racine.querySelector(".actus-dd-resume")
            };
        })
        .filter(function (d) { return d.toggle && d.menu; });

    var ddSources = dds.filter(function (d) {
        return d.racine.classList.contains("actus-dd--sources");
    })[0] || dds.filter(function (d) {
        return !!d.racine.querySelector(".actus-dd-all");
    })[0] || dds[0];
    /* Menu « Date » (13/12/2026) : identifié par sa classe, pas par sa place
       dans la barre, sinon un troisième menu le confond avec « Affichage ». */
    var ddDate = dds.filter(function (d) {
        return d.racine.classList.contains("actus-dd--date");
    })[0] || null;
    var ddAffichage = dds.filter(function (d) {
        return d !== ddSources && d !== ddDate;
    })[0] || null;

    var toggle = ddSources ? ddSources.toggle : null;
    var menu = ddSources ? ddSources.menu : null;
    var toutBtn = ddSources ? ddSources.racine.querySelector(".actus-dd-all") : null;
    var resume = ddSources ? ddSources.resume : null;
    var resumeAffichage = ddAffichage ? ddAffichage.resume : null;
    var compteur = app.querySelector(".actus-compteur-nb");
    var compteurMot = app.querySelector(".actus-compteur-mot");
    var compteurLus = app.querySelector(".actus-compteur-non-lus");
    var compteurLusNb = app.querySelector(".actus-non-lus-nb");
    var compteurLusMot = app.querySelector(".actus-non-lus-mot");
    var masqueLus = app.querySelector(".actus-masque-lus");
    var masqueLusLabel = app.querySelector(".actus-masque");
    var afficheMasquees = app.querySelector(".actus-afficher-masquees");
    var afficheMasqueesLabel = app.querySelector(".actus-masque--afficher");
    /* Comptes des deux cases du menu « Affichage » (13/12/2026). La case des
       lus vit dans un simple label « actus-dd-opt » sur le gabarit courant :
       on la retrouve par son champ, sinon par l'ancienne classe. */
    var labelLus = app.querySelector(".actus-masque")
        || (masqueLus && masqueLus.closest ? masqueLus.closest("label") : null);
    var nbLusEl = labelLus ? ajouterNb(labelLus) : null;
    var nbMasqueesEl = afficheMasqueesLabel ? ajouterNb(afficheMasqueesLabel) : null;
    var vide = app.querySelector(".actus-vide");
    var cartes = Array.prototype.slice.call(app.querySelectorAll(".actus-card"));
    if (!toggle || !menu || !cartes.length) { return; }

    /* Pagination des cartes : même mécanique que les grilles Konnect
       (médiathèque), 12 cartes par page pour tous les visiteurs. Depuis le
       13/12/2026 (demande CEO) DEUX barres, une au-dessus de la grille
       (#actus-pagination-top) et une en dessous (#actus-pagination) : le JS
       rend les deux avec le même contenu. Une page sans barre du haut reste
       valide (le tableau `navs` filtre les absentes). */
    var navHaut = app.querySelector("#actus-pagination-top");
    var navBas = app.querySelector("#actus-pagination");
    var paginationActive = !!navBas;
    var pageCourante = 0;
    var PAR_PAGE = 12;

    var cases = Array.prototype.slice.call(menu.querySelectorAll('input[type="checkbox"]'));

    /* --- Familles, compteurs et pastilles des menus (13/12/2026) ---
       Le menu « Sources » range les médias sous un intertitre de famille.
       Cet intertitre devient un bouton : il coche ou décoche d'un coup tous
       les médias de la famille, et porte le compte entre parenthèses en fin
       de ligne. Chaque MÉDIA porte sa propre pastille verte de volume, dont
       la teinte se calcule dans sa section (min et max de la famille) :
       décision CEO du 13/12/2026, la pastille quitte le titre de section.
       Tout se construit ici, jamais dans le gabarit : la page est réécrite
       toutes les 15 min par le cron et ne doit pas écraser ces contrôles. */
    var familleDe = {};
    var familles = [];
    var compteursSource = [];
    var comptesSource = {};
    var comptesFamille = {};

    function ajouterNb(parent, classe) {
        var nb = document.createElement("span");
        nb.className = classe || "actus-dd-nb";
        parent.appendChild(nb);
        return nb;
    }

    /* Nombre entre parenthèses en fin de ligne, dans chaque menu. */
    function poserNb(el, n) {
        if (!el) { return; }
        el.textContent = "(" + n + ")";
    }

    /* Vert d'autant plus soutenu que le média porte de cartes, et pastille
       un peu plus large : le volume se lit sans compter. Le niveau est
       calculé média par média, dans les bornes de sa section. */
    function teintePastille(niveau) {
        var clair = [204, 229, 214];
        var fonce = [26, 110, 63];
        var composantes = [];
        for (var i = 0; i < 3; i += 1) {
            composantes.push(Math.round(clair[i] + (fonce[i] - clair[i]) * niveau));
        }
        return "rgb(" + composantes.join(", ") + ")";
    }

    function dessinerPastille(el, n, niveau) {
        if (!el) { return; }
        el.hidden = n === 0;
        if (n === 0) { return; }
        var cote = 8 + Math.round(4 * niveau);
        el.style.width = cote + "px";
        el.style.height = cote + "px";
        /* Plus de marge de réservation : la pastille est tenue par son
           emplacement de largeur fixe (.actus-pastille-slot), posée après
           le nombre. */
        el.style.marginRight = "";
        el.style.backgroundColor = teintePastille(niveau);
        el.title = n + (n > 1 ? " actualités" : " actualité")
            + " dans la sélection affichée";
    }

    (function preparerFamilles() {
        var courante = null;

        function activerFamille(famille) {
            famille.bouton.addEventListener("click", function () {
                /* Tout est coché = on décoche la famille entière, sinon on
                   la coche entière. Un seul geste, jamais de mélange. */
                var toutes = famille.cases.every(function (c) { return c.checked; });
                famille.cases.forEach(function (c) { c.checked = !toutes; });
                ecrireSourcesEcartees();
                changerFiltre();
            });
        }

        Array.prototype.forEach.call(menu.children, function (el) {
            if (el.classList.contains("actus-dd-all")) { return; }
            if (el.classList.contains("actus-dd-groupe")) {
                var nom = el.textContent.replace(/\s+/g, " ").trim();
                courante = { nom: nom, cases: [], entete: el };
                familles.push(courante);

                el.textContent = "";
                var bouton = document.createElement("button");
                bouton.type = "button";
                bouton.className = "actus-famille";
                bouton.setAttribute("aria-pressed", "true");

                var carre = document.createElement("span");
                carre.className = "actus-famille-case";
                carre.setAttribute("aria-hidden", "true");

                var libelle = document.createElement("span");
                libelle.className = "actus-famille-nom";
                libelle.textContent = nom;

                bouton.appendChild(carre);
                bouton.appendChild(libelle);
                courante.nb = ajouterNb(bouton, "actus-famille-nb");
                courante.bouton = bouton;
                el.appendChild(bouton);

                activerFamille(courante);
                return;
            }
            var champ = el.querySelector ? el.querySelector('input[type="checkbox"]') : null;
            if (champ) {
                if (courante) {
                    courante.cases.push(champ);
                    familleDe[champ.value] = courante.nom;
                }
                /* Pastille du média : posée À DROITE de son nombre (demande
                   CEO du 13/12/2026), le nombre restant calé en fin de ligne.
                   Elle vit dans un emplacement de largeur FIXE : les nombres
                   restent donc sur la même colonne d'une ligne à l'autre,
                   même quand la pastille grossit, maigrit ou disparaît. */
                var pastille = document.createElement("span");
                pastille.className = "actus-pastille";
                pastille.setAttribute("aria-hidden", "true");
                var emplacement = document.createElement("span");
                emplacement.className = "actus-pastille-slot";
                emplacement.appendChild(pastille);
                var compte = ajouterNb(el);
                el.appendChild(emplacement);
                compteursSource.push({ champ: champ, el: compte, pastille: pastille });
            }
        });

        /* La largeur du menu se règle à l'ouverture (voir ajusterLargeurMenu),
           pas ici : à cet instant les polices du thème ne sont pas encore
           appliquées et la mesure serait fausse de plusieurs pixels. */
        if (!familles.length) { return; }
    }());

    /* Le menu doit tenir le titre de famille le plus long sur une seule ligne,
       sans jamais dépasser l'écran. Mesuré à chaque ouverture : le temps que
       les polices arrivent, une valeur posée au chargement vieillit mal. */
    function ajusterLargeurMenu() {
        if (!familles.length) { return; }
        var etaitCache = menu.hidden;
        menu.hidden = false;
        /* La barre de défilement du menu mange une quinzaine de pixels de
           contenu : sans la compter, le titre perd sa dernière syllabe et
           repasse sur deux lignes. */
        var barre = Math.max(0, menu.offsetWidth - menu.clientWidth);

        var besoin = 0;
        familles.forEach(function (f) {
            var nom = f.bouton.querySelector(".actus-famille-nom");
            /* Sonde hors flux, dans la typographie du bouton : la largeur du
               titre ne se lit pas sur place, le bouton est étiré par le menu
               et son texte libre de se replier. */
            var sonde = document.createElement("span");
            sonde.style.position = "absolute";
            sonde.style.visibility = "hidden";
            sonde.style.whiteSpace = "nowrap";
            sonde.textContent = nom.textContent;
            f.bouton.appendChild(sonde);
            var largeurTexte = sonde.getBoundingClientRect().width;
            f.bouton.removeChild(sonde);

            var style = getComputedStyle(f.bouton);
            var largeur = parseFloat(style.paddingLeft)
                + parseFloat(style.paddingRight);
            var enfants = 0;
            Array.prototype.forEach.call(f.bouton.children, function (enfant) {
                var part = (enfant === nom)
                    ? largeurTexte
                    : enfant.getBoundingClientRect().width;
                largeur += part + (parseFloat(getComputedStyle(enfant).marginRight) || 0);
                enfants += 1;
            });
            largeur += Math.max(0, enfants - 1)
                * (parseFloat(style.columnGap || style.gap) || 0);
            if (largeur > besoin) { besoin = largeur; }
        });

        menu.hidden = etaitCache;
        var plafond = Math.max(240, window.innerWidth - 40);
        menu.style.minWidth = Math.min(Math.ceil(besoin) + 12 + barre, plafond)
            + "px";
    }


    var CLE_LUS = "actus-lus.v1";
    var CLE_MASQUE = "actus-masquer-lus.v1";
    var CLE_AFFICHE_LUS = "actus-afficher-lus.v1";
    var CLE_SEULS_LUS = "actus-lus-seuls.v1";
    var CLE_MASQUEES = "actus-masquees.v1";
    /* Clé de la case « Afficher les masquées ». Sémantique EXCLUSIVE
       (12/12/2026, demande CEO) : cochée, la page ne montre QUE les cartes
       masquées. L'ancienne clé voulait dire l'inverse (« les afficher en
       plus »), d'où une nouvelle clé et l'effacement de l'ancienne. */
    var CLE_AFFICHE = "actus-masquees-seules.v1";
    var CLE_AFFICHE_ANCIENNE = "actus-afficher-masquees.v1";
    /* Sources décochées dans le menu « Sources » (13/12/2026, demande CEO :
       retrouver ses réglages après un rafraîchissement). Objet
       { "nom de la source": true } = les sources MASQUÉES. On mémorise les
       sources écartées, pas celles gardées : une source nouvelle dans le
       classeur apparaît ainsi cochée par défaut chez tout le monde. */
    var CLE_SOURCES = "actus-sources.v1";
    /* Période affichée par le menu « Date » (13/12/2026). Valeur vide = toute
       la période ; « 2026 » = l'année entière ; « 2026-12 » = le mois. */
    var CLE_DATE = "actus-date.v1";

    /* Trois gabarits de page se succèdent, le HTML porte le sens :
       - sans data-mode : « Masquer les lus », case décochée au repos,
         cochée = les lus disparaissent ;
       - data-mode="afficher" : case cochée par défaut, cochée = les lus
         restent affichés avec les non lus ;
       - data-mode="seuls" (courant) : case décochée par défaut, filtre
         exclusif — décochée on ne voit que les non lus, cochée on ne voit
         que les lus. */
    var modeSeuls = !!(masqueLus && masqueLus.getAttribute("data-mode") === "seuls");
    var modeAfficher = !modeSeuls && !!(masqueLus
        && masqueLus.getAttribute("data-mode") === "afficher");

    /* --- Mémoire du navigateur ------------------------------------ */
    function lireLus() {
        try {
            var brut = window.localStorage.getItem(CLE_LUS);
            var objet = brut ? JSON.parse(brut) : {};
            return (objet && typeof objet === "object") ? objet : {};
        } catch (e) { return {}; }
    }

    function ecrireLus(objet) {
        try { window.localStorage.setItem(CLE_LUS, JSON.stringify(objet)); } catch (e) {}
    }

    function lireMasque() {
        try {
            if (modeSeuls) {
                return window.localStorage.getItem(CLE_SEULS_LUS) === "1";
            }
            if (modeAfficher) {
                var brut = window.localStorage.getItem(CLE_AFFICHE_LUS);
                return brut === null ? true : brut === "1";
            }
            return window.localStorage.getItem(CLE_MASQUE) === "1";
        } catch (e) { return modeAfficher; }
    }

    function ecrireMasque(etat) {
        try {
            if (modeSeuls) {
                window.localStorage.setItem(CLE_SEULS_LUS, etat ? "1" : "0");
                return;
            }
            if (modeAfficher) {
                window.localStorage.setItem(CLE_AFFICHE_LUS, etat ? "1" : "0");
                return;
            }
            if (etat) { window.localStorage.setItem(CLE_MASQUE, "1"); }
            else { window.localStorage.removeItem(CLE_MASQUE); }
        } catch (e) {}
    }

    function lireMasquees() {
        try {
            var brut = window.localStorage.getItem(CLE_MASQUEES);
            var objet = brut ? JSON.parse(brut) : {};
            return (objet && typeof objet === "object") ? objet : {};
        } catch (e) { return {}; }
    }

    function ecrireMasquees(objet) {
        try {
            if (Object.keys(objet).length) {
                window.localStorage.setItem(CLE_MASQUEES, JSON.stringify(objet));
            } else {
                window.localStorage.removeItem(CLE_MASQUEES);
            }
        } catch (e) {}
    }

    function lireAffiche() {
        try {
            /* Une valeur mémorisée sous l'ancien sens dirait le contraire
               ici : on l'efface plutôt que de la relire. */
            window.localStorage.removeItem(CLE_AFFICHE_ANCIENNE);
            return window.localStorage.getItem(CLE_AFFICHE) === "1";
        } catch (e) { return false; }
    }

    function ecrireAffiche(etat) {
        try {
            if (etat) { window.localStorage.setItem(CLE_AFFICHE, "1"); }
            else { window.localStorage.removeItem(CLE_AFFICHE); }
        } catch (e) {}
    }

    /* Sources décochées : lues au chargement, réécrites à chaque clic. */
    function lireSourcesEcartees() {
        try {
            var brut = window.localStorage.getItem(CLE_SOURCES);
            if (!brut) { return null; }
            var objet = JSON.parse(brut);
            return (objet && typeof objet === "object") ? objet : null;
        } catch (e) { return null; }
    }

    function ecrireSourcesEcartees() {
        var ecartees = {};
        var n = 0;
        cases.forEach(function (c) {
            if (!c.checked) { ecartees[c.value] = true; n += 1; }
        });
        try {
            if (n) { window.localStorage.setItem(CLE_SOURCES, JSON.stringify(ecartees)); }
            else { window.localStorage.removeItem(CLE_SOURCES); }
        } catch (e) {}
    }

    /* --- Période affichée (menu « Date ») ------------------------- */
    var MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin",
        "juil.", "août", "sept.", "oct.", "nov.", "déc."];

    function lireDate() {
        try { return window.localStorage.getItem(CLE_DATE) || ""; } catch (e) { return ""; }
    }

    function ecrireDate(valeur) {
        try {
            if (valeur) { window.localStorage.setItem(CLE_DATE, valeur); }
            else { window.localStorage.removeItem(CLE_DATE); }
        } catch (e) {}
    }

    var dateFiltre = lireDate();
    var libellesDate = { "": "Toutes" };
    var comptesDate = {};

    /* Menu construit à partir des dates RÉELLEMENT présentes sur les cartes,
       une année puis ses mois, du plus récent au plus ancien. Un mois vide
       n'apparaît pas, il ne sert donc à rien d'en proposer la liste. */
    function construireMenuDate() {
        if (!ddDate) { return; }
        var zone = ddDate.menu.querySelector(".actus-dd-dates") || ddDate.menu;
        var annees = {};
        cartes.forEach(function (c) {
            var jour = c.getAttribute("data-jour") || "";
            if (jour.length < 7) { return; }
            var an = jour.slice(0, 4);
            var mo = jour.slice(5, 7);
            if (!annees[an]) { annees[an] = {}; }
            annees[an][mo] = true;
        });
        var liste = Object.keys(annees).sort().reverse();
        var html = '<button type="button" class="actus-dd-date" data-date="">'
            + '<span>Toutes les dates</span><span class="actus-dd-nb"></span></button>';
        liste.forEach(function (an) {
            libellesDate[an] = an;
            html += '<button type="button" class="actus-dd-date actus-dd-date--an"'
                + ' data-date="' + an + '"><span>Année ' + an + '</span>'
                + '<span class="actus-dd-nb"></span></button>';
            Object.keys(annees[an]).sort().reverse().forEach(function (mo) {
                var libelle = (MOIS_COURTS[parseInt(mo, 10) - 1] || mo) + " " + an;
                libellesDate[an + "-" + mo] = libelle;
                html += '<button type="button" class="actus-dd-date actus-dd-date--mois"'
                    + ' data-date="' + an + "-" + mo + '"><span>' + libelle + '</span>'
                    + '<span class="actus-dd-nb"></span></button>';
            });
        });
        zone.innerHTML = html;
        Array.prototype.forEach.call(zone.querySelectorAll(".actus-dd-date"),
            function (bouton) {
                bouton.addEventListener("click", function () {
                    dateFiltre = bouton.getAttribute("data-date") || "";
                    ecrireDate(dateFiltre);
                    ouvrir(ddDate, false);
                    changerFiltre();
                });
            });
    }

    function dessinerMenuDate() {
        if (!ddDate) { return; }
        Array.prototype.forEach.call(
            ddDate.menu.querySelectorAll(".actus-dd-date"),
            function (bouton) {
                var valeur = bouton.getAttribute("data-date") || "";
                var actif = valeur === dateFiltre;
                var nb = comptesDate[valeur] || 0;
                bouton.classList.toggle("actif", actif);
                bouton.setAttribute("aria-pressed", actif ? "true" : "false");
                poserNb(bouton.querySelector(".actus-dd-nb"), nb);
                /* Une date à (0) ne s'affiche pas dans le menu (demande CEO
                   13/12/2026), la ligne n'apporterait aucun article. Deux
                   exceptions : « Toutes les dates » reste toujours là, c'est
                   la remise à zéro, et la période ACTIVE reste visible même
                   à 0, sinon le visiteur ne voit plus quel filtre vide sa
                   page et ne sait plus quoi décocher. */
                bouton.hidden = nb === 0 && !actif && valeur !== "";
            });
        if (ddDate.resume) {
            ddDate.resume.textContent = libellesDate[dateFiltre] || dateFiltre;
        }
        ddDate.toggle.classList.toggle("actif", dateFiltre !== "");
    }

    /* --- Clé stable d'une carte : son lien, sans ancre ------------ */
    function cleDe(carte) {
        var lien = carte.querySelector(".actus-card-lien");
        if (!lien) { return ""; }
        var href = lien.getAttribute("href") || "";
        var hrefAbsolu;
        try { hrefAbsolu = new URL(href, window.location.href).href; }
        catch (e) { hrefAbsolu = href; }
        return hrefAbsolu.split("#")[0];
    }

    var lus = lireLus();
    var masquees = lireMasquees();

    /* Purge : un article sorti du flux ne laisse pas de trace. */
    var vivants = {};
    cartes.forEach(function (carte) { vivants[cleDe(carte)] = true; });
    var purgeLus = false;
    Object.keys(lus).forEach(function (k) {
        if (vivants[k] !== true) { delete lus[k]; purgeLus = true; }
    });
    if (purgeLus) { ecrireLus(lus); }
    var purgeMasquees = false;
    Object.keys(masquees).forEach(function (k) {
        if (vivants[k] !== true) { delete masquees[k]; purgeMasquees = true; }
    });
    if (purgeMasquees) { ecrireMasquees(masquees); }

    /* --- Rendu de l'état d'une carte ------------------------------ */
    function estLu(carte) { return lus[cleDe(carte)] === true; }
    function estMasquee(carte) { return masquees[cleDe(carte)] === true; }

    function dessiner(carte) {
        var lu = estLu(carte);
        var masquee = estMasquee(carte);
        carte.classList.toggle("est-lu", lu);
        carte.classList.toggle("est-masquee", masquee);

        /* Interrupteur : position et libellé suivent l'état. */
        var interrupteurs = carte.querySelectorAll(".actus-switch");
        Array.prototype.forEach.call(interrupteurs, function (b) {
            b.classList.toggle("actif", lu);
            b.setAttribute("aria-checked", lu ? "true" : "false");
            b.title = lu ? "Marquer comme non lu" : "Marquer comme lu";
            var mot = b.querySelector(".actus-switch-mot");
            if (mot) { mot.textContent = lu ? "lu" : "non lu"; }
        });

        /* Croix « masquer » : l'état vit dans le bouton, jamais dans le
           lien de la carte (un bouton dans un <a> serait invalide). */
        var croix = carte.querySelectorAll(".actus-masquer");
        Array.prototype.forEach.call(croix, function (b) {
            b.classList.toggle("actif", masquee);
            b.setAttribute("aria-checked", masquee ? "true" : "false");
            b.title = masquee ? "Afficher cette carte" : "Masquer cette carte";
            var mot = b.querySelector(".actus-masquer-mot");
            if (mot) { mot.textContent = masquee ? "masquée" : "masquer"; }
        });

        /* Compatibilité : anciennes cartes à deux boutons « à lire / lu ». */
        var boutons = carte.querySelectorAll(".actus-etat");
        Array.prototype.forEach.call(boutons, function (b) {
            var actif = (b.getAttribute("data-etat") === "lu") === lu;
            b.classList.toggle("actif", actif);
            b.setAttribute("aria-pressed", actif ? "true" : "false");
        });
    }

    cartes.forEach(dessiner);

    /* --- Filtres : sources, « afficher les lus », « afficher les
       masquées » ---------------------------------------------------- */
    function ouvert(d) { return d.toggle.getAttribute("aria-expanded") === "true"; }

    function ouvrir(d, etat) {
        d.toggle.setAttribute("aria-expanded", etat ? "true" : "false");
        d.menu.hidden = !etat;
    }

    /* Un seul menu ouvert à la fois. */
    function fermerAutres(garde) {
        dds.forEach(function (d) { if (d !== garde) { ouvrir(d, false); } });
    }

    /* Remonte à la grille après un changement de page (13/12/2026, demande
       CEO) : sans cela, cliquer « 2 » en bas de page laissait le visiteur
       sur la pagination du bas, devant des cartes qu'il ne voyait pas.
       On vise la barre du haut quand la page en porte une, sinon le haut de
       la grille, en déduisant la hauteur de l'en-tête collant du site. */
    function remonterEnHaut() {
        /* Ancre = la barre de filtres, pour que le visiteur retrouve aussi le
           compteur et ses filtres, pas seulement les numéros de page. */
        var ancre = app.querySelector(".actus-bar")
            || document.getElementById("actus-pagination-top") || app;
        /* Hauteur RÉELLE de l'en-tête collant (96 px sur ordinateur, 48 sur
           téléphone) : une valeur fixe laissait la barre à moitié cachée. */
        var entete = document.querySelector(".md-header");
        var marge = (entete ? entete.getBoundingClientRect().height : 76) + 8;
        var y = ancre.getBoundingClientRect().top + window.pageYOffset - marge;
        /* Défilement IMMÉDIAT, pas « smooth » : mesuré sur la page en ligne,
           l'animation s'arrêtait 67 px trop bas. Un saut net atterrit juste
           sous l'en-tête. */
        window.scrollTo(0, Math.max(0, y));
    }

    /* --- Pagination (calque de la mécanique des grilles Konnect) --- */
    function rendrePagination(totalPages) {
        if (!paginationActive) { return; }
        var navs = [navHaut, navBas].filter(function (nav) { return !!nav; });
        if (totalPages <= 1) {
            navs.forEach(function (nav) { nav.innerHTML = ""; });
            return;
        }

        var html = '<button type="button" class="actus-page-btn" data-page="prev"'
            + (pageCourante === 0 ? " disabled" : "")
            + ' aria-label="Page précédente">‹</button>';

        /* Tous les numéros jusqu'à 6 pages, sinon une fenêtre
           [première, dernière, courante ± 1] avec des « … ». */
        if (totalPages <= 6) {
            for (var i = 0; i < totalPages; i += 1) {
                html += '<button type="button" class="actus-page-num'
                    + (i === pageCourante ? " active" : "") + '" data-page="'
                    + i + '">' + (i + 1) + "</button>";
            }
        } else {
            var gardees = {};
            [0, totalPages - 1, pageCourante, pageCourante - 1, pageCourante + 1]
                .forEach(function (p) {
                    if (p >= 0 && p < totalPages) { gardees[p] = true; }
                });
            var dernier = -1;
            for (var j = 0; j < totalPages; j += 1) {
                if (gardees[j]) {
                    html += '<button type="button" class="actus-page-num'
                        + (j === pageCourante ? " active" : "") + '" data-page="'
                        + j + '">' + (j + 1) + "</button>";
                    dernier = j;
                } else if (dernier !== -2) {
                    html += '<span class="actus-page-ellipse">…</span>';
                    dernier = -2;
                }
            }
        }

        html += '<button type="button" class="actus-page-btn" data-page="next"'
            + (pageCourante >= totalPages - 1 ? " disabled" : "")
            + ' aria-label="Page suivante">›</button>';

        navs.forEach(function (nav) {
            nav.innerHTML = html;
            Array.prototype.forEach.call(
                nav.querySelectorAll("button[data-page]"),
                function (boutonPage) {
                    boutonPage.addEventListener("click", function () {
                        var cible = boutonPage.getAttribute("data-page");
                        var avant = pageCourante;
                        if (cible === "prev") {
                            pageCourante = Math.max(0, pageCourante - 1);
                        } else if (cible === "next") {
                            pageCourante = pageCourante + 1;
                        } else {
                            pageCourante = parseInt(cible, 10) || 0;
                        }
                        if (pageCourante !== avant) {
                            filtre();
                            remonterEnHaut();
                        }
                    });
                });
        });
    }

    /* Tout changement de filtre ramène à la première page (comme dans les
       grilles). Les bascules « lu » et « masquer » gardent la page courante :
       la carte quitte alors la page et la suivante remonte à sa place. */
    function changerFiltre() {
        pageCourante = 0;
        filtre();
    }

    function filtre() {
        var actives = {};
        cases.forEach(function (c) { if (c.checked) { actives[c.value] = true; } });
        var total = cases.length;

        /* « Afficher les masquées » n'apparaît que si une croix a servi,
           et ne vaut que pour les masquées : cochée, la page ne montre
           QUE les cartes masquées (vue exclusive, demande CEO). */
        var masqueesTotal = cartes.filter(estMasquee).length;
        if (afficheMasqueesLabel) { afficheMasqueesLabel.hidden = masqueesTotal === 0; }
        if (afficheMasquees && masqueesTotal === 0 && afficheMasquees.checked) {
            afficheMasquees.checked = false;
            ecrireAffiche(false);
        }
        var montrerMasquees = afficheMasquees ? afficheMasquees.checked : false;

        /* Case des lus : toujours visible dans les gabarits « Afficher les
           lus » (afficher et seuls) ; dans l'ancien « Masquer les lus » elle
           n'apparaît qu'une fois un article lu. Elle n'a rien à filtrer dans
           la vue « masquées seules » : on la cache le temps de cette vue. */
        var lusTotal = cartes.filter(estLu).length;
        if (masqueLusLabel) {
            masqueLusLabel.hidden = montrerMasquees
                ? true
                : ((modeAfficher || modeSeuls) ? false : (lusTotal === 0));
        }
        if (!modeAfficher && !modeSeuls && masqueLus && lusTotal === 0 && masqueLus.checked) {
            masqueLus.checked = false;
            ecrireMasque(false);
        }

        /* Cochée = lus affichés (gabarit « afficher ») ou lus masqués
           (ancien gabarit). En mode « seuls », la case est un choix
           exclusif : décochée on ne garde que les non lus. */
        var seulsLus = !!(modeSeuls && masqueLus && masqueLus.checked);
        var masquerLusActif = masqueLus
            ? (modeAfficher ? !masqueLus.checked : (!modeSeuls && masqueLus.checked))
            : false;
        var visibles = [];
        var nonLus = 0;

        /* Comptes des menus, refaits à chaque passage : chaque ligne annonce
           ce qu'elle apporterait, en appliquant toutes les dimensions SAUF
           celle qu'elle compte. Une source décochée garde donc son compte,
           une date hors période aussi, et une famille annonce son volume
           réel dans la sélection affichée. */
        comptesSource = {};
        comptesFamille = {};
        comptesDate = {};
        var compteLus = 0;
        var compteMasquees = 0;

        cartes.forEach(function (carte) {
            var source = carte.getAttribute("data-source") || "";
            var jour = carte.getAttribute("data-jour") || "";
            var lu = estLu(carte);
            var masquee = estMasquee(carte);
            var parSource = actives[source] === true;
            /* Période : la valeur mémorisée est un préfixe de la date ISO de
               la carte (« 2026 » pour l'année, « 2026-12 » pour le mois). */
            var parDate = dateFiltre === "" || jour.indexOf(dateFiltre) === 0;
            var parLecture = modeSeuls ? (seulsLus ? lu : !lu)
                                       : !(masquerLusActif && lu);
            /* Vue « masquées seules » : exclusive, et l'état de lecture n'y
               intervient pas (une carte masquée reste visible même lue). */
            if (montrerMasquees) { parLecture = true; }
            /* Ce que la carte doit passer quelle que soit sa source : la
               période et la vue (lecture et masquage). */
            var parVue = montrerMasquees ? masquee : (!masquee && parLecture);

            if (parSource && parDate && parVue) {
                visibles.push(carte);
                if (!lu) { nonLus += 1; }
            }

            /* Compte d'un média et de sa famille : hors filtre de sources. */
            if (parDate && parVue) {
                comptesSource[source] = (comptesSource[source] || 0) + 1;
                var famille = familleDe[source];
                if (famille) {
                    comptesFamille[famille] = (comptesFamille[famille] || 0) + 1;
                }
            }
            /* Comptes du menu « Date » : hors filtre de date. */
            if (parSource && parVue) {
                comptesDate[""] = (comptesDate[""] || 0) + 1;
                if (jour.length >= 7) {
                    comptesDate[jour.slice(0, 4)] =
                        (comptesDate[jour.slice(0, 4)] || 0) + 1;
                    comptesDate[jour.slice(0, 7)] =
                        (comptesDate[jour.slice(0, 7)] || 0) + 1;
                }
            }
            /* Menu « Affichage » : ce que chaque case montrerait. La case des
               lus ignore le filtre de lecture en cours, la case des masquées
               ignore le filtre de lecture (sa vue l'annule). */
            if (parSource && parDate && lu && !masquee) { compteLus += 1; }
            if (parSource && parDate && masquee) { compteMasquees += 1; }
        });

        /* La tranche se calcule sur les cartes visibles APRÈS filtres, et la
           page courante est ramenée dans ses bornes si un filtre l'a fait
           disparaître (calque des grilles Konnect). */
        var parPage = PAR_PAGE;
        var totalPages = Math.max(1, Math.ceil(visibles.length / parPage));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }
        var debut = pageCourante * parPage;
        var surPage = visibles.slice(debut, debut + parPage);

        cartes.forEach(function (carte) {
            carte.hidden = surPage.indexOf(carte) === -1;
        });
        rendrePagination(totalPages);

        var nb = visibles.length;

        if (compteur) { compteur.textContent = String(nb); }
        if (compteurMot) { compteurMot.textContent = nb === 1 ? "article" : "articles"; }
        if (compteurLus && compteurLusNb) {
            compteurLusNb.textContent = String(nonLus);
            if (compteurLusMot) {
                compteurLusMot.textContent = nonLus === 1 ? "non lu" : "non lus";
            }
            compteurLus.hidden = nonLus === 0 || nb === nonLus;
        }
        if (vide) { vide.hidden = nb !== 0; }

        /* Les nombres entre parenthèses, média par média. */
        compteursSource.forEach(function (c) {
            poserNb(c.el, comptesSource[c.champ.value] || 0);
        });

        /* Pastilles de volume, une par média. Deux règles (décisions CEO du
           13/12/2026). L'échelle part de ZÉRO et monte au plus gros média
           COCHÉ, TOUTES SECTIONS CONFONDUES : la pastille compare les types
           de sources entre eux, pas à l'intérieur de leur famille, et
           décocher le plus gros fait remonter tout le monde, recalculé à
           chaque clic. Une source décochée garde une pastille éteinte à sa
           place : la ligne ne bouge pas, et son compte entre parenthèses
           rappelle ce qu'elle apporterait si on la recochait (les comptes
           sont calculés hors filtre de sources). */
        var haut = 0;
        compteursSource.forEach(function (c) {
            if (!c.champ.checked) { return; }
            var v = comptesSource[c.champ.value] || 0;
            if (v > haut) { haut = v; }
        });
        compteursSource.forEach(function (c) {
            var n = comptesSource[c.champ.value] || 0;
            if (!c.champ.checked) {
                c.pastille.hidden = false;
                c.pastille.style.opacity = "0.3";
                c.pastille.style.width = "8px";
                c.pastille.style.height = "8px";
                c.pastille.style.marginRight = "";
                c.pastille.style.backgroundColor = "rgb(204, 229, 214)";
                c.pastille.title = n + (n > 1 ? " actualités" : " actualité")
                    + " si vous recochez cette source";
                return;
            }
            c.pastille.style.opacity = "";
            dessinerPastille(c.pastille, n, haut > 0 ? Math.min(1, n / haut) : 0);
        });

        /* Familles : compte et état du bouton « tout / rien ». */
        familles.forEach(function (f) {
            var n = comptesFamille[f.nom] || 0;
            poserNb(f.nb, n);
            var cochees = f.cases.filter(function (c) { return c.checked; }).length;
            var toutes = cochees > 0 && cochees === f.cases.length;
            var aucune = cochees === 0;
            f.bouton.classList.toggle("actus-famille--toutes", toutes);
            f.bouton.classList.toggle("actus-famille--aucune", aucune);
            f.bouton.classList.toggle("actus-famille--partielle", !toutes && !aucune);
            f.bouton.setAttribute("aria-pressed", toutes ? "true" : "false");
            f.bouton.title = (toutes ? "Masquer" : "Afficher")
                + " toute la catégorie " + f.nom;
        });

        poserNb(nbLusEl, compteLus);
        poserNb(nbMasqueesEl, compteMasquees);

        var coches = cases.filter(function (c) { return c.checked; }).length;
        var tous = coches === total;
        toggle.classList.toggle("actif", !tous);
        if (resume) {
            if (tous) {
                resume.textContent = "Toutes";
            } else if (coches === 0) {
                resume.textContent = "Aucune";
            } else {
                resume.textContent = coches + (coches > 1 ? " sources" : " source");
            }
        }

        /* Menu « Affichage » : rappelle d'un mot ce qui est montré. */
        if (resumeAffichage) {
            var reglages = [];
            if (montrerMasquees) {
                /* Vue exclusive : les cartes de lecture n'y jouent pas. */
                reglages.push("masquées seules");
            } else if (modeSeuls) {
                reglages.push(seulsLus ? "lus seuls" : "non lus");
            } else if (masquerLusActif) {
                reglages.push("sans les lus");
            }
            resumeAffichage.textContent = reglages.length ? reglages.join(" · ") : "Tout";
            if (ddAffichage) {
                ddAffichage.toggle.classList.toggle("actif",
                    modeSeuls ? (seulsLus || montrerMasquees) : reglages.length > 0);
            }
        }

        dessinerMenuDate();
    }

    /* --- Interactions -------------------------------------------- */
    app.addEventListener("click", function (e) {
        var cible = e.target;
        if (!cible || !cible.closest) { return; }
        var interrupteur = cible.closest(".actus-switch");
        var bouton = cible.closest(".actus-etat");
        var croix = cible.closest(".actus-masquer");
        if (!interrupteur && !bouton && !croix) { return; }
        e.preventDefault();
        e.stopPropagation();
        var carte = (interrupteur || bouton || croix).closest(".actus-card");
        if (!carte) { return; }
        var cle = cleDe(carte);
        if (croix) {
            /* Un clic bascule : masquée <-> affichée. */
            if (estMasquee(carte)) { delete masquees[cle]; } else { masquees[cle] = true; }
            ecrireMasquees(masquees);
            dessiner(carte);
            filtre();
            return;
        }
        if (interrupteur) {
            /* Un clic bascule : non lu <-> lu. */
            if (estLu(carte)) { delete lus[cle]; } else { lus[cle] = true; }
        } else if (bouton.getAttribute("data-etat") === "lu") { lus[cle] = true; }
        else { delete lus[cle]; }
        ecrireLus(lus);
        dessiner(carte);
        filtre();
    });

    toggle.addEventListener("click", function (e) {
        e.preventDefault();
        var etat = !ouvert(ddSources);
        fermerAutres(ddSources);
        if (etat) { ajusterLargeurMenu(); }
        ouvrir(ddSources, etat);
    });

    if (ddAffichage) {
        ddAffichage.toggle.addEventListener("click", function (e) {
            e.preventDefault();
            var etat = !ouvert(ddAffichage);
            fermerAutres(ddAffichage);
            ouvrir(ddAffichage, etat);
        });
    }

    if (ddDate) {
        ddDate.toggle.addEventListener("click", function (e) {
            e.preventDefault();
            var etat = !ouvert(ddDate);
            fermerAutres(ddDate);
            ouvrir(ddDate, etat);
        });
    }

    /* Restauration des sources écartées AVANT le premier rendu : le visiteur
       retrouve sa sélection au rechargement, comme ses articles lus. */
    var sourcesEcartees = lireSourcesEcartees();
    if (sourcesEcartees) {
        cases.forEach(function (c) {
            if (sourcesEcartees[c.value] === true) { c.checked = false; }
        });
    }

    cases.forEach(function (c) {
        c.addEventListener("change", function () {
            ecrireSourcesEcartees();
            changerFiltre();
        });
    });

    if (toutBtn) {
        toutBtn.addEventListener("click", function () {
            cases.forEach(function (c) { c.checked = true; });
            ecrireSourcesEcartees();
            changerFiltre();
        });
    }

    if (masqueLus) {
        masqueLus.checked = lireMasque();
        masqueLus.addEventListener("change", function () {
            ecrireMasque(masqueLus.checked);
            changerFiltre();
        });
    }

    if (afficheMasquees) {
        afficheMasquees.checked = lireAffiche();
        afficheMasquees.addEventListener("change", function () {
            ecrireAffiche(afficheMasquees.checked);
            changerFiltre();
        });
    }

    document.addEventListener("click", function (e) {
        dds.forEach(function (d) {
            if (ouvert(d) && !d.racine.contains(e.target)) { ouvrir(d, false); }
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") { return; }
        dds.forEach(function (d) {
            if (ouvert(d)) {
                ouvrir(d, false);
                d.toggle.focus();
            }
        });
    });

    /* --- Sauvegarde et restauration du profil de lecture ----------
       Le site est statique : le profil (articles lus, cartes masquées,
       filtres) vit dans le localStorage du navigateur. Ces deux boutons,
       ajoutés ici pour ne pas toucher au gabarit de page, en font un
       petit fichier .json téléchargé, puis rechargé ailleurs. Aucune
       donnée ne part vers un serveur. */
    var CLES_PROFIL = [CLE_LUS, CLE_MASQUE, CLE_AFFICHE_LUS, CLE_SEULS_LUS,
        CLE_MASQUEES, CLE_AFFICHE, CLE_AFFICHE_ANCIENNE, CLE_SOURCES, CLE_DATE];
    var info = app.querySelector(".actus-info");

    if (info) {
        var zoneProfil = document.createElement("div");
        zoneProfil.className = "actus-profil";

        var noteProfil = document.createElement("p");
        noteProfil.className = "actus-profil-note";
        noteProfil.textContent = "Pour retrouver ces réglages sur un autre appareil,"
            + " enregistrez-les dans un fichier, puis rechargez ce fichier là-bas.";

        var btnSauver = document.createElement("button");
        btnSauver.type = "button";
        btnSauver.className = "actus-profil-btn";
        btnSauver.textContent = "Enregistrer mes réglages";

        var btnRestaurer = document.createElement("button");
        btnRestaurer.type = "button";
        btnRestaurer.className = "actus-profil-btn";
        btnRestaurer.textContent = "Recharger un fichier";

        var champFichier = document.createElement("input");
        champFichier.type = "file";
        champFichier.accept = ".json,application/json";
        /* Masqué visuellement, mais PAS en display:none : certains
           navigateurs refusent d'ouvrir le sélecteur sur un champ caché. */
        champFichier.className = "actus-profil-champ";
        champFichier.setAttribute("aria-hidden", "true");
        champFichier.tabIndex = -1;

        var messageProfil = document.createElement("p");
        messageProfil.className = "actus-profil-message";
        messageProfil.setAttribute("role", "status");
        messageProfil.hidden = true;

        zoneProfil.appendChild(btnSauver);
        zoneProfil.appendChild(btnRestaurer);
        zoneProfil.appendChild(champFichier);
        info.appendChild(noteProfil);
        info.appendChild(zoneProfil);
        info.appendChild(messageProfil);

        var direProfil = function (texte) {
            messageProfil.textContent = texte;
            messageProfil.hidden = false;
        };

        btnSauver.addEventListener("click", function () {
            var reglages = {};
            CLES_PROFIL.forEach(function (cle) {
                var valeur = null;
                try { valeur = window.localStorage.getItem(cle); } catch (e) {}
                if (typeof valeur !== "string") { return; }
                /* Les états d'articles sont des objets JSON : on les écrit
                   lisibles dans le fichier (et on les remet en texte au
                   rechargement). Les deux filtres restent de simples "0"/"1". */
                var ecrite = valeur;
                if (valeur.charAt(0) === "{" || valeur.charAt(0) === "[") {
                    try {
                        var objet = JSON.parse(valeur);
                        if (objet && typeof objet === "object") { ecrite = objet; }
                    } catch (e) {}
                }
                reglages[cle] = ecrite;
            });
            var paquet = {
                application: "actualites-parlement-isere",
                version: 1,
                enregistre_le: new Date().toISOString(),
                reglages: reglages
            };
            var blob = new Blob([JSON.stringify(paquet, null, 2)],
                { type: "application/json" });
            var url = URL.createObjectURL(blob);
            var lien = document.createElement("a");
            var jour = new Date();
            var mois = ("0" + (jour.getMonth() + 1)).slice(-2);
            var numero = ("0" + jour.getDate()).slice(-2);
            lien.href = url;
            lien.download = "profil-lecture-parlement-isere-"
                + jour.getFullYear() + "-" + mois + "-" + numero + ".json";
            document.body.appendChild(lien);
            lien.click();
            document.body.removeChild(lien);
            window.setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
            direProfil("Fichier téléchargé. Gardez-le : il recharge vos réglages"
                + " sur un autre appareil.");
        });

        btnRestaurer.addEventListener("click", function () {
            champFichier.value = "";
            champFichier.click();
        });

        champFichier.addEventListener("change", function () {
            var fichier = champFichier.files && champFichier.files[0];
            if (!fichier) { return; }
            var lecteur = new FileReader();
            lecteur.onload = function () {
                var paquet = null;
                try { paquet = JSON.parse(String(lecteur.result)); } catch (e) {}
                var reglages = paquet && paquet.reglages;
                if (!reglages || typeof reglages !== "object") {
                    direProfil("Ce fichier n'est pas un profil de lecture du"
                        + " Parlement. Vos réglages n'ont pas changé.");
                    return;
                }
                if (!window.confirm("Remplacer vos réglages actuels par ceux du"
                        + " fichier ?")) { return; }
                try {
                    CLES_PROFIL.forEach(function (cle) {
                        var valeur = reglages[cle];
                        if (valeur === undefined || valeur === null) {
                            window.localStorage.removeItem(cle);
                        } else if (typeof valeur === "string") {
                            window.localStorage.setItem(cle, valeur);
                        } else {
                            window.localStorage.setItem(cle, JSON.stringify(valeur));
                        }
                    });
                } catch (e) {
                    direProfil("Votre navigateur a refusé d'enregistrer le"
                        + " fichier.");
                    return;
                }
                window.location.reload();
            };
            lecteur.onerror = function () {
                direProfil("Le fichier n'a pas pu être lu.");
            };
            lecteur.readAsText(fichier);
        });
    }

    construireMenuDate();
    filtre();
})();
