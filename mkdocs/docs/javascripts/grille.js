/* ------------------------------------------------------------------
   grille.js — socle commun des applications en cartes du site.
   ------------------------------------------------------------------
   Ce que TOUTES les applications font de la même façon : ouvrir et fermer
   les menus de filtres, retenir ce que le visiteur a lu ou masqué, dessiner
   l'état d'une carte, découper une liste en pages.

   Les applications ne réécrivent plus ces mécaniques : elles décrivent leurs
   données et leur balisage (classes .actus-*), puis appellent ce fichier.

       var menus = KslnGrille.menus([racineMenu1, racineMenu2]);
       var etats = KslnGrille.etats({
           cleLus: "biblio-lus.v1", cleMasquees: "biblio-masquees.v1",
           cleDe: function (carte) { return carte.getAttribute("data-cle"); },
           surChangement: function () { rendre(); }
       });
       etats.brancher(app);                     // clics sur l'interrupteur et la croix
       nav.innerHTML = KslnGrille.pagination.html(page, totalPages);
       KslnGrille.pagination.brancher(nav, {page: ..., aller: ..., remonter: ...});

   Les clés de mémoire sont PROPRES à chaque application : la bibliothèque ne
   partage pas ses « lus » avec les actualités. Une clé par application et par
   état, suffixée .v1 : changer le sens d'un état impose une nouvelle clé,
   sinon le visiteur retrouve l'inverse de ce qu'il a choisi.
   ------------------------------------------------------------------ */
