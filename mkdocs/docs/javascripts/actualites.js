/* Page « Actualités » : filtre de sources et interrupteur « non lu / lu ».
   Le site est statique : les états de lecture vivent dans le localStorage du
   visiteur, jamais sur un serveur. Sans #actus-app dans la page, ce script ne
   fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("actus-app");
    if (!app) { return; }

    var dd = app.querySelector(".actus-dd");
    var toggle = app.querySelector(".actus-dd-toggle");
    var menu = app.querySelector(".actus-dd-menu");
    var toutBtn = app.querySelector(".actus-dd-all");
    var resume = app.querySelector(".actus-dd-resume");
    var compteur = app.querySelector(".actus-compteur-nb");
    var compteurMot = app.querySelector(".actus-compteur-mot");
    var compteurLus = app.querySelector(".actus-compteur-non-lus");
    var compteurLusNb = app.querySelector(".actus-non-lus-nb");
    var compteurLusMot = app.querySelector(".actus-non-lus-mot");
    var masqueLus = app.querySelector(".actus-masque-lus");
    var masqueLusLabel = app.querySelector(".actus-masque");
    var vide = app.querySelector(".actus-vide");
    var cartes = Array.prototype.slice.call(app.querySelectorAll(".actus-card"));
    if (!dd || !toggle || !menu || !cartes.length) { return; }

    var cases = Array.prototype.slice.call(menu.querySelectorAll('input[type="checkbox"]'));

    var CLE_LUS = "actus-lus.v1";
    var CLE_MASQUE = "actus-masquer-lus.v1";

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
        try { return window.localStorage.getItem(CLE_MASQUE) === "1"; } catch (e) { return false; }
    }

    function ecrireMasque(etat) {
        try {
            if (etat) { window.localStorage.setItem(CLE_MASQUE, "1"); }
            else { window.localStorage.removeItem(CLE_MASQUE); }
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

    /* Purge : un article sorti du flux ne laisse pas de trace. */
    var vivants = {};
    cartes.forEach(function (carte) { vivants[cleDe(carte)] = true; });
    var purge = false;
    Object.keys(lus).forEach(function (k) {
        if (vivants[k] !== true) { delete lus[k]; purge = true; }
    });
    if (purge) { ecrireLus(lus); }

    /* --- Rendu de l'état d'une carte ------------------------------ */
    function estLu(carte) { return lus[cleDe(carte)] === true; }

    function dessiner(carte) {
        var lu = estLu(carte);
        carte.classList.toggle("est-lu", lu);

        /* Interrupteur : position et libellé suivent l'état. */
        var interrupteurs = carte.querySelectorAll(".actus-switch");
        Array.prototype.forEach.call(interrupteurs, function (b) {
            b.classList.toggle("actif", lu);
            b.setAttribute("aria-checked", lu ? "true" : "false");
            b.title = lu ? "Marquer comme non lu" : "Marquer comme lu";
            var mot = b.querySelector(".actus-switch-mot");
            if (mot) { mot.textContent = lu ? "lu" : "non lu"; }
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

    /* --- Filtre des sources + « masquer les lus » ----------------- */
    function ouvert() { return toggle.getAttribute("aria-expanded") === "true"; }

    function ouvrir(etat) {
        toggle.setAttribute("aria-expanded", etat ? "true" : "false");
        menu.hidden = !etat;
    }

    function filtre() {
        var actives = {};
        cases.forEach(function (c) { if (c.checked) { actives[c.value] = true; } });
        var total = cases.length;

        /* « Masquer les lus » n'a de sens que si un article est lu. */
        var lusTotal = cartes.filter(estLu).length;
        if (masqueLusLabel) { masqueLusLabel.hidden = lusTotal === 0; }
        if (masqueLus && lusTotal === 0 && masqueLus.checked) {
            masqueLus.checked = false;
            ecrireMasque(false);
        }

        var masquer = masqueLus ? masqueLus.checked : false;
        var nb = 0;
        var nonLus = 0;

        cartes.forEach(function (carte) {
            var parSource = actives[carte.getAttribute("data-source")] === true;
            var lu = estLu(carte);
            var visible = parSource && !(masquer && lu);
            carte.hidden = !visible;
            if (visible) {
                nb += 1;
                if (!lu) { nonLus += 1; }
            }
        });

        if (compteur) { compteur.textContent = String(nb); }
        if (compteurMot) { compteurMot.textContent = nb === 1 ? "article" : "articles"; }
        if (compteurLus && compteurLusNb) {
            compteurLusNb.textContent = String(nonLus);
            if (compteurLusMot) {
                compteurLusMot.textContent = nonLus === 1 ? "non lu" : "non lus";
            }
            compteurLus.hidden = nb === nonLus;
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
    }

    /* --- Interactions -------------------------------------------- */
    app.addEventListener("click", function (e) {
        var cible = e.target;
        if (!cible || !cible.closest) { return; }
        var interrupteur = cible.closest(".actus-switch");
        var bouton = cible.closest(".actus-etat");
        if (!interrupteur && !bouton) { return; }
        e.preventDefault();
        e.stopPropagation();
        var carte = (interrupteur || bouton).closest(".actus-card");
        if (!carte) { return; }
        var cle = cleDe(carte);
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
        ouvrir(!ouvert());
    });

    cases.forEach(function (c) { c.addEventListener("change", filtre); });

    if (toutBtn) {
        toutBtn.addEventListener("click", function () {
            cases.forEach(function (c) { c.checked = true; });
            filtre();
        });
    }

    if (masqueLus) {
        masqueLus.checked = lireMasque();
        masqueLus.addEventListener("change", function () {
            ecrireMasque(masqueLus.checked);
            filtre();
        });
    }

    document.addEventListener("click", function (e) {
        if (ouvert() && !dd.contains(e.target)) { ouvrir(false); }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && ouvert()) {
            ouvrir(false);
            toggle.focus();
        }
    });

    filtre();
})();
