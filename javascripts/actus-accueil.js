/* Carrousel de la page d'accueil : les six dernières actualités sur une
   seule ligne, en défilement automatique.
   Le contenu N'EST PAS recopié ici : le script lit la page Actualités
   (même origine) et y prend ses cartes, filtrées avec les réglages du
   visiteur quand il en a enregistré, sinon avec le défaut de la page
   Actualités (window.KSLN_ACTUS, publié par actualites.js). Une seule
   source de vérité pour les articles et pour le défaut de sources.
   Sans le bloc #actus-accueil dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var zone = document.getElementById("actus-accueil");
    if (!zone) { return; }

    var NB = 6;                 /* six dernières actualités (demande CEO) */
    var DELAI = 5000;           /* une carte toutes les 5 secondes */

    /* Repli si actualites.js n'est pas encore arrivé : mêmes noms que le
       menu « Sources » du classeur. La liste vit dans actualites.js. */
    var DEFAUT = ["EPTB Isère", "SYMBHI (Isère et Drac)", "Parlement de la rivière Isère"];
    var conf = window.KSLN_ACTUS || {};
    var sourcesDefaut = conf.sourcesDefaut || DEFAUT;
    var cleSources = conf.cleSources || "actus-sources.v1";
    var cleMasquees = conf.cleMasquees || "actus-masquees.v1";
    var cleDate = conf.cleDate || "actus-date.v1";

    /* Adresse de la page Actualités, déduite de l'emplacement de ce script :
       le site fonctionne à la racine comme dans un sous-dossier. */
    var pageUrl;
    try {
        var moi = (document.currentScript && document.currentScript.src)
            || (document.querySelector('script[src*="actus-accueil"]') || {}).src
            || window.location.href;
        pageUrl = new URL("../pages/documentation/actualites/", moi).href;
    } catch (e) {
        pageUrl = "/pages/documentation/actualites/";
    }

    function lireObjet(cle, defaut) {
        try {
            var brut = window.localStorage.getItem(cle);
            if (!brut) { return defaut; }
            var objet = JSON.parse(brut);
            return (objet && typeof objet === "object") ? objet : defaut;
        } catch (e) { return defaut; }
    }

    function lireTexte(cle) {
        try { return window.localStorage.getItem(cle) || ""; } catch (e) { return ""; }
    }

    function cleDeLien(href) {
        try { return new URL(href, pageUrl).href.split("#")[0]; }
        catch (e) { return (href || "").split("#")[0]; }
    }

    /* Une image du site Actualités s'écrit parfois en chemin relatif
       (/media/logo-parlement-isere.png, /media/sources/…). Ce chemin n'a de
       sens que sur parlement-isere.org : le carrousel est aussi lu depuis le
       WordPress de la vitrine, autre domaine, et l'image y était demandée à
       vitrine.parlement-isere.org/media/… (404), donc le cadre disparaissait.
       On résout donc toute adresse relative contre la page Actualités. */
    function absolu(adresse) {
        if (!adresse) { return ""; }
        if (/^(https?:)?\/\//i.test(adresse) || /^data:/i.test(adresse)) { return adresse; }
        try { return new URL(adresse, pageUrl).href; } catch (e) { return adresse; }
    }

    /* Une carte retenue = sa source est active (préférence du visiteur,
       sinon le défaut), elle tombe dans la période choisie et elle n'a pas
       été masquée depuis la page Actualités.
       Les six retenues sont les plus RÉCENTES par date : la page Actualités
       épingle ses propres annonces en tête de grille quel que soit leur âge,
       un ordre voulu pour la page mais trompeur ici, où « les dernières
       actualités » veut dire les plus récentes. Les cartes sans date
       passent en dernier. */
    function retenir(cartes) {
        var ecartees = lireObjet(cleSources, null);
        var masquees = lireObjet(cleMasquees, {}) || {};
        var periode = lireTexte(cleDate);
        var gardees = cartes.filter(function (carte) {
            var source = carte.getAttribute("data-source") || "";
            if (ecartees) {
                if (ecartees[source] === true) { return false; }
            } else if (sourcesDefaut.indexOf(source) === -1) {
                return false;
            }
            var jour = carte.getAttribute("data-jour") || "";
            if (periode && jour.indexOf(periode) !== 0) { return false; }
            var lien = carte.querySelector(".actus-card-lien");
            var href = lien ? lien.getAttribute("href") : "";
            if (!href) { return false; }
            return masquees[cleDeLien(href)] !== true;
        });
        gardees.sort(function (a, b) {
            var ja = a.getAttribute("data-jour") || "";
            var jb = b.getAttribute("data-jour") || "";
            if (ja === jb) { return 0; }
            if (!ja) { return 1; }
            if (!jb) { return -1; }
            return ja < jb ? 1 : -1;
        });
        return gardees.slice(0, NB);
    }

    function element(balise, classe, texte) {
        var el = document.createElement(balise);
        if (classe) { el.className = classe; }
        if (texte !== undefined) { el.textContent = texte; }
        return el;
    }

    function construire(carte) {
        var lien = carte.querySelector(".actus-card-lien");
        var a = element("a", "actus-accueil-carte");
        a.href = lien.getAttribute("href");
        a.target = "_blank";
        a.rel = "noopener";
        a.setAttribute("role", "listitem");

        var vignette = carte.querySelector(".actus-vignette");
        var adresse = absolu(vignette ? (vignette.getAttribute("src") || "") : "");
        if (adresse) {
            var cadre = element("span", "actus-accueil-vignette");
            /* Visuel de remplacement (logo du média) : l'image doit être vue
               en entier, et parfois sur un panneau sombre. Les classes sont
               recopiées depuis la carte de la page Actualités. */
            if (vignette.classList.contains("actus-vignette--defaut")) {
                cadre.className += " actus-accueil-vignette--defaut";
                if (vignette.classList.contains("actus-vignette--sombre")) {
                    cadre.className += " actus-accueil-vignette--sombre";
                }
            }
            var img = document.createElement("img");
            img.alt = "";
            img.loading = "lazy";
            img.setAttribute("referrerpolicy", "no-referrer");
            /* Une image refusée par le site source ne laisse pas de trou : on
               tente d'abord le visuel du média (data-defaut, posé par le
               générateur), et seulement s'il échoue aussi on retire le cadre. */
            var secours = absolu(vignette.getAttribute("data-defaut"));
            img.onerror = function () {
                if (secours && img.getAttribute("src") !== secours) {
                    cadre.className += " actus-accueil-vignette--defaut";
                    if (vignette.getAttribute("data-sombre")) {
                        cadre.className += " actus-accueil-vignette--sombre";
                    }
                    img.src = secours;
                    return;
                }
                if (cadre.parentNode) { cadre.parentNode.removeChild(cadre); }
            };
            img.src = adresse;
            cadre.appendChild(img);
            a.appendChild(cadre);
        }

        var corps = element("span", "actus-accueil-corps");
        corps.appendChild(element("span", "actus-accueil-source",
            carte.getAttribute("data-source") || ""));
        var titre = carte.querySelector(".actus-titre");
        corps.appendChild(element("span", "actus-accueil-titre",
            titre ? titre.textContent : ""));
        var date = carte.querySelector(".actus-date");
        corps.appendChild(element("span", "actus-accueil-date",
            date ? date.textContent : ""));
        a.appendChild(corps);
        return a;
    }

    function demarrer(html) {
        var doc = new DOMParser().parseFromString(html, "text/html");
        var cartes = Array.prototype.slice.call(doc.querySelectorAll(".actus-card"));
        var retenues = retenir(cartes);
        /* Aucune actualité retenue (page pas encore publiée, réseau coupé) :
           le bloc disparaît, le bouton « Plus d'actualités » reste. */
        if (!retenues.length) { zone.hidden = true; return; }

        var rail = element("div", "actus-accueil-rail");
        rail.tabIndex = 0;
        rail.setAttribute("role", "list");
        rail.setAttribute("aria-label", "Dernières actualités");
        retenues.forEach(function (carte) { rail.appendChild(construire(carte)); });

        zone.innerHTML = "";
        zone.appendChild(rail);

        /* --- Défilement automatique ------------------------------- */
        var index = 0;
        var minuterie = null;
        var fige = false;   /* le visiteur a pris la main : on s'arrête */
        var calme = window.matchMedia
            && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function pas() {
            var premiere = rail.querySelector(".actus-accueil-carte");
            if (!premiere) { return 0; }
            var style = window.getComputedStyle(rail);
            var ecart = parseFloat(style.columnGap || style.gap || "0") || 0;
            return premiere.getBoundingClientRect().width + ecart;
        }

        function pasVue() {
            var p = pas();
            return p > 0 ? Math.max(1, Math.round((rail.clientWidth + 1) / p)) : 1;
        }

        function maxIndex() { return Math.max(0, retenues.length - pasVue()); }

        function aller(i) {
            var m = maxIndex();
            index = i < 0 ? m : (i > m ? 0 : i);
            try {
                rail.scrollTo({ left: index * pas(), behavior: calme ? "auto" : "smooth" });
            } catch (e) { rail.scrollLeft = index * pas(); }
        }

        function suivant() { aller(index + 1); }

        function lancer() {
            if (calme || fige || minuterie) { return; }
            minuterie = window.setInterval(suivant, DELAI);
        }

        function arreter() {
            if (minuterie) { window.clearInterval(minuterie); minuterie = null; }
        }

        function prendreMain() { fige = true; arreter(); }

        rail.addEventListener("pointerenter", arreter);
        rail.addEventListener("pointerleave", lancer);
        rail.addEventListener("focusin", arreter);
        rail.addEventListener("focusout", lancer);
        rail.addEventListener("pointerdown", prendreMain);
        rail.addEventListener("wheel", prendreMain, { passive: true });
        rail.addEventListener("touchstart", prendreMain, { passive: true });
        rail.addEventListener("keydown", function (e) {
            if (e.key === "ArrowRight") { prendreMain(); aller(index + 1); }
            if (e.key === "ArrowLeft") { prendreMain(); aller(index - 1); }
        });

        /* La position du rail fait foi : un geste au doigt ou à la molette
           met index à jour, donc la reprise automatique repart de là. */
        rail.addEventListener("scroll", function () {
            var p = pas();
            if (p > 0) { index = Math.min(maxIndex(), Math.max(0, Math.round(rail.scrollLeft / p))); }
            var auDebut = rail.scrollLeft <= 2;
            var aLaFin = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
            if (flechePrec) { flechePrec.disabled = auDebut; }
            if (flecheSuiv) { flecheSuiv.disabled = aLaFin; }
        });

        /* Deux flèches discrètes pour l'ordinateur, où le glissement
           horizontal n'est pas naturel. Masquées en CSS sur téléphone,
           où le doigt suffit. */
        function fleche(sens) {
            var b = element("button", "actus-accueil-fleche actus-accueil-fleche--"
                + (sens < 0 ? "prec" : "suiv"), sens < 0 ? "\u2039" : "\u203a");
            b.type = "button";
            b.setAttribute("aria-label", sens < 0 ? "Actualité précédente" : "Actualité suivante");
            b.addEventListener("click", function () {
                prendreMain();
                aller(index + sens);
            });
            return b;
        }

        var flechePrec = fleche(-1);
        var flecheSuiv = fleche(1);
        flechePrec.disabled = true;
        zone.appendChild(flechePrec);
        zone.appendChild(flecheSuiv);

        document.addEventListener("visibilitychange", function () {
            if (document.hidden) { arreter(); } else { lancer(); }
        });
        lancer();
    }

    if (!window.fetch || !window.DOMParser) { zone.hidden = true; return; }

    window.fetch(pageUrl, { credentials: "same-origin" })
        .then(function (reponse) {
            if (!reponse.ok) { throw new Error("HTTP " + reponse.status); }
            return reponse.text();
        })
        .then(function (html) {
            try { demarrer(html); }
            catch (e) { zone.hidden = true; }
        })
        .catch(function () { zone.hidden = true; });
}());