(function () {
    "use strict";

    if (window.KslnGrille) { return; }

    function echapper(texte) {
        return String(texte === null || texte === undefined ? "" : texte)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;")
            .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    /* --- Mémoire du navigateur ------------------------------------ */

    function lireObjet(cle) {
        try {
            var brut = window.localStorage.getItem(cle);
            var objet = brut ? JSON.parse(brut) : {};
            return (objet && typeof objet === "object") ? objet : {};
        } catch (e) { return {}; }
    }

    function ecrireObjet(cle, objet) {
        try { window.localStorage.setItem(cle, JSON.stringify(objet)); } catch (e) {}
    }

    function lireDrapeau(cle, defaut) {
        try {
            var brut = window.localStorage.getItem(cle);
            return brut === null ? defaut : brut === "1";
        } catch (e) { return defaut; }
    }

    function ecrireDrapeau(cle, valeur) {
        try { window.localStorage.setItem(cle, valeur ? "1" : "0"); } catch (e) {}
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

    function menus(racines) {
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

        document.addEventListener("click", function (e) {
            dds.forEach(function (d) {
                if (ouvert(d) && !d.racine.contains(e.target)) { ouvrir(d, false); }
            });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key !== "Escape") { return; }
            dds.forEach(function (d) {
                if (ouvert(d)) { ouvrir(d, false); d.toggle.focus(); }
            });
        });

        return {
            liste: dds, ouvert: ouvert, ouvrir: ouvrir,
            basculer: basculer, fermerAutres: fermerAutres, fermerTout: fermerTout
        };
    }

    /* --- États d'une carte : non lu / lu, masquée ----------------- */

    /* Le balisage d'une carte porte l'interrupteur et la croix ; l'état vit
       dans le bouton (jamais dans le lien de la carte, un bouton dans un <a>
       serait invalide). */
    function boutonsEtat() {
        return '<div class="actus-etats">'
            + '<button type="button" class="actus-switch" role="switch"'
            + ' aria-checked="false" title="Marquer comme lu">'
            + '<span class="actus-switch-piste" aria-hidden="true">'
            + '<span class="actus-switch-bouton"></span></span>'
            + '<span class="actus-switch-mot">non lu</span></button>'
            + '<button type="button" class="actus-masquer" role="switch"'
            + ' aria-checked="false" title="Masquer cette carte">'
            + '<svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true">'
            + '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor"'
            + ' stroke-width="2.4" stroke-linecap="round"/></svg>'
            + '<span class="actus-masquer-mot">masquer</span></button>'
            + '</div>';
    }

    function etats(options) {
        var o = options || {};
        var lus = lireObjet(o.cleLus);
        var masquees = lireObjet(o.cleMasquees);
        var signaler = o.surChangement || function () {};

        function cle(carte) {
            return o.cleDe ? o.cleDe(carte) : "";
        }

        function estLu(carte) { return lus[cle(carte)] === true; }
        function estMasquee(carte) { return masquees[cle(carte)] === true; }

        /* Purge : un document sorti du jeu de données ne laisse pas de trace
           (les ensembles grandiraient sinon indéfiniment). */
        function purger(vivants) {
            [lus, masquees].forEach(function (ensemble) {
                var touche = false;
                Object.keys(ensemble).forEach(function (k) {
                    if (vivants !== true && vivants[k] !== true) {
                        delete ensemble[k];
                        touche = true;
                    }
                });
                if (touche) {
                    if (ensemble === lus) { ecrireObjet(o.cleLus, lus); }
                    else { ecrireObjet(o.cleMasquees, masquees); }
                }
            });
        }

        function dessiner(carte) {
            var lu = estLu(carte);
            var masquee = estMasquee(carte);
            carte.classList.toggle("est-lu", lu);
            carte.classList.toggle("est-masquee", masquee);

            Array.prototype.forEach.call(
                carte.querySelectorAll(".actus-switch"), function (b) {
                    b.classList.toggle("actif", lu);
                    b.setAttribute("aria-checked", lu ? "true" : "false");
                    b.title = lu ? "Marquer comme non lu" : "Marquer comme lu";
                    var mot = b.querySelector(".actus-switch-mot");
                    if (mot) { mot.textContent = lu ? "lu" : "non lu"; }
                });

            Array.prototype.forEach.call(
                carte.querySelectorAll(".actus-masquer"), function (b) {
                    b.classList.toggle("actif", masquee);
                    b.setAttribute("aria-checked", masquee ? "true" : "false");
                    b.title = masquee ? "Afficher cette carte" : "Masquer cette carte";
                    var mot = b.querySelector(".actus-masquer-mot");
                    if (mot) { mot.textContent = masquee ? "masquée" : "masquer"; }
                });
        }

        function basculerLu(carte) {
            var k = cle(carte);
            if (!k) { return; }
            if (lus[k] === true) { delete lus[k]; } else { lus[k] = true; }
            ecrireObjet(o.cleLus, lus);
            dessiner(carte);
            signaler("lu", carte);
        }

        function basculerMasquee(carte) {
            var k = cle(carte);
            if (!k) { return; }
            if (masquees[k] === true) { delete masquees[k]; } else { masquees[k] = true; }
            ecrireObjet(o.cleMasquees, masquees);
            dessiner(carte);
            signaler("masquee", carte);
        }

        /* Un seul écouteur pour toute la grille : les cartes vont et viennent
           au fil des pages et des filtres, un écouteur par carte se perdrait. */
        function brancher(racine) {
            if (!racine) { return; }
            racine.addEventListener("click", function (e) {
                var cible = e.target;
                if (!cible || !cible.closest) { return; }
                var interrupteur = cible.closest(".actus-switch");
                var croix = cible.closest(".actus-masquer");
                if (!interrupteur && !croix) { return; }
                e.preventDefault();
                e.stopPropagation();
                var carte = (interrupteur || croix).closest(".actus-card");
                if (!carte) { return; }
                if (croix) { basculerMasquee(carte); } else { basculerLu(carte); }
            });
        }

        function compter(cartes) {
            var nonLus = 0;
            var masqueesNb = 0;
            cartes.forEach(function (carte) {
                if (!estLu(carte)) { nonLus += 1; }
                if (estMasquee(carte)) { masqueesNb += 1; }
            });
            return { nonLus: nonLus, masquees: masqueesNb };
        }

        return {
            lus: lus, masquees: masquees,
            estLu: estLu, estMasquee: estMasquee,
            dessiner: dessiner, dessinerTout: function (cartes) { cartes.forEach(dessiner); },
            basculerLu: basculerLu, basculerMasquee: basculerMasquee,
            brancher: brancher, purger: purger, compter: compter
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

    /* options : { page: fn -> n, aller: fn(n), remonter: fn() } */
    function brancherPagination(nav, options) {
        if (!nav) { return; }
        nav.addEventListener("click", function (e) {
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
            if (options.remonter) { options.remonter(); }
        });
    }

    /* Ramène le haut de l'application sous l'en-tête du site (mode iframe :
       l'en-tête n'existe pas, la marge est alors nulle). */
    function remonter(ancre) {
        if (!ancre) { return; }
        var entete = document.querySelector(".md-header");
        var marge = (entete ? entete.getBoundingClientRect().height : 0) + 8;
        var y = ancre.getBoundingClientRect().top + window.pageYOffset - marge;
        window.scrollTo(0, Math.max(0, y));
    }

    window.KslnGrille = {
        echapper: echapper,
        lireObjet: lireObjet, ecrireObjet: ecrireObjet,
        lireDrapeau: lireDrapeau, ecrireDrapeau: ecrireDrapeau,
        menus: menus, decrire: decrire,
        boutonsEtat: boutonsEtat, etats: etats,
        pagination: { html: htmlPagination, brancher: brancherPagination },
        remonter: remonter
    };
})();
