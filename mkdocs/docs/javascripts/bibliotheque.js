/* Page « Bibliothèque » : recherche, menus « Dossier », « Année » et « Type »,
   tri et pagination des documents du dossier Zotero « Documentation partagée ».
   Calque de la page « Actualités » : mêmes gestes, mêmes classes de barre de
   filtres, de cartes et de pagination (actualites.css est réutilisée telle
   quelle), plus trente lignes de styles propres dans bibliotheque.css.
   Les données sont un fichier statique (../data/bibliotheque.json) : aucune
   requête à un serveur, aucun état dans le navigateur.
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

    function decrire(racine) {
        if (!racine) { return null; }
        return {
            racine: racine,
            toggle: racine.querySelector(".actus-dd-toggle"),
            menu: racine.querySelector(".actus-dd-menu"),
            resume: racine.querySelector(".actus-dd-resume")
        };
    }

    var ddDossiers = decrire(app.querySelector(".biblio-dd--dossiers"));
    var ddAnnees = decrire(app.querySelector(".biblio-dd--annee"));
    var ddTypes = decrire(app.querySelector(".biblio-dd--type"));
    var dds = [ddDossiers, ddAnnees, ddTypes].filter(function (d) {
        return !!d && !!d.toggle && !!d.menu;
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
    var minuteur = null;

    /* --- Outils de texte ------------------------------------------ */
    function echapper(v) {
        return String(v === null || v === undefined ? "" : v)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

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

    /* --- Menus déroulants : ouverture, fermeture, Échap ------------ */
    function estOuvert(d) {
        return d.toggle.getAttribute("aria-expanded") === "true";
    }

    function ouvrir(d, etat) {
        d.toggle.setAttribute("aria-expanded", etat ? "true" : "false");
        d.menu.hidden = !etat;
    }

    function fermerAutres(garde) {
        dds.forEach(function (d) { if (d !== garde) { ouvrir(d, false); } });
    }

    dds.forEach(function (d) {
        d.toggle.addEventListener("click", function (e) {
            e.preventDefault();
            var etat = !estOuvert(d);
            fermerAutres(d);
            ouvrir(d, etat);
        });
    });

    document.addEventListener("click", function (e) {
        dds.forEach(function (d) {
            if (estOuvert(d) && !d.racine.contains(e.target)) { ouvrir(d, false); }
        });
    });

    document.addEventListener("keydown", function (e) {
        if (e.key !== "Escape") { return; }
        dds.forEach(function (d) {
            if (estOuvert(d)) {
                ouvrir(d, false);
                d.toggle.focus();
            }
        });
    });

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

    function itemsFiltres() {
        return items.filter(function (item) {
            return passeTexte(item) && passeDossiers(item)
                && passeAnnees(item) && passeTypes(item);
        });
    }

    /* --- Cartes ---------------------------------------------------- */
    function cheminComplet(item) {
        var chemin = item.dossier_chemin;
        if (chemin && chemin.length) { return chemin.join(" \u203a "); }
        return item.dossier || "";
    }

    /* Deux derniers niveaux seulement : « Département de l'Isère › Livrets
       méthodologiques ». Le chemin entier reste dans l'attribut title. */
    function cheminCourt(item) {
        var chemin = item.dossier_chemin;
        if (chemin && chemin.length) {
            return (chemin.length > 2
                ? chemin.slice(chemin.length - 2)
                : chemin).join(" \u203a ");
        }
        var brut = item.dossier || "";
        if (!brut) { return ""; }
        var parts = brut.split(/\s*\u203a\s*/);
        return (parts.length > 2 ? parts.slice(parts.length - 2) : parts).join(" \u203a ");
    }

    function dateAffichee(item) {
        if (item.annee !== null && item.annee !== undefined) {
            return String(item.annee);
        }
        return item.date || "";
    }

    function carteHtml(item) {
        var corps = '<span class="biblio-type biblio-type--'
            + echapper(item.type_slug) + '">' + echapper(item.type_label)
            + "</span>"
            + '<span class="actus-titre">' + echapper(item.titre) + "</span>"
            /* Résumé gardé ENTIER : la troncature à trois lignes est purement
               visuelle (CSS), jamais faite en JavaScript. */
            + (item.resume
                ? '<span class="actus-texte">' + echapper(item.resume) + "</span>"
                : "")
            + '<span class="actus-pied">'
            + '<span class="biblio-dossier" title="'
            + echapper(cheminComplet(item)) + '">'
            + echapper(cheminCourt(item)) + "</span>"
            + '<span class="actus-date">' + echapper(dateAffichee(item))
            + "</span></span>";

        /* Sans URL : pas de lien, carte non cliquable. Même bloc, en div. */
        if (item.lien) {
            corps = '<a class="actus-card-lien" href="' + echapper(item.lien)
                + '" target="_blank" rel="noopener">' + corps + "</a>";
        } else {
            corps = '<div class="actus-card-lien biblio-card-lien--sans">'
                + corps + "</div>";
        }

        return '<article class="actus-card biblio-card" data-type="'
            + echapper(item.type_slug) + '">' + corps + "</article>";
    }

    /* --- Pagination ------------------------------------------------ */
    function remonter() {
        var ancre = app.querySelector(".actus-bar") || app;
        var entete = document.querySelector(".md-header");
        var marge = (entete ? entete.getBoundingClientRect().height : 76) + 8;
        var y = ancre.getBoundingClientRect().top + window.pageYOffset - marge;
        window.scrollTo(0, Math.max(0, y));
    }

    function rendrePagination(totalPages) {
        if (!pagination) { return; }
        if (totalPages <= 1) {
            pagination.innerHTML = "";
            return;
        }

        var html = '<button type="button" class="actus-page-btn" data-page="prev"'
            + (pageCourante === 0 ? " disabled" : "")
            + ' aria-label="Page précédente">\u2039</button>';

        /* Tous les numéros jusqu'à 6 pages, sinon une fenêtre
           [première, dernière, courante ± 1] avec des « … ». */
        if (totalPages <= 6) {
            for (var i = 0; i < totalPages; i += 1) {
                html += '<button type="button" class="actus-page-num'
                    + (i === pageCourante ? " active" : "")
                    + '" data-page="' + i + '">' + (i + 1) + "</button>";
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
                        + (j === pageCourante ? " active" : "")
                        + '" data-page="' + j + '">' + (j + 1) + "</button>";
                    dernier = j;
                } else if (dernier !== -2) {
                    html += '<span class="actus-page-ellipse">\u2026</span>';
                    dernier = -2;
                }
            }
        }

        html += '<button type="button" class="actus-page-btn" data-page="next"'
            + (pageCourante >= totalPages - 1 ? " disabled" : "")
            + ' aria-label="Page suivante">\u203a</button>';

        pagination.innerHTML = html;
    }

    if (pagination) {
        pagination.addEventListener("click", function (e) {
            var bouton = e.target.closest ? e.target.closest("button[data-page]") : null;
            if (!bouton) { return; }
            var cible = bouton.getAttribute("data-page");
            var avant = pageCourante;
            if (cible === "prev") {
                pageCourante = Math.max(0, pageCourante - 1);
            } else if (cible === "next") {
                pageCourante = pageCourante + 1;
            } else {
                pageCourante = parseInt(cible, 10) || 0;
            }
            if (pageCourante !== avant) {
                rendre();
                remonter();
            }
        });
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

    /* --- Rendu ----------------------------------------------------- */
    function rendre() {
        if (!grille) { return; }
        var visibles = itemsFiltres();
        var totalPages = Math.max(1, Math.ceil(visibles.length / PAR_PAGE));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }

        var debut = pageCourante * PAR_PAGE;
        var surPage = visibles.slice(debut, debut + PAR_PAGE);

        /* Les cartes des autres pages sont RETIRÉES du DOM, pas masquées :
           la grille ne contient que la douzaine affichée. */
        var html = "";
        surPage.forEach(function (item) { html += carteHtml(item); });
        grille.innerHTML = html;

        if (vide) { vide.hidden = visibles.length !== 0; }
        if (compteurNb) { compteurNb.textContent = String(visibles.length); }
        if (compteurMot) {
            compteurMot.textContent = visibles.length === 1
                ? "document" : "documents";
        }

        rendrePagination(totalPages);
        majResumes();
        majComptesAnnees();
    }

    function changerFiltre() {
        pageCourante = 0;
        rendre();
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
                + '<input type="checkbox" value="' + echapper(d.id) + '">'
                + '<span>' + echapper(d.nom) + "</span>"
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
                + '<input type="checkbox" value="' + echapper(t.slug) + '">'
                + '<i class="biblio-puce biblio-type--' + echapper(t.slug)
                + '" aria-hidden="true"></i>'
                + "<span>" + echapper(t.label) + "</span>"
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
