/* Page « Bibliothèque » : les documents du dossier Zotero « Documentation
   partagée » en cartes, avec recherche, filtres Dossier / Année / Type,
   interrupteur « non lu / lu », croix « masquer », pagination.

   Ce fichier ne porte QUE ce qui est propre à la bibliothèque : le chargement
   des données, les filtres, le balisage des cartes. Tout le reste vient du
   socle commun des applications (javascripts/grille.js) et de ses styles
   (stylesheets/grille.css, classes .actus-*) : mêmes menus déroulants, même
   interrupteur, même croix, même pagination que la page Actualités. Une
   application nouvelle (les Ateliers) se branche sur les mêmes fichiers.

   Les données sont un fichier statique (../data/bibliotheque.json) : aucune
   requête à Zotero depuis le navigateur, aucune clé d'API.
   Sans #biblio-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("biblio-app");
    if (!app) { return; }

    /* Adresse des données résolue depuis l'emplacement du script : le site
       doit marcher à la racine comme dans un sous-dossier. */
    var script = document.currentScript ||
        document.querySelector('script[src*="bibliotheque.js"]');
    var urlDonnees = script
        ? new URL("../data/bibliotheque.json", script.src)
        : null;

    var grille = app.querySelector("#biblio-grille");
    var vide = app.querySelector(".biblio-vide");
    var pagination = app.querySelector("#biblio-pagination");
    var recherche = app.querySelector("#biblio-recherche");
    var compteurNb = app.querySelector(".biblio-compteur-nb");
    var compteurMot = app.querySelector(".biblio-compteur-mot");
    var compteurLus = app.querySelector(".actus-compteur-non-lus");
    var nonLusNb = app.querySelector(".biblio-non-lus-nb");
    var nonLusMot = app.querySelector(".biblio-non-lus-mot");

    var G = window.KslnGrille;
    if (!G) {
        if (grille) {
            grille.innerHTML = '<p class="biblio-erreur">Le socle des '
                + "applications (grille.js) n'a pas pu être chargé.</p>";
        }
        return;
    }

    var ddDossiers = G.decrire(app.querySelector(".biblio-dd--dossiers"));
    var ddAnnees = G.decrire(app.querySelector(".biblio-dd--annee"));
    var ddTypes = G.decrire(app.querySelector(".biblio-dd--type"));
    var ddAffichage = G.decrire(app.querySelector(".biblio-dd--affichage"));
    var menus = G.menus([ddDossiers, ddAnnees, ddTypes, ddAffichage]);

    /* Mémoire du visiteur. Une clé par application et par état : la
       bibliothèque ne partage pas ses « lus » avec les actualités, et
       changer le sens d'une case impose une nouvelle clé. */
    var CLE_SEULS_LUS = "biblio-lus-seuls.v1";
    var CLE_AFFICHE = "biblio-masquees-seules.v1";

    var afficheMasquees = app.querySelector(".actus-afficher-masquees");
    var afficheMasqueesLabel = app.querySelector(".actus-masque--afficher");
    var caseLus = app.querySelector(".actus-masque-lus");

    var etats = G.etats({
        cleLus: "biblio-lus.v1",
        cleMasquees: "biblio-masquees.v1",
        cleDe: function (carte) { return carte.getAttribute("data-cle"); },
        surChangement: function () { rendre(); }
    });
    etats.brancher(app);

    /* Profil de lecture : les deux boutons qui enregistrent ces réglages
       dans un fichier et les rechargent sur un autre appareil. Construits
       par le socle commun (grille.js), dans l'accordéon de bas de page. */
    G.profil({
        racine: app.querySelector(".actus-info"),
        cles: ["biblio-lus.v1", "biblio-masquees.v1", CLE_SEULS_LUS, CLE_AFFICHE],
        application: "bibliotheque-parlement-isere",
        version: 1,
        prefixe: "profil-bibliotheque-parlement-isere-"
    });

    var PAR_PAGE = 12;
    var pageCourante = 0;

    var dossiers = [];
    var parId = {};
    var items = [];
    var annees = [];
    var types = [];

    var choisisDossiers = {};
    var choisisAnnees = {};
    var choisisTypes = {};
    var filtreTexte = "";
    var seulsLus = false;
    var montrerMasquees = false;
    var minuteur = null;

    /* --- Outils de texte ------------------------------------------ */

    /* Recherche insensible à la casse et aux accents : minuscules, ligatures
       décomposées (œ → oe), apostrophes typographiques ramenées à droite,
       puis retrait des diacritiques par NFD. */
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

    function listeCoches(objet) {
        var liste = [];
        var cle;
        for (cle in objet) {
            if (Object.prototype.hasOwnProperty.call(objet, cle)
                && objet[cle] === true) {
                liste.push(cle);
            }
        }
        return liste;
    }

    /* --- Filtres --------------------------------------------------- */
    function passeDossiers(item) {
        if (!listeCoches(choisisDossiers).length) { return true; }
        /* Le filtre porte sur les dossiers où l'item est RANGÉ (membres
           directs), jamais sur ses ancêtres : décocher « ENSAG » dans
           « Etudes & Rapports » doit retirer les seuls documents d'ENSAG,
           pas les seize documents rangés à la racine du dossier. Cocher un
           parent coche ses descendants (cascade au clic), la sélection
           contient donc toujours les sous-dossiers voulus. */
        var ids = item.dossiers_membres || item.dossiers_ids || [];
        var i;
        for (i = 0; i < ids.length; i += 1) {
            if (choisisDossiers[ids[i]] === true) { return true; }
        }
        return false;
    }

    function passeAnnees(item) {
        if (!listeCoches(choisisAnnees).length) { return true; }
        /* Un document sans année ne sort que si aucune année n'est cochée. */
        if (item.annee === null || item.annee === undefined) { return false; }
        return choisisAnnees[String(item.annee)] === true;
    }

    function passeTypes(item) {
        if (!listeCoches(choisisTypes).length) { return true; }
        return choisisTypes[item.type_slug] === true;
    }

    function passeTexte(item) {
        if (!filtreTexte) { return true; }
        return (item.cherchable || "").indexOf(filtreTexte) !== -1;
    }

    /* La vue du menu « Affichage » : mêmes règles que la page Actualités.
       Décochée, la case des lus ne montre que les non lus ; cochée, que les
       lus. « Afficher les masquées » est une vue EXCLUSIVE. */
    function passeVue(item) {
        var masquee = etats.masquees[item.cle] === true;
        var lu = etats.lus[item.cle] === true;
        if (montrerMasquees) { return masquee; }
        if (masquee) { return false; }
        return seulsLus ? lu : !lu;
    }

    function itemsFiltres() {
        return items.filter(function (item) {
            return passeTexte(item) && passeDossiers(item)
                && passeAnnees(item) && passeTypes(item) && passeVue(item);
        });
    }

    /* --- Cartes ---------------------------------------------------- */
    function cheminComplet(item) {
        var chemin = item.dossier_chemin;
        if (chemin && chemin.length) { return chemin.join(" \u203a "); }
        return item.dossier || "";
    }

    /* Le bandeau du HAUT de carte porte le dossier de PREMIER NIVEAU, la
       racine de l'arbre Zotero où le document est rangé : c'est lui qui
       manquait, le pied de carte n'annonçant que les deux derniers. */
    function dossierPremierNiveau(item) {
        var chemin = item.dossier_chemin;
        if (chemin && chemin.length) { return chemin[0]; }
        var brut = item.dossier || "";
        if (!brut) { return ""; }
        return brut.split(/\s*\u203a\s*/)[0];
    }

    /* Auteurs du pied de carte. Un seul auteur s'écrit en entier, plusieurs
       se résument au premier suivi de « et al. » (demande CEO 13/12/2026).
       Aucun auteur renseigné dans Zotero : le champ n'existe pas, la date
       reste seule dans le pied. */
    function auteursCourts(item) {
        var brut = (item.auteurs || "").replace(/\s+/g, " ").trim();
        if (!brut) { return ""; }
        var noms = brut.split(/\s*[;,]\s*/).filter(function (nom) {
            return nom.length > 0;
        });
        if (noms.length < 2) { return brut; }
        return noms[0] + " et al.";
    }

    function auteursHtml(item) {
        var brut = (item.auteurs || "").replace(/\s+/g, " ").trim();
        if (!brut) { return ""; }
        /* title = la liste entière, le texte reste court dans la carte. */
        return '<span class="biblio-authors" title="' + G.echapper(brut) + '">'
            + G.echapper(auteursCourts(item)) + "</span>";
    }

    function dateAffichee(item) {
        if (item.annee !== null && item.annee !== undefined) {
            return String(item.annee);
        }
        return item.date || "";
    }

    function carteHtml(item) {
        var corps = '<span class="biblio-type biblio-type--'
            + G.echapper(item.type_slug) + '">' + G.echapper(item.type_label)
            + "</span>"
            + '<span class="actus-titre">' + G.echapper(item.titre) + "</span>"
            /* Résumé gardé ENTIER : la troncature à trois lignes est purement
               visuelle (CSS), jamais faite en JavaScript. */
            + (item.resume
                ? '<span class="actus-texte">' + G.echapper(item.resume) + "</span>"
                : "")
            + '<span class="actus-pied">'
            + auteursHtml(item)
            + '<span class="actus-date">' + G.echapper(dateAffichee(item))
            + "</span></span>";

        /* Sans URL : pas de lien, carte non cliquable. Même bloc, en div. */
        if (item.lien) {
            corps = '<a class="actus-card-lien" href="' + G.echapper(item.lien)
                + '" target="_blank" rel="noopener">' + corps + "</a>";
        } else {
            corps = '<div class="actus-card-lien biblio-card-lien--sans">'
                + corps + "</div>";
        }

        var premier = dossierPremierNiveau(item);
        return '<article class="actus-card biblio-card" data-type="'
            + G.echapper(item.type_slug) + '" data-cle="' + G.echapper(item.cle) + '">'
            /* Le chemin complet vit dans le title du signet : le pied de carte
               n'annonce plus le dossier, l'information reste au survol. */
            + (premier
                ? '<span class="biblio-signet" title="'
                    + G.echapper(cheminComplet(item)) + '">'
                    + G.echapper(premier) + "</span>"
                : "")
            + corps
            + G.boutonsEtat()
            + "</article>";
    }

    function cartesDansLaGrille() {
        return Array.prototype.slice.call(grille.querySelectorAll(".actus-card"));
    }

    /* --- Rendu ----------------------------------------------------- */
    /* Une vue « masquées seules » qui ne trouve plus aucune carte masquée
       (dernière carte démasquée, ou profil rechargé sans carte masquée)
       retombe sur la vue normale AVANT de calculer la page : sinon la
       grille resterait vide jusqu'au geste suivant. */
    function verifierVueMasquees() {
        if (!montrerMasquees) { return; }
        var restantes = 0;
        items.forEach(function (item) {
            if (!passeTexte(item) || !passeDossiers(item) || !passeAnnees(item)
                || !passeTypes(item)) { return; }
            if (etats.masquees[item.cle] === true) { restantes += 1; }
        });
        if (restantes > 0) { return; }
        montrerMasquees = false;
        if (afficheMasquees) { afficheMasquees.checked = false; }
        G.ecrireDrapeau(CLE_AFFICHE, false);
    }

    function rendre() {
        if (!grille) { return; }
        verifierVueMasquees();
        var visibles = itemsFiltres();
        var totalPages = Math.max(1, Math.ceil(visibles.length / PAR_PAGE));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }

        var debut = pageCourante * PAR_PAGE;
        var surPage = visibles.slice(debut, debut + PAR_PAGE);

        /* Les cartes des autres pages sont RETIRÉES du DOM, pas masquées :
           la grille ne contient que la douzaine affichée. Les états (lu,
           masquée) sont redessinés après coup : ils vivent dans la mémoire
           du navigateur, pas dans le HTML. */
        var html = "";
        surPage.forEach(function (item) { html += carteHtml(item); });
        grille.innerHTML = html;
        etats.dessinerTout(cartesDansLaGrille());

        if (vide) { vide.hidden = visibles.length !== 0; }
        if (compteurNb) { compteurNb.textContent = String(visibles.length); }
        if (compteurMot) {
            compteurMot.textContent = visibles.length === 1
                ? "document" : "documents";
        }

        majCompteurLus(visibles);
        rendrePagination(totalPages);
        majResumes();
        majComptesAnnees();
        majAffichage();
    }

    function majCompteurLus(visibles) {
        if (!compteurLus || !nonLusNb) { return; }
        var nonLus = 0;
        visibles.forEach(function (item) {
            if (etats.lus[item.cle] !== true) { nonLus += 1; }
        });
        nonLusNb.textContent = String(nonLus);
        if (nonLusMot) {
            nonLusMot.textContent = nonLus === 1 ? "non lu" : "non lus";
        }
        compteurLus.hidden = nonLus === 0 || nonLus === visibles.length;
    }

    /* « Afficher les masquées » n'existe que si la croix a servi : la case et
       sa ligne restent masquées tant qu'aucun document n'est masqué. */
    function majAffichage() {
        var masquees = 0;
        items.forEach(function (item) {
            if (!passeTexte(item) || !passeDossiers(item) || !passeAnnees(item)
                || !passeTypes(item)) { return; }
            if (etats.masquees[item.cle] === true) { masquees += 1; }
        });
        if (afficheMasqueesLabel) { afficheMasqueesLabel.hidden = masquees === 0; }
        if (ddAffichage && ddAffichage.resume) {
            var mot = montrerMasquees ? "masquées seules"
                : (seulsLus ? "lus seuls" : "non lus");
            ddAffichage.resume.textContent = mot;
            ddAffichage.toggle.classList.toggle("actif", montrerMasquees || seulsLus);
        }
    }

    function rendrePagination(totalPages) {
        if (!pagination) { return; }
        pagination.innerHTML = G.pagination.html(pageCourante, totalPages);
    }

    if (pagination) {
        G.pagination.brancher(pagination, {
            page: function () { return pageCourante; },
            aller: function (n) { pageCourante = n; rendre(); },
            remonter: function () {
                G.remonter(app.querySelector(".actus-bar") || app);
            }
        });
    }

    function changerFiltre() {
        pageCourante = 0;
        rendre();
    }

    /* --- Résumés de la barre et comptes des années ------------------ */
    function majResumes() {
        if (ddDossiers) {
            var ids = listeCoches(choisisDossiers);
            if (!ids.length) {
                ddDossiers.resume.textContent = "Tous";
            } else if (ids.length === 1) {
                ddDossiers.resume.textContent = parId[ids[0]]
                    ? parId[ids[0]].nom
                    : "1 dossier";
            } else {
                ddDossiers.resume.textContent = ids.length + " dossiers";
            }
            ddDossiers.toggle.classList.toggle("actif", ids.length > 0);
        }
        if (ddAnnees) {
            var ans = listeCoches(choisisAnnees);
            if (!ans.length) {
                ddAnnees.resume.textContent = "Toutes";
            } else if (ans.length === 1) {
                ddAnnees.resume.textContent = ans[0];
            } else {
                ddAnnees.resume.textContent = ans.length + " années";
            }
            ddAnnees.toggle.classList.toggle("actif", ans.length > 0);
        }
        if (ddTypes) {
            var ts = listeCoches(choisisTypes);
            if (!ts.length) {
                ddTypes.resume.textContent = "Tous";
            } else if (ts.length === 1) {
                ddTypes.resume.textContent = libelleType(ts[0]);
            } else {
                ddTypes.resume.textContent = ts.length + " types";
            }
            ddTypes.toggle.classList.toggle("actif", ts.length > 0);
        }
    }

    function libelleType(slug) {
        var i;
        for (i = 0; i < types.length; i += 1) {
            if (types[i].slug === slug) { return types[i].label; }
        }
        return slug;
    }

    function majComptesAnnees() {
        if (!ddAnnees) { return; }
        var comptes = {};
        items.forEach(function (item) {
            if (!passeTexte(item) || !passeDossiers(item) || !passeTypes(item)) {
                return;
            }
            if (item.annee === null || item.annee === undefined) { return; }
            var an = String(item.annee);
            comptes[an] = (comptes[an] || 0) + 1;
        });
        Array.prototype.forEach.call(
            ddAnnees.menu.querySelectorAll("button[data-annee]"),
            function (bouton) {
                var el = bouton.querySelector(".actus-dd-nb");
                var nb = comptes[bouton.getAttribute("data-annee")] || 0;
                if (el) { el.textContent = nb ? "(" + nb + ")" : ""; }
            });
    }

    /* --- Menu « Dossier » ------------------------------------------ */
    function descendants(id) {
        var liste = [];
        var pile = (parId[id] ? parId[id].enfants.slice() : []);
        while (pile.length) {
            var courant = pile.shift();
            liste.push(courant);
            if (parId[courant]) {
                pile = pile.concat(parId[courant].enfants);
            }
        }
        return liste;
    }

    function majAncetres(id) {
        var courant = parId[id];
        while (courant && courant.parent && parId[courant.parent]) {
            var pere = parId[courant.parent];
            var cases = pere.enfants.map(function (fils) {
                return parId[fils] ? parId[fils].champ : null;
            }).filter(function (c) { return !!c; });
            var coches = 0;
            var melanges = 0;
            cases.forEach(function (c) {
                if (c.checked) { coches += 1; }
                else if (c.indeterminate) { melanges += 1; }
            });
            if (melanges || (coches > 0 && coches < cases.length)) {
                /* Le tiret n'est qu'un AFFICHAGE de la sélection partielle :
                   l'état coché du parent reste celui de l'utilisateur, car
                   il porte les documents rangés directement dans ce dossier.
                   L'abaisser ici ferait disparaître ces documents dès qu'un
                   sous-dossier est décoché. */
                pere.champ.indeterminate = true;
            } else {
                pere.champ.indeterminate = false;
            }
            courant = pere;
        }
    }

    function majChoisisDossiers() {
        choisisDossiers = {};
        dossiers.forEach(function (d) {
            if (d.champ && d.champ.checked) { choisisDossiers[d.id] = true; }
        });
    }

    function construireMenuDossiers() {
        if (!ddDossiers) { return; }
        var html = '<button type="button" class="actus-dd-all">Tout afficher</button>';
        dossiers.forEach(function (d) {
            /* Un dossier sans enfant annonce ses propres documents ;
               un dossier à enfants annonce tout son sous-arbre. */
            var nb = (d.enfants && d.enfants.length) ? d.items_total : d.items;
            var niveau = Math.min(2, Math.max(0, d.profondeur || 0));
            html += '<label class="actus-dd-opt biblio-opt-n' + niveau + '">'
                + '<input type="checkbox" value="' + G.echapper(d.id) + '">'
                + '<span>' + G.echapper(d.nom) + "</span>"
                + '<em class="actus-dd-nb">(' + (nb || 0) + ")</em></label>";
        });
        ddDossiers.menu.innerHTML = html;

        Array.prototype.forEach.call(
            ddDossiers.menu.querySelectorAll('input[type="checkbox"]'),
            function (champ) {
                var d = parId[champ.value];
                if (d) { d.champ = champ; }
            });

        var tout = ddDossiers.menu.querySelector(".actus-dd-all");
        if (tout) {
            tout.addEventListener("click", function () {
                dossiers.forEach(function (d) {
                    if (d.champ) {
                        d.champ.checked = false;
                        d.champ.indeterminate = false;
                    }
                });
                majChoisisDossiers();
                changerFiltre();
            });
        }

        Array.prototype.forEach.call(
            ddDossiers.menu.querySelectorAll('input[type="checkbox"]'),
            function (champ) {
                champ.addEventListener("change", function () {
                    var fils = descendants(champ.value);
                    if (champ.checked) {
                        /* Cocher un parent coche tout son sous-arbre. */
                        champ.indeterminate = false;
                        fils.forEach(function (id) {
                            if (parId[id] && parId[id].champ) {
                                parId[id].champ.checked = true;
                                parId[id].champ.indeterminate = false;
                            }
                        });
                    } else {
                        /* Décocher un parent décoche son sous-arbre. */
                        fils.forEach(function (id) {
                            if (parId[id] && parId[id].champ) {
                                parId[id].champ.checked = false;
                                parId[id].champ.indeterminate = false;
                            }
                        });
                    }
                    /* Remonter la chaîne : un enfant décoché met son parent
                       en état indéterminé. */
                    majAncetres(champ.value);
                    majChoisisDossiers();
                    changerFiltre();
                });
            });
    }

    /* --- Menu « Année » -------------------------------------------- */
    function construireMenuAnnees() {
        if (!ddAnnees) { return; }
        var html = '<div class="actus-dd-dates">';
        annees.forEach(function (an) {
            html += '<button type="button" class="actus-dd-date actus-dd-date--an"'
                + ' data-annee="' + an + '" aria-pressed="false">'
                + "<span>" + an + "</span>"
                + '<span class="actus-dd-nb"></span></button>';
        });
        html += "</div>";
        ddAnnees.menu.innerHTML = html;

        Array.prototype.forEach.call(
            ddAnnees.menu.querySelectorAll("button[data-annee]"),
            function (bouton) {
                bouton.addEventListener("click", function () {
                    var an = bouton.getAttribute("data-annee");
                    if (choisisAnnees[an] === true) {
                        delete choisisAnnees[an];
                    } else {
                        choisisAnnees[an] = true;
                    }
                    var actif = choisisAnnees[an] === true;
                    bouton.classList.toggle("actif", actif);
                    bouton.setAttribute("aria-pressed", actif ? "true" : "false");
                    changerFiltre();
                });
            });
    }

    /* --- Menu « Type » --------------------------------------------- */
    function construireMenuTypes() {
        if (!ddTypes) { return; }
        var html = "";
        types.forEach(function (t) {
            html += '<label class="actus-dd-opt">'
                + '<input type="checkbox" value="' + G.echapper(t.slug) + '">'
                + "<span>" + G.echapper(t.label) + "</span>"
                + '<em class="actus-dd-nb">(' + t.nb + ")</em></label>";
        });
        ddTypes.menu.innerHTML = html;

        Array.prototype.forEach.call(
            ddTypes.menu.querySelectorAll('input[type="checkbox"]'),
            function (champ) {
                champ.addEventListener("change", function () {
                    if (champ.checked) {
                        choisisTypes[champ.value] = true;
                    } else {
                        delete choisisTypes[champ.value];
                    }
                    changerFiltre();
                });
            });
    }

    /* --- Menu « Affichage » : lus et masquées ----------------------- */
    if (caseLus) {
        seulsLus = G.lireDrapeau(CLE_SEULS_LUS, false);
        caseLus.checked = seulsLus;
        caseLus.addEventListener("change", function () {
            seulsLus = caseLus.checked;
            G.ecrireDrapeau(CLE_SEULS_LUS, seulsLus);
            changerFiltre();
        });
    }

    if (afficheMasquees) {
        montrerMasquees = G.lireDrapeau(CLE_AFFICHE, false);
        afficheMasquees.checked = montrerMasquees;
        afficheMasquees.addEventListener("change", function () {
            montrerMasquees = afficheMasquees.checked;
            G.ecrireDrapeau(CLE_AFFICHE, montrerMasquees);
            changerFiltre();
        });
    }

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

    /* --- Préparation des données ----------------------------------- */
    function trier(a, b) {
        var aa = a.annee;
        var bb = b.annee;
        var aVide = (aa === null || aa === undefined);
        var bVide = (bb === null || bb === undefined);
        if (aVide !== bVide) { return aVide ? 1 : -1; }
        if (!aVide && aa !== bb) { return bb - aa; }
        var ta = a.titreNormalise || "";
        var tb = b.titreNormalise || "";
        if (ta < tb) { return -1; }
        if (ta > tb) { return 1; }
        return 0;
    }

    function preparer(donnees) {
        dossiers = (donnees.dossiers || []).slice();
        parId = {};
        dossiers.forEach(function (d) {
            d.enfants = [];
            d.champ = null;
            parId[d.id] = d;
        });
        dossiers.forEach(function (d) {
            if (d.parent && parId[d.parent]) { parId[d.parent].enfants.push(d.id); }
        });

        items = (donnees.items || []).slice();
        items.forEach(function (item) {
            var tags = (item.tags && item.tags.join) ? item.tags.join(" ") : "";
            item.titreNormalise = normaliser(item.titre);
            item.cherchable = normaliser([
                item.titre, item.auteurs, item.resume, item.dossier, tags
            ].join(" "));
        });
        items.sort(trier);

        /* Purge : un document retiré du dossier Zotero ne laisse pas de trace
           dans la mémoire du visiteur. */
        var vivants = {};
        items.forEach(function (item) {
            if (item.cle) { vivants[item.cle] = true; }
        });
        etats.purger(vivants);

        var vues = {};
        annees = [];
        items.forEach(function (item) {
            if (item.annee === null || item.annee === undefined) { return; }
            if (vues[item.annee] === true) { return; }
            vues[item.annee] = true;
            annees.push(item.annee);
        });
        annees.sort(function (a, b) { return b - a; });

        var parType = {};
        types = [];
        items.forEach(function (item) {
            var slug = item.type_slug || "autre";
            if (!parType[slug]) {
                parType[slug] = {
                    slug: slug,
                    label: item.type_label || slug,
                    nb: 0,
                    ordre: types.length
                };
                types.push(parType[slug]);
            }
            parType[slug].nb += 1;
        });
        /* Compte décroissant puis libellé. */
        types.sort(function (a, b) {
            if (a.nb !== b.nb) { return b.nb - a.nb; }
            var la = normaliser(a.label);
            var lb = normaliser(b.label);
            if (la < lb) { return -1; }
            return la > lb ? 1 : 0;
        });

        construireMenuDossiers();
        construireMenuAnnees();
        construireMenuTypes();
        rendre();
    }

    function echec() {
        if (!grille) { return; }
        grille.innerHTML = '<p class="biblio-erreur">Les documents n\'ont'
            + ' pas pu être chargés.</p>';
        if (compteurNb) { compteurNb.textContent = "0"; }
    }

    if (!urlDonnees) { echec(); return; }

    window.fetch(urlDonnees.href).then(function (reponse) {
        if (!reponse.ok) { throw new Error("HTTP " + reponse.status); }
        return reponse.json();
    }).then(function (donnees) {
        preparer(donnees);
    }).catch(function () {
        echec();
    });
}());
