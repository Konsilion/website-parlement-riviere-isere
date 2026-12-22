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

        /* Pourquoi la phase de CAPTURE : un écouteur posé plus bas dans la page
           (l'interrupteur « lu », la croix « masquer ») appelle
           stopPropagation, et le clic n'arrive alors jamais jusqu'à document en
           phase de bouillonnement. Mesuré : menu ouvert + clic sur un
           interrupteur = menu resté ouvert. En capture, personne ne peut nous
           couper la route.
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

    /* --- Profil de lecture : sauvegarde et restauration --------------
       Les réglages du visiteur (ce qui est lu, masqué, ses filtres) vivent
       dans le localStorage du navigateur : le site est statique, il n'y a
       ni compte ni serveur. Ces deux boutons en font un petit fichier
       .json téléchargé, puis le rechargent sur un autre appareil. Aucune
       donnée ne part vers le Parlement.

       Le bloc est construit ICI, jamais dans le gabarit d'une application :
       la page n'a pas à le porter, et une page déjà en ligne le reçoit dès
       l'arrivée de ce fichier.

       options : { racine: l'accordéon .actus-info de la page,
                   cles: tableau des clés localStorage à sauver,
                   application: nom d'application inscrit dans le fichier,
                   version: numéro de format (à incrémenter s'il change),
                   prefixe: début du nom du fichier téléchargé }
       Sans accordéon dans la page, ne fait rien et renvoie null. */
    function profil(options) {
        var o = options || {};
        var racine = o.racine;
        if (!racine) { return null; }
        var cles = o.cles || [];
        var application = o.application || "parlement-isere";
        var version = o.version || 1;
        var prefixe = o.prefixe || "profil-lecture-parlement-isere-";

        var zone = document.createElement("div");
        zone.className = "actus-profil";

        var note = document.createElement("p");
        note.className = "actus-profil-note";
        note.textContent = "Pour retrouver ces réglages sur un autre appareil,"
            + " enregistrez-les dans un fichier, puis rechargez ce fichier là-bas.";

        var btnSauver = document.createElement("button");
        btnSauver.type = "button";
        btnSauver.className = "actus-profil-btn";
        btnSauver.textContent = "Enregistrer mes réglages";

        var btnRestaurer = document.createElement("button");
        btnRestaurer.type = "button";
        btnRestaurer.className = "actus-profil-btn";
        btnRestaurer.textContent = "Recharger un fichier";

        var champ = document.createElement("input");
        champ.type = "file";
        champ.accept = ".json,application/json";
        /* Masqué visuellement, mais PAS en display:none : certains
           navigateurs refusent d'ouvrir le sélecteur sur un champ caché. */
        champ.className = "actus-profil-champ";
        champ.setAttribute("aria-hidden", "true");
        champ.tabIndex = -1;

        var message = document.createElement("p");
        message.className = "actus-profil-message";
        message.setAttribute("role", "status");
        message.hidden = true;

        zone.appendChild(btnSauver);
        zone.appendChild(btnRestaurer);
        zone.appendChild(champ);
        racine.appendChild(note);
        racine.appendChild(zone);
        racine.appendChild(message);

        function dire(texte) {
            message.textContent = texte;
            message.hidden = false;
        }

        btnSauver.addEventListener("click", function () {
            var reglages = {};
            cles.forEach(function (cle) {
                var valeur = null;
                try { valeur = window.localStorage.getItem(cle); } catch (e) {}
                if (typeof valeur !== "string") { return; }
                /* Les états (lus, masqués) sont des objets JSON : le fichier
                   les garde lisibles, le rechargement les remet en texte. */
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
                application: application,
                version: version,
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
            lien.download = prefixe + jour.getFullYear() + "-" + mois
                + "-" + numero + ".json";
            document.body.appendChild(lien);
            lien.click();
            document.body.removeChild(lien);
            window.setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
            dire("Fichier téléchargé. Gardez-le : il recharge vos réglages"
                + " sur un autre appareil.");
        });

        btnRestaurer.addEventListener("click", function () {
            champ.value = "";
            champ.click();
        });

        champ.addEventListener("change", function () {
            var fichier = champ.files && champ.files[0];
            if (!fichier) { return; }
            var lecteur = new FileReader();
            lecteur.onload = function () {
                var paquet = null;
                try { paquet = JSON.parse(String(lecteur.result)); } catch (e) {}
                var reglages = paquet && paquet.reglages;
                if (!reglages || typeof reglages !== "object") {
                    dire("Ce fichier n'est pas un profil de lecture du"
                        + " Parlement. Vos réglages n'ont pas changé.");
                    return;
                }
                /* Un fichier d'une AUTRE application n'a aucune de nos clés :
                   le recharger effacerait les réglages en place, donc on
                   refuse au lieu de tout vider. */
                var reconnue = cles.some(function (cle) {
                    return reglages[cle] !== undefined;
                });
                if (!reconnue) {
                    dire("Ce fichier vient d'une autre page du site."
                        + " Vos réglages n'ont pas changé.");
                    return;
                }
                if (!window.confirm("Remplacer vos réglages actuels par ceux du"
                        + " fichier ?")) { return; }
                try {
                    cles.forEach(function (cle) {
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
                    dire("Votre navigateur a refusé d'enregistrer le fichier.");
                    return;
                }
                window.location.reload();
            };
            lecteur.onerror = function () {
                dire("Le fichier n'a pas pu être lu.");
            };
            lecteur.readAsText(fichier);
        });

        return { zone: zone, message: message };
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
        lireObjet: lireObjet, ecrireObjet: ecrireObjet,
        lireDrapeau: lireDrapeau, ecrireDrapeau: ecrireDrapeau,
        menus: menus, decrire: decrire,
        boutonsEtat: boutonsEtat, etats: etats,
        profil: profil,
        pagination: {
            html: htmlPagination,
            brancher: brancherPagination,
            barres: barresPagination,
            ranger: rangerPaginationHaut
        },
        remonter: remonter
    };
})();
