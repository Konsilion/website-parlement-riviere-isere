/* Page « Autres collectifs » : l'annuaire du carnet d'adresses partagé du
   Parlement, en cartes, avec recherche, menu « Lettre » et pagination.

   Ce fichier ne porte QUE ce qui est propre à l'annuaire : le chargement des
   données, les deux filtres, le balisage d'une carte. Les menus déroulants et
   la pagination viennent du socle commun des applications
   (javascripts/grille.js) et leurs styles de stylesheets/grille.css : ce sont
   les mêmes que sur les pages Actualités et Bibliothèque.

   Les données sont un fichier statique (../data/collectifs.json), écrit par
   scripts/collectifs_carddav.py : aucune requête à Nextcloud depuis le
   navigateur, aucun identifiant, aucun mot de passe.

   SÉCURITÉ : tout le contenu vient d'un carnet d'adresses, donc d'un champ
   libre. Rien n'est écrit par `innerHTML` : les cartes se construisent avec
   `createElement` et `textContent`, un nom contenant « <script> » s'affiche
   comme du texte.

   Sans #collectifs-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("collectifs-app");
    if (!app) { return; }

    /* Adresse des données résolue depuis l'emplacement du script : le site
       doit marcher à la racine comme dans un sous-dossier. */
    var script = document.currentScript ||
        document.querySelector('script[src*="collectifs.js"]');
    var urlDonnees = script
        ? new URL("../data/collectifs.json", script.src)
        : null;

    var grille = app.querySelector("#collectifs-grille");
    var vide = app.querySelector(".collectifs-vide");
    var pagination = app.querySelector("#collectifs-pagination");
    var recherche = app.querySelector("#collectifs-recherche");
    var compteurNb = app.querySelector(".collectifs-compteur-nb");
    var compteurMot = app.querySelector(".collectifs-compteur-mot");

    var G = window.KslnGrille;
    if (!G) {
        erreur("Le socle des applications (grille.js) n'a pas pu être chargé.");
        return;
    }

    var ddLettre = G.decrire(app.querySelector(".collectifs-dd--lettre"));
    var menusLettre = G.menus([ddLettre]);

    /* Douze cartes par page, comme la bibliothèque : une seule constante à
       changer, elle n'est recopiée nulle part. */
    var PAR_PAGE = 12;

    var pageCourante = 0;
    var filtreTexte = "";
    var lettreChoisie = "";
    var collectifs = [];
    var minuteur = null;

    /* --- Outils --------------------------------------------------- */

    /* Recherche insensible à la casse et aux accents : ligatures décomposées,
       apostrophes typographiques ramenées à droite, diacritiques retirés. */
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

    function el(tag, classe, texte) {
        var noeud = document.createElement(tag);
        if (classe) { noeud.className = classe; }
        if (texte !== undefined && texte !== null) { noeud.textContent = texte; }
        return noeud;
    }

    /* Lettre de classement d'un nom : la première lettre, accents et
       ligatures neutralisés. Un nom qui ne commence pas par une lettre tombe
       dans la case « # ». */
    function initiale(nom) {
        var s = normaliser(nom).replace(/^[^a-z0-9]+/, "");
        if (!s) { return "#"; }
        var c = s.charAt(0).toUpperCase();
        return /[A-Z]/.test(c) ? c : "#";
    }

    /* --- Cartes --------------------------------------------------- */

    function paragraphes(texte) {
        return String(texte || "")
            .split(/\n\s*\n/)
            .map(function (bloc) { return bloc.replace(/\s+/g, " ").trim(); })
            .filter(function (bloc) { return bloc.length > 0; });
    }

    function boutonLien(lien, principal) {
        var a = el("a", "md-button collectifs-lien" + (principal
            ? " md-button--primary collectifs-lien--principal"
            : " collectifs-lien--secondaire"));
        a.href = lien.url;
        a.target = "_blank";
        a.rel = "noopener";
        /* L'adresse entière reste lisible au survol : le libellé d'un bouton
           est un nom de domaine, parfois répété dans une même fiche. */
        a.title = lien.url;
        a.textContent = lien.libelle || lien.url;
        return a;
    }

    function carte(c) {
        var article = el("article", "actus-card collectifs-card");
        article.setAttribute("data-cle", c.id || "");
        article.setAttribute("data-lettre", initiale(c.nom));

        var corps = el("div", "collectifs-corps");
        corps.appendChild(el("span", "actus-titre collectifs-nom", c.nom));

        var blocs = paragraphes(c.description);
        var desc = el("div", "collectifs-desc");
        if (blocs.length) {
            blocs.forEach(function (bloc) {
                desc.appendChild(el("p", "actus-texte", bloc));
            });
        } else {
            /* Fiche sans note dans le carnet : une mention discrète plutôt
               qu'un blanc, et elle dit quoi faire pour la compléter. */
            var p = el("p", "actus-texte collectifs-texte--vide");
            p.appendChild(el("em", null, "(fiche à compléter)"));
            desc.appendChild(p);
        }
        corps.appendChild(desc);
        article.appendChild(corps);

        var liens = (c.urls || []).slice();
        var site = liens.filter(function (l) {
            var lib = l.libelle || "";
            return lib !== "Article" && lib !== "Autre article";
        });
        var presse = liens.filter(function (l) {
            var lib = l.libelle || "";
            return lib === "Article" || lib === "Autre article";
        });
        /* Le site web passe en bouton principal ; s'il n'y en a pas, le
           premier article prend sa place plutôt que de laisser la fiche
           sans bouton plein. */
        var pied = el("div", "collectifs-pied");
        var rangee = el("div", "collectifs-liens");
        var rang = 0;
        var pousser = function (lien) {
            rangee.appendChild(boutonLien(lien, rang === 0));
            rang += 1;
        };
        site.forEach(pousser);
        presse.forEach(pousser);

        if (rang) {
            article.appendChild(el("hr", "collectifs-sep"));
            pied.appendChild(rangee);
        }
        if (c.email) {
            var mail = el("a", "collectifs-mail", c.email);
            mail.href = "mailto:" + c.email;
            mail.title = "Écrire à " + (c.nom || "ce collectif");
            pied.appendChild(mail);
        }
        if (rang || c.email) { article.appendChild(pied); }

        return article;
    }

    /* --- Filtres -------------------------------------------------- */

    function cherche(c) {
        if (!filtreTexte) { return true; }
        return (c._cherchable || "").indexOf(filtreTexte) !== -1;
    }

    function lettre(c) {
        if (!lettreChoisie) { return true; }
        return c._lettre === lettreChoisie;
    }

    function visibles() {
        return collectifs.filter(function (c) {
            return cherche(c) && lettre(c);
        });
    }

    /* --- Menu « Lettre » ------------------------------------------ */
    /* Même dessin et même logique que le menu « Date » des Actualités : un
       choix unique, remis à zéro par « Toutes les lettres », un compte par
       lettre, et seules les lettres réellement présentes apparaissent (une
       lettre à zéro ne mène qu'à une page vide). */
    function lettresPresentes() {
        var ordre = [];
        var vues = {};
        collectifs.forEach(function (c) {
            if (!cherche(c)) { return; }
            if (!c._lettre) { return; }
            if (vues[c._lettre]) { vues[c._lettre] += 1; return; }
            vues[c._lettre] = 1;
            ordre.push(c._lettre);
        });
        ordre.sort();
        return { ordre: ordre, comptes: vues };
    }

    function dessinerMenuLettres() {
        if (!ddLettre || !ddLettre.menu) { return; }
        var etat = lettresPresentes();
        ddLettre.menu.textContent = "";

        var toutes = el("button", "collectifs-lettre collectifs-lettre--toutes"
            + (lettreChoisie ? "" : " actif"), "Toutes les lettres");
        toutes.type = "button";
        toutes.setAttribute("data-lettre", "");
        toutes.setAttribute("aria-pressed", lettreChoisie ? "false" : "true");
        ddLettre.menu.appendChild(toutes);

        etat.ordre.forEach(function (l) {
            var b = el("button", "collectifs-lettre" + (l === lettreChoisie
                ? " actif" : ""));
            b.type = "button";
            b.setAttribute("data-lettre", l);
            b.setAttribute("aria-pressed", l === lettreChoisie
                ? "true" : "false");
            b.appendChild(el("span", null, l === "#" ? "0 – 9" : l));
            b.appendChild(el("em", "collectifs-lettre-nb",
                "(" + etat.comptes[l] + ")"));
            ddLettre.menu.appendChild(b);
        });

        if (ddLettre.resume) {
            ddLettre.resume.textContent = lettreChoisie
                ? (lettreChoisie === "#" ? "0 – 9" : lettreChoisie)
                : "Toutes";
        }
        if (ddLettre.toggle) {
            ddLettre.toggle.classList.toggle("actif", !!lettreChoisie);
        }
    }

    function brancherMenuLettres() {
        if (!ddLettre || !ddLettre.menu) { return; }
        ddLettre.menu.addEventListener("click", function (e) {
            var bouton = e.target.closest
                ? e.target.closest("button[data-lettre]") : null;
            if (!bouton) { return; }
            var valeur = bouton.getAttribute("data-lettre") || "";
            lettreChoisie = (valeur === lettreChoisie) ? "" : valeur;
            changerFiltre();
            /* Choix unique : le menu se referme une fois la lettre posée. On
               le ferme explicitement, la reconstruction de son contenu suffit
               sinon à le fermer par accident (le bouton cliqué n'est plus dans
               le menu quand l'événement remonte au document). */
            menusLettre.fermerTout();
        });
    }

    /* --- Rendu ---------------------------------------------------- */

    function rendre() {
        if (!grille) { return; }
        var liste = visibles();
        var totalPages = Math.max(1, Math.ceil(liste.length / PAR_PAGE));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }

        var debut = pageCourante * PAR_PAGE;
        var page = liste.slice(debut, debut + PAR_PAGE);

        grille.textContent = "";
        var fragment = document.createDocumentFragment();
        page.forEach(function (c) { fragment.appendChild(carte(c)); });
        grille.appendChild(fragment);

        if (vide) { vide.hidden = liste.length !== 0; }
        if (compteurNb) { compteurNb.textContent = String(liste.length); }
        if (compteurMot) {
            compteurMot.textContent = liste.length > 1
                ? "collectifs" : "collectif";
        }
        if (pagination) {
            pagination.innerHTML = G.pagination.html(pageCourante, totalPages);
        }
        dessinerMenuLettres();
    }

    function changerFiltre() {
        pageCourante = 0;
        rendre();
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

    /* --- Démarrage -------------------------------------------------- */

    function erreur(message) {
        if (!grille) { return; }
        grille.textContent = "";
        grille.appendChild(el("p", "collectifs-erreur", message));
        if (compteurNb) { compteurNb.textContent = "0"; }
    }

    if (!urlDonnees) {
        erreur("Les collectifs n'ont pas pu être chargés.");
        return;
    }

    /* Phrase d'attente : la page est souvent affichée dans une iframe, on ne
       laisse pas une grille vide pendant le téléchargement du JSON. */
    if (grille) {
        grille.appendChild(el("p", "collectifs-attente",
            "Chargement de l'annuaire…"));
    }

    window.fetch(urlDonnees.href).then(function (reponse) {
        if (!reponse.ok) { throw new Error("HTTP " + reponse.status); }
        return reponse.json();
    }).then(function (donnees) {
        collectifs = (donnees.collectifs || []).map(function (c) {
            c._lettre = initiale(c.nom);
            c._cherchable = normaliser([
                c.nom, c.description, c.email,
                (c.urls || []).map(function (l) {
                    return (l.libelle || "") + " " + (l.url || "");
                }).join(" ")
            ].join(" "));
            return c;
        });
        /* Le JSON est déjà trié par nom ; on retrie quand même côté page :
           une donnée retouchée à la main ne doit pas casser l'ordre. */
        collectifs.sort(function (a, b) {
            var ta = normaliser(a.nom), tb = normaliser(b.nom);
            if (ta < tb) { return -1; }
            return ta > tb ? 1 : 0;
        });
        brancherMenuLettres();
        rendre();
    }).catch(function () {
        erreur("Les collectifs n'ont pas pu être chargés.");
    });
}());
