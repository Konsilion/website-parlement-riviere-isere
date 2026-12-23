/* ------------------------------------------------------------------
   grille.js — socle commun des applications en cartes du site.
   ------------------------------------------------------------------
   Ce que TOUTES les applications font de la même façon : ouvrir et fermer
   les menus de filtres, découper une liste en pages, ramener le visiteur
   en haut de la grille.

   Ce socle n'a plus de mémoire du visiteur : plus d'état de carte à
   dessiner, plus rien d'écrit dans le navigateur par ce fichier.

   Les applications ne réécrivent pas ces mécaniques : elles décrivent leurs
   menus et leur balisage (classes .actus-*), puis appellent ce fichier.

       var menus = KslnGrille.menus([racineMenu1, racineMenu2]);
       nav.innerHTML = KslnGrille.pagination.html(page, totalPages);
       KslnGrille.pagination.brancher(nav, {page: ..., aller: ..., remonter: ...});
   ------------------------------------------------------------------ */
(function () {
    "use strict";

    if (window.KslnGrille) { return; }

    function echapper(texte) {
        return String(texte === null || texte === undefined ? "" : texte)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    /* --- Menus de filtres ---------------------------------------- */

    /* Un menu = un élément .actus-dd portant .actus-dd-toggle (le bouton),
       .actus-dd-menu (le panneau) et .actus-dd-resume (le mot qui résume la
       sélection). Le résumé et la classe .actif sont posés par l'application :
       ce socle ne connaît pas le sens des filtres. */
    function decrire(racine) {
        if (!racine) { return null; }
        return {
            racine: racine,
            toggle: racine.querySelector(".actus-dd-toggle"),
            menu: racine.querySelector(".actus-dd-menu"),
            resume: racine.querySelector(".actus-dd-resume")
        };
    }

    function menus(racines, options) {
        var o = options || {};
        /* On accepte un élément de page ou un menu déjà décrit : une
           application qui garde la poignée de ses menus la passe telle
           quelle. */
        var dds = (racines || []).map(function (r) {
            return (r && r.racine && r.toggle && r.menu) ? r : decrire(r);
        }).filter(function (d) {
            return !!d && !!d.toggle && !!d.menu;
        });

        function ouvert(d) {
            return d.toggle.getAttribute("aria-expanded") === "true";
        }

        function ouvrir(d, etat) {
            d.toggle.setAttribute("aria-expanded", etat ? "true" : "false");
            d.menu.hidden = !etat;
            /* Crochet d'application : certains menus mesurent leur contenu
               pour se donner une largeur (Actualités). Le socle ne connaît pas
               ce besoin, il prévient au moment exact de l'ouverture. */
            if (etat && o.surOuverture) { o.surOuverture(d); }
        }

        function fermerAutres(sauf) {
            dds.forEach(function (d) { if (d !== sauf) { ouvrir(d, false); } });
        }

        function basculer(d) {
            var etat = !ouvert(d);
            fermerAutres(d);
            ouvrir(d, etat);
        }

        function fermerTout() {
            dds.forEach(function (d) { ouvrir(d, false); });
        }

        dds.forEach(function (d) {
            d.toggle.addEventListener("click", function (e) {
                e.preventDefault();
                basculer(d);
            });
        });

        /* Fermeture au clic AILLEURS. Un seul écouteur pour tous les menus. */
        function clicAilleurs(e) {
            var cible = e.target;
            if (!cible || !cible.nodeType) { return; }
            dds.forEach(function (d) {
                if (ouvert(d) && !d.racine.contains(cible)) { ouvrir(d, false); }
            });
        }

        document.addEventListener("click", clicAilleurs, true);

        /* Pourquoi la phase de CAPTURE : un écouteur posé plus bas dans une
           page appelle parfois stopPropagation, et le clic n'arrive alors
           jamais jusqu'à document en phase de bouillonnement. En capture,
           personne ne peut nous couper la route.
           Ce qui ne ferme RIEN, volontairement : le défilement (aucun écouteur
           de scroll ici, on ne veut pas du menu qui se referme quand le
           visiteur fait défiler la liste). */

        document.addEventListener("keydown", function (e) {
            if (e.key !== "Escape") { return; }
            dds.forEach(function (d) {
                if (ouvert(d)) { ouvrir(d, false); d.toggle.focus(); }
            });
        });

        /* --- Clics qui n'arrivent pas jusqu'à ce document ---------------
           En mode embarqué (l'application tourne dans une iframe de la page
           WordPress), un clic sur la PAGE HÔTE ne produit aucun événement ici :
           le menu resterait ouvert, alors que le visiteur a cliqué ailleurs.
           Deux canaux, dans cet ordre de fiabilité :
           1. la page hôte nous prévient par message (déterministe) ;
           2. l'iframe perd le focus au clic sur l'hôte : filet de sécurité
              quand l'hôte n'a pas encore le greffon. */
        window.addEventListener("message", function (e) {
            var donnees = e.data;
            if (!donnees || donnees.type !== "ksln-embed-fermer") { return; }
            fermerTout();
        });

        window.addEventListener("blur", function () {
            if (document.body
                    && document.body.classList.contains("ksln-embed")) {
                fermerTout();
            }
        });

        return {
            liste: dds, ouvert: ouvert, ouvrir: ouvrir,
            basculer: basculer, fermerAutres: fermerAutres, fermerTout: fermerTout
        };
    }

    /* --- Pagination ---------------------------------------------- */

    /* Même dessin que les grilles Konnect : ‹ numéros ›, numéros tous jusqu'à
       six pages, sinon une fenêtre [première, dernière, courante ± 1] avec
       des « … », flèches désactivées aux bornes. */
    function htmlPagination(page, totalPages) {
        if (totalPages <= 1) { return ""; }

        var html = '<button type="button" class="actus-page-btn" data-page="prev"'
            + (page === 0 ? " disabled" : "")
            + ' aria-label="Page précédente">\u2039</button>';

        function numero(i) {
            return '<button type="button" class="actus-page-num'
                + (i === page ? " active" : "") + '" data-page="' + i + '">'
                + (i + 1) + "</button>";
        }

        if (totalPages <= 6) {
            for (var i = 0; i < totalPages; i += 1) { html += numero(i); }
        } else {
            var gardees = {};
            [0, totalPages - 1, page, page - 1, page + 1].forEach(function (p) {
                if (p >= 0 && p < totalPages) { gardees[p] = true; }
            });
            var dernier = -1;
            for (var j = 0; j < totalPages; j += 1) {
                if (gardees[j]) { html += numero(j); dernier = j; }
                else if (dernier !== -2) {
                    html += '<span class="actus-page-ellipse">\u2026</span>';
                    dernier = -2;
                }
            }
        }

        html += '<button type="button" class="actus-page-btn" data-page="next"'
            + (page >= totalPages - 1 ? " disabled" : "")
            + ' aria-label="Page suivante">\u203a</button>';
        return html;
    }

    /* Paire de barres : le même HTML dans N navs (celle du haut dans la
       barre de filtres, celle du bas sous la grille). Le clic n'est branché
       qu'UNE fois par nav. Une nav absente est ignorée : une page qui n'a
       qu'une barre continue de marcher. Renvoie la fonction de rendu
       rendre(page, totalPages). */
    function barresPagination(navs, options) {
        var liste = [];
        (navs || []).forEach(function (nav) {
            if (nav && liste.indexOf(nav) === -1) { liste.push(nav); }
        });
        liste.forEach(function (nav) { brancherPagination(nav, options); });
        return function rendre(page, totalPages) {
            var html = htmlPagination(page, totalPages);
            liste.forEach(function (nav) { nav.innerHTML = html; });
        };
    }

    /* Range la pagination du haut DANS la barre de filtres, juste avant
       l'ancrage (le compteur). On déplace le NŒUD, jamais de copie : même
       principe que le bouton RSS rangé par embed.js. Ne fait rien si la nav
       ou la barre manque, ou si la nav est déjà dans la barre (un second
       appel est donc sans effet). L'ancrage est passé en paramètre parce que
       Bibliothèque Plus nomme son compteur #biblio-plus-compteur. Sans
       ancrage, la nav se pose en fin de barre. */
    function rangerPaginationHaut(nav, barre, ancrage) {
        if (!nav || !barre) { return false; }
        if (barre.contains(nav)) { return false; }
        if (ancrage && barre.contains(ancrage)) {
            ancrage.parentNode.insertBefore(nav, ancrage);
        } else {
            barre.appendChild(nav);
        }
        return true;
    }

    /* options : { page: fn -> n, aller: fn(n), remonter: fn() }.
       Un seul écouteur par nav : un second appel remplace les options sans
       empiler un deuxième écouteur, donc un clic avance toujours d'une page. */
    function brancherPagination(nav, options) {
        if (!nav) { return; }
        nav.kslnPaginationOptions = options;
        if (nav.kslnPaginationBranche) { return; }
        nav.kslnPaginationBranche = true;
        nav.addEventListener("click", function (e) {
            var options = nav.kslnPaginationOptions;
            var bouton = e.target.closest ? e.target.closest("button[data-page]") : null;
            if (!bouton) { return; }
            var cible = bouton.getAttribute("data-page");
            var avant = options.page();
            var apres;
            if (cible === "prev") { apres = Math.max(0, avant - 1); }
            else if (cible === "next") { apres = avant + 1; }
            else { apres = parseInt(cible, 10) || 0; }
            if (apres === avant) { return; }
            options.aller(apres);
            if (options.remonter) {
                options.remonter();
            } else {
                /* Comportement commun aux applications : après un changement
                   de page, on revient à la barre de filtres. C'est ici, dans le
                   socle, pour qu'aucune application ne puisse l'oublier. */
                remonter(nav.closest ? nav.closest(".actus") : nav);
            }
        });
    }

    /* Ramène le haut de l'application sous l'en-tête du site (mode iframe :
       l'en-tête n'existe pas, la marge est alors nulle). En mode embarqué,
       l'iframe a la hauteur de son contenu et c'est la PAGE HÔTE qui défile :
       on lui passe donc la consigne par message, sinon le clic ne remonte
       rien du tout pour le visiteur. */
    function remonter(ancre) {
        if (!ancre) { return; }
        var entete = document.querySelector(".md-header");
        var marge = (entete ? entete.getBoundingClientRect().height : 0) + 8;
        var y = ancre.getBoundingClientRect().top + window.pageYOffset - marge;
        y = Math.max(0, y);
        window.scrollTo(0, y);
        if (window.parent !== window && document.body
                && document.body.classList.contains("ksln-embed")) {
            try {
                window.parent.postMessage(
                    { type: "ksln-embed-scroll", top: y }, "*");
            } catch (err) { /* hôte qui refuse les messages : rien à faire */ }
        }
    }

    window.KslnGrille = {
        echapper: echapper,
        menus: menus, decrire: decrire,
        pagination: {
            html: htmlPagination,
            brancher: brancherPagination,
            barres: barresPagination,
            ranger: rangerPaginationHaut
        },
        remonter: remonter
    };
})();
