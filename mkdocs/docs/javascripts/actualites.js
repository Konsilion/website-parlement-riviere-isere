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
        return d.racine.querySelector(".actus-dd-all");
    })[0] || dds[0];
    var ddAffichage = dds.filter(function (d) { return d !== ddSources; })[0] || null;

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
    var vide = app.querySelector(".actus-vide");
    var cartes = Array.prototype.slice.call(app.querySelectorAll(".actus-card"));
    if (!toggle || !menu || !cartes.length) { return; }

    /* Pagination des cartes : même mécanique que les grilles Konnect
       (médiathèque) — barres ‹ numéros › en haut et en bas, choix du nombre
       de cartes par page. Un ancien gabarit de page (encore en ligne pendant
       la propagation du CSS/JS) ne porte ni barres ni sélecteur : la
       pagination reste alors éteinte et toutes les cartes s'affichent. */
    var navHaut = app.querySelector("#actus-pagination-top");
    var navBas = app.querySelector("#actus-pagination");
    var tailleSelect = app.querySelector(".actus-page-taille select");
    var paginationActive = !!(navHaut && navBas);
    var pageTaille = paginationActive
        ? ((tailleSelect && tailleSelect.value) ? tailleSelect.value : "12")
        : "all";
    var pageCourante = 0;

    var cases = Array.prototype.slice.call(menu.querySelectorAll('input[type="checkbox"]'));

    var CLE_LUS = "actus-lus.v1";
    var CLE_MASQUE = "actus-masquer-lus.v1";
    var CLE_AFFICHE_LUS = "actus-afficher-lus.v1";
    var CLE_SEULS_LUS = "actus-lus-seuls.v1";
    var CLE_MASQUEES = "actus-masquees.v1";
    var CLE_AFFICHE = "actus-afficher-masquees.v1";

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
        try { return window.localStorage.getItem(CLE_AFFICHE) === "1"; } catch (e) { return false; }
    }

    function ecrireAffiche(etat) {
        try {
            if (etat) { window.localStorage.setItem(CLE_AFFICHE, "1"); }
            else { window.localStorage.removeItem(CLE_AFFICHE); }
        } catch (e) {}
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

    /* --- Pagination (calque de la mécanique des grilles Konnect) --- */
    function taillePage() {
        if (pageTaille === "all") { return Math.max(cartes.length, 1); }
        return Math.max(parseInt(pageTaille, 10) || 12, 1);
    }

    function rendrePagination(totalPages) {
        if (!paginationActive) { return; }
        var navs = [navHaut, navBas];
        if (pageTaille === "all" || totalPages <= 1) {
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
                        if (pageCourante !== avant) { filtre(); }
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

        /* Case des lus : toujours visible dans les gabarits « Afficher les
           lus » (afficher et seuls) ; dans l'ancien « Masquer les lus » elle
           n'apparaît qu'une fois un article lu. */
        var lusTotal = cartes.filter(estLu).length;
        if (masqueLusLabel) {
            masqueLusLabel.hidden = (modeAfficher || modeSeuls) ? false : (lusTotal === 0);
        }
        if (!modeAfficher && !modeSeuls && masqueLus && lusTotal === 0 && masqueLus.checked) {
            masqueLus.checked = false;
            ecrireMasque(false);
        }

        /* « Afficher les masquées » n'apparaît que si une croix a servi. */
        var masqueesTotal = cartes.filter(estMasquee).length;
        if (afficheMasqueesLabel) { afficheMasqueesLabel.hidden = masqueesTotal === 0; }
        if (afficheMasquees && masqueesTotal === 0 && afficheMasquees.checked) {
            afficheMasquees.checked = false;
            ecrireAffiche(false);
        }

        /* Cochée = lus affichés (gabarit « afficher ») ou lus masqués
           (ancien gabarit). En mode « seuls », la case est un choix
           exclusif : décochée on ne garde que les non lus. */
        var seulsLus = !!(modeSeuls && masqueLus && masqueLus.checked);
        var masquerLusActif = masqueLus
            ? (modeAfficher ? !masqueLus.checked : (!modeSeuls && masqueLus.checked))
            : false;
        var montrerMasquees = afficheMasquees ? afficheMasquees.checked : false;
        var visibles = [];
        var nonLus = 0;

        cartes.forEach(function (carte) {
            var parSource = actives[carte.getAttribute("data-source")] === true;
            var lu = estLu(carte);
            var masquee = estMasquee(carte);
            var parLecture = modeSeuls ? (seulsLus ? lu : !lu)
                                       : !(masquerLusActif && lu);
            if (parSource && parLecture && (montrerMasquees || !masquee)) {
                visibles.push(carte);
                if (!lu) { nonLus += 1; }
            }
        });

        /* La tranche se calcule sur les cartes visibles APRÈS filtres, et la
           page courante est ramenée dans ses bornes si un filtre l'a fait
           disparaître (calque des grilles Konnect). */
        var parPage = taillePage();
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
            if (modeSeuls) {
                reglages.push(seulsLus ? "lus seuls" : "non lus");
            } else if (masquerLusActif) {
                reglages.push("sans les lus");
            }
            if (montrerMasquees) { reglages.push("masquées"); }
            resumeAffichage.textContent = reglages.length ? reglages.join(" · ") : "Tout";
            if (ddAffichage) {
                ddAffichage.toggle.classList.toggle("actif",
                    modeSeuls ? (seulsLus || montrerMasquees) : reglages.length > 0);
            }
        }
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

    cases.forEach(function (c) { c.addEventListener("change", changerFiltre); });

    if (toutBtn) {
        toutBtn.addEventListener("click", function () {
            cases.forEach(function (c) { c.checked = true; });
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

    if (paginationActive && tailleSelect) {
        tailleSelect.addEventListener("change", function () {
            pageTaille = tailleSelect.value || "12";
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

    filtre();
})();
