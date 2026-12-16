/* Page « Agendas » : les deux agendas partagés du Parlement (les rendez-vous
   du collectif et la veille territoriale) en cartes, avec filtre par agenda,
   filtre de période et pagination.

   Ce fichier ne porte QUE ce qui est propre aux agendas : le chargement des
   données, les deux filtres, le balisage d'une carte. Les menus déroulants et
   la pagination viennent du socle commun des applications
   (javascripts/grille.js) et leurs styles de stylesheets/grille.css.

   Les données sont un fichier statique (../data/agendas.json), écrit par
   scripts/agendas_caldav.py : aucune requête à Nextcloud depuis le navigateur,
   aucun identifiant, aucun mot de passe.

   SÉCURITÉ : tout le contenu vient d'un calendrier, donc d'un champ libre.
   Rien n'est écrit par `innerHTML` sauf la pagination du socle : les cartes se
   construisent avec `createElement` et `textContent`.

   Sans #agendas-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("agendas-app");
    if (!app) { return; }

    var script = document.currentScript ||
        document.querySelector('script[src*="agendas.js"]');
    var urlDonnees = script ? new URL("../data/agendas.json", script.src) : null;

    var grille = app.querySelector("#agendas-grille");
    var vide = app.querySelector(".agendas-vide");
    var pagination = app.querySelector("#agendas-pagination");
    var compteurNb = app.querySelector(".agendas-compteur-nb");
    var compteurMot = app.querySelector(".agendas-compteur-mot");

    var ddAgendas = app.querySelector("#agendas-dd-agendas");
    var ddPeriode = app.querySelector("#agendas-dd-periode");

    var G = window.KslnGrille;
    if (!G) {
        erreur("Le socle des applications (grille.js) n'a pas pu être chargé.");
        return;
    }

    /* Huit cartes par page : une carte d'agenda est plus haute qu'un article
       (date, lieu, description), huit tiennent sur un écran de bureau. */
    var PAR_PAGE = 8;
    var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet",
        "août", "septembre", "octobre", "novembre", "décembre"];

    var pageCourante = 0;
    var filtreAgenda = "";
    var periode = "avenir";
    var evenements = [];
    var agendas = [];
    var agendasParCle = {};

    /* --- Outils --------------------------------------------------- */

    function el(tag, classe, texte) {
        var noeud = document.createElement(tag);
        if (classe) { noeud.className = classe; }
        if (texte !== undefined && texte !== null) { noeud.textContent = texte; }
        return noeud;
    }

    function normaliser(v) {
        var s = (v === null || v === undefined) ? "" : String(v).toLowerCase();
        s = s.replace(/\u0153/g, "oe").replace(/\u00e6/g, "ae");
        if (s.normalize) { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
        return s;
    }

    /* Date d'un événement, en heure locale du visiteur : le JSON porte des
       dates avec décalage horaire, le navigateur les replace dans son fuseau. */
    function dateDe(e) { return new Date(e.debut); }
    function dateFin(e) { return new Date(e.fin || e.debut); }

    function paragraphes(texte) {
        return String(texte || "").split(/\n\s*\n/)
            .map(function (b) { return b.replace(/\s+/g, " ").trim(); })
            .filter(function (b) { return b.length > 0; });
    }

    /* --- Une carte ------------------------------------------------- */

    function quand(e) {
        var date = dateDe(e);
        var bloc = el("div", "agendas-quand");
        bloc.appendChild(el("span", "agendas-jour", String(date.getDate())));
        bloc.appendChild(el("span", "agendas-mois", MOIS[date.getMonth()].slice(0, 4) + "."));
        if (date.getFullYear() !== new Date().getFullYear()) {
            bloc.appendChild(el("span", "agendas-annee", String(date.getFullYear())));
        }
        return bloc;
    }

    function meta(e) {
        var date = dateDe(e);
        var fin = dateFin(e);
        var morceaux = [];
        morceaux.push(date.getDate() + " " + MOIS[date.getMonth()] + " " + date.getFullYear());
        if (e.journee) {
            morceaux.push("toute la journée");
        } else if (e.heure) {
            var heure = e.heure;
            var heureFin = e.heure_fin;
            var memeJour = date.toDateString() === fin.toDateString();
            if (heureFin && heureFin !== heure) {
                morceaux.push(heure + " – " + (memeJour ? heureFin : heureFin + " le " + fin.getDate() + " " + MOIS[fin.getMonth()]));
            } else {
                morceaux.push(heure);
            }
        }
        return el("span", "agendas-meta", morceaux.join(" · "));
    }

    function carte(e) {
        var article = el("article", "actus-card agendas-card");
        article.appendChild(quand(e));

        var corps = el("div", "agendas-corps");

        /* Titre : lien vers l'événement quand il en porte un, sinon un texte.
           Le schéma est revérifié ici : une donnée retouchée à la main ne doit
           jamais pouvoir poser un `javascript:` dans un href. */
        var titre = el("span", "actus-titre agendas-titre", e.titre);
        if (e.url && /^https?:\/\//i.test(e.url)) {
            var lien = el("a", "agendas-titre-lien");
            lien.href = e.url;
            lien.target = "_blank";
            lien.rel = "noopener";
            lien.appendChild(titre);
            corps.appendChild(lien);
        } else {
            corps.appendChild(titre);
        }

        corps.appendChild(meta(e));

        if (e.lieu) {
            corps.appendChild(el("span", "agendas-lieu", e.lieu));
        }

        var blocs = paragraphes(e.texte);
        var desc = el("div", "agendas-texte");
        if (blocs.length) {
            blocs.slice(0, 3).forEach(function (bloc) {
                desc.appendChild(el("p", "actus-texte", bloc));
            });
        } else {
            /* Événement sans description dans l'agenda : une mention discrète
               plutôt qu'un vide, et elle dit où regarder. */
            var rien = el("p", "actus-texte agendas-texte--vide");
            rien.appendChild(el("em", null, "(aucune description dans l'agenda)"));
            desc.appendChild(rien);
        }
        corps.appendChild(desc);

        var pied = el("div", "agendas-pied");
        var agenda = agendasParCle[e.agenda];
        if (agenda && agenda.logo) {
            /* L'agenda du Parlement porte son logo plutôt qu'une étiquette de
               texte : sur une carte, le nom du collectif se lit déjà dans la
               page (demande CEO du 16/12/2026). */
            var logo = el("img", "agendas-logo");
            logo.src = agenda.logo;
            logo.alt = agenda.nom;
            logo.title = agenda.nom;
            logo.loading = "lazy";
            logo.decoding = "async";
            pied.appendChild(logo);
        } else if (agenda) {
            pied.appendChild(el("span", "agendas-etiquette", agenda.nom));
        }
        if (e.url && /^https?:\/\//i.test(e.url)) {
            var suite = el("a", "agendas-suite", "En savoir plus");
            suite.href = e.url;
            suite.target = "_blank";
            suite.rel = "noopener";
            suite.title = e.url;
            pied.appendChild(suite);
        }
        corps.appendChild(pied);

        article.appendChild(corps);
        return article;
    }

    /* --- Filtres --------------------------------------------------- */

    function aVenir(e) { return dateFin(e) >= new Date(); }

    function retenu(e) {
        if (filtreAgenda && e.agenda !== filtreAgenda) { return false; }
        if (periode === "avenir") { return aVenir(e); }
        if (periode === "passes") { return !aVenir(e); }
        return true;
    }

    function visibles() { return evenements.filter(retenu); }

    function choisirAgenda(cle) {
        filtreAgenda = cle || "";
        var menu = ddAgendas.querySelector(".actus-dd-menu");
        if (menu) {
            Array.prototype.forEach.call(
                menu.querySelectorAll("input[type=radio]"),
                function (r) { r.checked = (r.value === filtreAgenda); });
        }
        var resume = ddAgendas.querySelector(".actus-dd-resume");
        if (resume) {
            var agenda = agendasParCle[filtreAgenda];
            resume.textContent = agenda ? agenda.nom : "Tous";
        }
        ddAgendas.querySelector(".actus-dd-toggle").classList.toggle("actif", !!filtreAgenda);
        changerFiltre();
        /* Un choix unique referme le menu : laissé ouvert, il recouvrirait les
           résultats sur un téléphone (les actualités, à cases à cocher,
           restent ouvertes, elles). */
        if (menus) { menus.fermerTout(); }
    }

    /* Le menu est construit à partir des agendas déclarés par le JSON : la page
       n'a pas à recopier leurs noms, et un agenda ajouté dans le classeur du
       nuage apparaît sans toucher au HTML. */
    function construireMenu() {
        var menu = ddAgendas.querySelector(".actus-dd-menu");
        if (!menu) { return; }
        menu.textContent = "";

        var tout = el("button", "actus-dd-all", "Tout afficher");
        tout.type = "button";
        tout.addEventListener("click", function () {
            choisirAgenda("");
            menus.fermerTout();
        });
        menu.appendChild(tout);

        agendas.forEach(function (agenda) {
            var opt = el("label", "actus-dd-opt agendas-dd-opt");
            var radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "agendas-agenda";
            radio.value = agenda.cle;
            radio.checked = (agenda.cle === filtreAgenda);
            radio.addEventListener("change", function () {
                if (radio.checked) { choisirAgenda(agenda.cle); }
            });
            opt.appendChild(radio);
            var mots = el("span", "agendas-dd-mots");
            mots.appendChild(el("span", "agendas-dd-nom", agenda.nom));
            if (agenda.description) {
                mots.appendChild(el("span", "agendas-dd-desc", agenda.description));
            }
            opt.appendChild(mots);
            menu.appendChild(opt);
        });
    }

    /* --- Rendu ----------------------------------------------------- */

    function rendre() {
        if (!grille) { return; }
        var liste = visibles();
        var totalPages = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }

        var debut = pageCourante * PAR_PAGE;
        grille.textContent = "";
        var fragment = document.createDocumentFragment();
        liste.slice(debut, debut + PAR_PAGE).forEach(function (e) {
            fragment.appendChild(carte(e));
        });
        grille.appendChild(fragment);

        if (vide) {
            vide.hidden = liste.length !== 0;
            vide.textContent = periode === "passes"
                ? "Aucun événement passé dans cet agenda."
                : "Aucun événement à venir dans cet agenda.";
        }
        if (compteurNb) { compteurNb.textContent = String(liste.length); }
        if (compteurMot) {
            var mot = "événement";
            if (liste.length > 1) { mot = "événements"; }
            if (periode === "avenir") { mot += " à venir"; }
            else if (periode === "passes") { mot += liste.length > 1 ? " passés" : " passé"; }
            compteurMot.textContent = mot;
        }
        if (pagination) {
            pagination.innerHTML = G.pagination.html(pageCourante, totalPages);
        }
    }

    function changerFiltre() {
        pageCourante = 0;
        rendre();
    }

    function erreur(message) {
        if (!grille) { return; }
        grille.textContent = "";
        grille.appendChild(el("p", "agendas-erreur", message));
        if (compteurNb) { compteurNb.textContent = "0"; }
    }

    /* --- Branchements ---------------------------------------------- */

    if (pagination) {
        G.pagination.brancher(pagination, {
            page: function () { return pageCourante; },
            aller: function (n) { pageCourante = n; rendre(); },
            remonter: function () { G.remonter(app.querySelector(".actus-bar") || app); }
        });
    }

    var menus = G.menus([ddAgendas, ddPeriode]);

    if (ddPeriode) {
        var radios = ddPeriode.querySelectorAll("input[type=radio]");
        Array.prototype.forEach.call(radios, function (radio) {
            radio.addEventListener("change", function () {
                if (!radio.checked) { return; }
                periode = radio.value;
                var resume = ddPeriode.querySelector(".actus-dd-resume");
                if (resume) {
                    resume.textContent = radio.value === "avenir" ? "À venir"
                        : (radio.value === "passes" ? "Passés" : "Tout");
                }
                ddPeriode.querySelector(".actus-dd-toggle")
                    .classList.toggle("actif", radio.value !== "avenir");
                changerFiltre();
                menus.fermerTout();
            });
        });
    }

    /* --- Démarrage -------------------------------------------------- */

    if (!urlDonnees) {
        erreur("Les agendas n'ont pas pu être chargés.");
        return;
    }

    if (grille) {
        grille.appendChild(el("p", "agendas-attente", "Chargement des agendas…"));
    }

    /* `no-cache` : GitHub Pages sert le JSON avec un cache de 10 minutes, ce
       qui s'ajoute au délai du build. */
    window.fetch(urlDonnees.href, { cache: "no-cache" }).then(function (reponse) {
        if (!reponse.ok) { throw new Error("HTTP " + reponse.status); }
        return reponse.json();
    }).then(function (donnees) {
        agendas = (donnees.agendas || []).map(function (a) {
            return {
                cle: a.cle || "",
                nom: a.nom || a.cle || "",
                description: a.description || "",
                logo: a.logo || "",
                total: typeof a.total === "number" ? a.total : 0
            };
        });
        agendas.forEach(function (a) { agendasParCle[a.cle] = a; });

        evenements = (donnees.evenements || []).slice().sort(function (a, b) {
            return dateDe(a) - dateDe(b);
        });

        construireMenu();
        rendre();
    }).catch(function () {
        erreur("Les agendas n'ont pas pu être chargés.");
    });
}());
