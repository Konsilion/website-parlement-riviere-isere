/* Page « Actualités » : menus « Sources » et « Date », pagination.
   Le site est statique : la seule mémoire du navigateur est la vue du
   visiteur (sources cochées et période), gardée pour la prochaine visite
   sous les clés actus-sources.v1 et actus-date.v1. Aucun marquage de
   carte n'existe plus (ni lu, ni écartée, ni profil).
   Sans #actus-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    /* Sources cochées au CHARGEMENT dans le menu « Sources » (demande CEO
       13/12/2026) : EPTB Isère, SYMBHI et les annonces du Parlement.
       Cette liste est la SEULE source de vérité : le carrousel de la page
       d'accueil (actus-accueil.js) la lit dans window.KSLN_ACTUS ci-dessous.
       Ne jamais la recopier ailleurs, un second exemplaire divergerait. */
    var SOURCES_DEFAUT = [
        "EPTB Isère",
        "SYMBHI (Isère et Drac)",
        "Parlement de la rivière Isère"
    ];

    window.KSLN_ACTUS = { sourcesDefaut: SOURCES_DEFAUT };

    /* Mémoire du navigateur (décision CEO 23/12/2026 : la dernière vue de
       l'utilisateur est conservée, rien de plus). Deux clés seulement :
       - actus-sources.v1 : les sources DÉCOCHÉES, en objet { "nom": true }.
         Clé ABSENTE = première visite, on applique SOURCES_DEFAUT. Objet
         VIDE = « Tout afficher » : sans cette distinction, effacer la clé
         annulerait le choix du visiteur au rechargement suivant.
       - actus-date.v1 : la période choisie ("2026", "2026-11"), retirée
         quand vaut "toutes les dates".
       Ces clés existaient déjà chez les visiteurs avant le retrait du
       marquage : ce code relit les mêmes noms et le même format. */
    var CLE_SOURCES = "actus-sources.v1";
    var CLE_DATE = "actus-date.v1";

    var app = document.getElementById("actus-app");
    if (!app) { return; }

    /* Deux menus déroulants cohabitent : « Sources » (une case par média)
       et « Date » (une période). Le menu des sources est celui qui porte le
       bouton « Tout afficher ». */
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
    /* Menu « Date » (13/12/2026) : identifié par sa classe, pas par sa
       place dans la barre. */
    var ddDate = dds.filter(function (d) {
        return d.racine.classList.contains("actus-dd--date");
    })[0] || null;

    var toggle = ddSources ? ddSources.toggle : null;
    var menu = ddSources ? ddSources.menu : null;
    var toutBtn = ddSources ? ddSources.racine.querySelector(".actus-dd-all") : null;
    var resume = ddSources ? ddSources.resume : null;
    var compteur = app.querySelector(".actus-compteur-nb");
    var compteurMot = app.querySelector(".actus-compteur-mot");
    var vide = app.querySelector(".actus-vide");
    var cartes = Array.prototype.slice.call(app.querySelectorAll(".actus-card"));
    if (!toggle || !menu || !cartes.length) { return; }

    /* Menus déroulants : la mécanique vient du socle (grille.js) — ouverture,
       un seul menu ouvert à la fois, fermeture au clic ailleurs et sur Échap.
       Une application ne réécrit pas cette mécanique : une copie locale
       n'hérite jamais des correctifs du socle. Ce que celle-ci ajoute : la
       largeur du menu des sources se mesure au moment où il s'ouvre. */
    var menusActus = window.KslnGrille.menus(dds, {
        surOuverture: function (d) {
            if (d === ddSources) { ajusterLargeurMenu(); }
            else { ajusterPositionMenu(d); }
        }
    });

    /* Garde un menu dans l'écran (17/12/2026) : ancré d'un côté il déborde
       de l'autre quand son bouton tombe du côté opposé de la barre (mobile),
       et sur un écran plus étroit que lui. On le décale juste ce qu'il faut,
       avec une marge de 16 px, la valeur par défaut restant left: 0 du CSS. */
    function ajusterPositionMenu(d) {
        if (!d || !d.menu) { return; }
        d.menu.style.left = "";
        d.menu.style.right = "";
        var rect = d.menu.getBoundingClientRect();
        var marge = 16;
        var decal = 0;
        if (rect.right > window.innerWidth - marge) {
            decal = (window.innerWidth - marge) - rect.right;
        }
        if (rect.left + decal < marge) {
            decal = marge - rect.left;
        }
        if (decal !== 0) { d.menu.style.left = Math.round(decal) + "px"; }
    }

    /* Pagination des cartes : même mécanique que les grilles Konnect
       (médiathèque), 6 cartes par page pour tous les visiteurs. DEUX barres,
       une dans la barre de filtres (#actus-pagination-top) et une sous la
       grille (#actus-pagination) : le socle (KslnGrille.pagination.barres)
       rend le même HTML dans les deux avec un seul code. Une page sans barre
       du haut reste valide. */
    var G = window.KslnGrille;
    var navHaut = app.querySelector(".ksln-pagination--haut")
        || app.querySelector("#actus-pagination-top");
    var navBas = app.querySelector("#actus-pagination");
    var paginationActive = !!(navBas || navHaut);
    var pageCourante = 0;
    var PAR_PAGE = 6;

    /* Pagination du haut rangée dans la barre de filtres, juste avant le
       compteur des résultats (demande CEO 22/12/2026). Le socle déplace le
       NŒUD, jamais de copie : le gabarit du générateur reste intact, donc
       aucun verrou de cron à prendre. Le compteur porte margin-left: auto, la
       pagination se cale donc juste avant lui et le compteur reste à droite,
       suivi du bouton RSS. */
    var barreFiltres = app.querySelector(".actus-bar");
    G.pagination.ranger(navHaut, barreFiltres,
        barreFiltres ? barreFiltres.querySelector(".actus-compteur") : null);

    var cases = Array.prototype.slice.call(menu.querySelectorAll('input[type="checkbox"]'));

    /* --- Familles et compteurs des menus (13/12/2026) ---
       Le menu « Sources » range les médias sous un intertitre de famille.
       Cet intertitre devient un bouton : il coche ou décoche d'un coup tous
       les médias de la famille. Il ne porte AUCUN nombre (décision CEO du
       13/12/2026 au soir : la ligne de section reste nue), seul chaque MÉDIA
       affiche son compte entre parenthèses. La pastille verte de volume a
       été retirée le même soir, jugée trop lourde.
       Tout se construit ici, jamais dans le gabarit : la page est réécrite
       toutes les 15 min par le cron et ne doit pas écraser ces contrôles. */
    var familles = [];
    var compteursSource = [];
    var comptesSource = {};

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

    /* Une famille qui ne porte qu'UN média portant le même nom n'a pas
       d'intertitre à afficher (« Le Parlement » sous « Le Parlement ») :
       on retire le titre et sa ligne remonte au premier niveau, sans
       indentation. Fait AVANT preparerFamilles, sinon le titre aurait déjà
       été transformé en bouton de bascule. */
    (function retirerFamillesRedondantes() {
        var enfants = Array.prototype.slice.call(menu.children);
        enfants.forEach(function (el, i) {
            if (!el.classList.contains("actus-dd-groupe")) { return; }
            var nom = el.textContent.replace(/\s+/g, " ").trim().toLowerCase();
            var cases = [];
            for (var j = i + 1; j < enfants.length; j += 1) {
                if (enfants[j].classList.contains("actus-dd-groupe")) { break; }
                if (enfants[j].querySelector
                    && enfants[j].querySelector('input[type="checkbox"]')) {
                    cases.push(enfants[j]);
                }
            }
            if (cases.length !== 1) { return; }
            var libelle = (cases[0].textContent || "")
                .replace(/\s+/g, " ").trim().toLowerCase();
            if (libelle !== nom) { return; }
            el.remove();
            cases[0].classList.add("actus-dd-opt--racine");
        });
    }());

    (function preparerFamilles() {
        var courante = null;

        function activerFamille(famille) {
            famille.bouton.addEventListener("click", function () {
                /* Tout est coché = on décoche la famille entière, sinon on
                   la coche entière. Un seul geste, jamais de mélange. */
                var toutes = famille.cases.every(function (c) { return c.checked; });
                famille.cases.forEach(function (c) { c.checked = !toutes; });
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
                courante.bouton = bouton;
                el.appendChild(bouton);

                activerFamille(courante);
                return;
            }
            var champ = el.querySelector ? el.querySelector('input[type="checkbox"]') : null;
            if (champ) {
                if (courante) {
                    courante.cases.push(champ);
                }
                /* Compte du média, calé en fin de ligne. */
                var compte = ajouterNb(el);
                compteursSource.push({ champ: champ, el: compte });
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

    /* Sources décochées : relues au chargement, réécrites à chaque geste. */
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
        cases.forEach(function (c) {
            if (!c.checked) { ecartees[c.value] = true; }
        });
        try { window.localStorage.setItem(CLE_SOURCES, JSON.stringify(ecartees)); } catch (e) {}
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
                    menusActus.ouvrir(ddDate, false);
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

    /* --- Filtres : sources et période ------------------------------ */
    /* Ouverture et fermeture des menus : PLUS RIEN ici. Elles vivent dans le
       socle (grille.js, KslnGrille.menus), qui les tient pour toutes les
       applications et ferme le menu au clic ailleurs. Ne pas les réécrire. */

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
        /* Le calcul et l'annonce à la page hôte vivent dans le socle
           (grille.js) : une seule règle pour toutes les applications, y
           compris en mode embarqué où c'est la page WordPress qui défile. */
        window.KslnGrille.remonter(ancre);
    }

    /* --- Pagination (socle mutualisé : KslnGrille.pagination) ---
       Le HTML, le branchement du clic et le rendu des deux barres vivent
       dans grille.js. Cette page ne garde que ce qui lui est propre : la
       page courante et le retour dans la barre de filtres. */
    var rendreBarres = G.pagination.barres([navHaut, navBas], {
        page: function () { return pageCourante; },
        aller: function (n) { pageCourante = n; filtre(); },
        remonter: remonterEnHaut
    });

    function rendrePagination(totalPages) {
        if (!paginationActive) { return; }
        rendreBarres(pageCourante, totalPages);
    }

    /* Tout changement de filtre ramène à la première page (comme dans les
       grilles). */
    function changerFiltre() {
        pageCourante = 0;
        ecrireSourcesEcartees();
        ecrireDate(dateFiltre);
        filtre();
    }

    function filtre() {
        var actives = {};
        cases.forEach(function (c) { if (c.checked) { actives[c.value] = true; } });
        var total = cases.length;
        var visibles = [];

        /* Comptes des menus, refaits à chaque passage : chaque ligne annonce
           ce qu'elle apporterait, en appliquant l'autre dimension seulement.
           Une source décochée garde donc son compte, une date hors période
           aussi. Les lignes de section, elles, ne portent aucun nombre
           (décision CEO du 13/12/2026). */
        comptesSource = {};
        comptesDate = {};

        cartes.forEach(function (carte) {
            var source = carte.getAttribute("data-source") || "";
            var jour = carte.getAttribute("data-jour") || "";
            var parSource = actives[source] === true;
            /* Période : la valeur choisie est un préfixe de la date ISO de la
               carte (« 2026 » pour l'année, « 2026-12 » pour le mois). */
            var parDate = dateFiltre === "" || jour.indexOf(dateFiltre) === 0;

            if (parSource && parDate) { visibles.push(carte); }

            /* Compte d'un média : hors filtre de sources. */
            if (parDate) {
                comptesSource[source] = (comptesSource[source] || 0) + 1;
            }
            /* Comptes du menu « Date » : hors filtre de date. */
            if (parSource) {
                comptesDate[""] = (comptesDate[""] || 0) + 1;
                if (jour.length >= 7) {
                    comptesDate[jour.slice(0, 4)] =
                        (comptesDate[jour.slice(0, 4)] || 0) + 1;
                    comptesDate[jour.slice(0, 7)] =
                        (comptesDate[jour.slice(0, 7)] || 0) + 1;
                }
            }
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
        if (vide) { vide.hidden = nb !== 0; }

        /* Les nombres entre parenthèses, média par média (les lignes de
           section n'en portent aucun). Les comptes sont calculés hors filtre
           de sources : une source décochée rappelle ainsi ce qu'elle
           apporterait si on la recochait. */
        compteursSource.forEach(function (c) {
            poserNb(c.el, comptesSource[c.champ.value] || 0);
        });

        /* Familles : état du bouton « tout / rien ». */
        familles.forEach(function (f) {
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

        var coches = cases.filter(function (c) { return c.checked; }).length;
        var tous = coches === total;
        if (toggle) { toggle.classList.toggle("actif", !tous); }
        if (resume) {
            if (tous) {
                resume.textContent = "Toutes";
            } else if (coches === 0) {
                resume.textContent = "Aucune";
            } else {
                resume.textContent = coches + (coches > 1 ? " sources" : " source");
            }
        }

        dessinerMenuDate();
    }

    /* --- Interactions -------------------------------------------- */
    /* Sources cochées au chargement : celles du visiteur si son navigateur
       garde une vue (actus-sources.v1), sinon SOURCES_DEFAUT. Le défaut
       n'est JAMAIS écrit au chargement : il suit ainsi le classeur, et ne
       se fige qu'au premier geste du visiteur. */
    var sourcesEcartees = lireSourcesEcartees();
    if (sourcesEcartees) {
        cases.forEach(function (c) {
            if (sourcesEcartees[c.value] === true) { c.checked = false; }
        });
    } else {
        cases.forEach(function (c) {
            c.checked = SOURCES_DEFAUT.indexOf(c.value) !== -1;
        });
    }

    cases.forEach(function (c) {
        c.addEventListener("change", function () { changerFiltre(); });
    });

    if (toutBtn) {
        toutBtn.addEventListener("click", function () {
            cases.forEach(function (c) { c.checked = true; });
            changerFiltre();
        });
    }

    /* CLIC AILLEURS et ÉCHAP : tenus par le socle (KslnGrille.menus), qui
       écoute en phase de capture. Ne pas les réécrire ici. */

    construireMenuDate();
    filtre();
})();
