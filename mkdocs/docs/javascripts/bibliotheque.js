/* Page « Bibliothèque » : UNE application, deux affichages (contrat du
   21/12/2026).

   - affichage public (#biblio-app) : les documents du dossier Zotero
     « Documentation partagée » depuis ../data/bibliotheque.json (fichier
     statique, aucune requête à Zotero, aucune clé côté navigateur) ;
   - affichage connecté (#biblio-plus-app) : l'API JSON de
     https://biblio.parlement-isere.org (arbre des collections, tag,
     recherche, fiche, création, corbeille, activité).

   La bascule est AUTOMATIQUE et silencieuse pour DÉTECTER le compte :
   jeton local, sinon tentative silencieuse Authentik (une fois par session
   de navigation). Aucun écran de connexion, aucun bouton d'entrée.
   Quand un compte est reconnu, un toggle « Public / Privée » en haut à
   droite permet de passer d'un affichage à l'autre (choix gardé dans
   localStorage, « public » par défaut), et une ligne « Connecté : … /
   Gérer mes clés Zotero » se pose tout en bas de la page.
   IIFE, zéro dépendance externe, fetch natif. Tout contenu Zotero est écrit
   avec textContent, jamais par du HTML injecté. Sans #biblio-app ni
   #biblio-plus-app, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("biblio-app");
    var appPlus = document.getElementById("biblio-plus-app");
    if (!app && !appPlus) { return; }

    var G = window.KslnGrille;

    /* ==================================================================
       1. UTILITAIRES DOM ET CHAÎNES
       ================================================================== */
    function $(id) { return document.getElementById(id); }

    /* Construit un nœud : attributs (text, className, value, checked, on…)
       puis enfants (chaîne ou nœud). Tout passe par textContent. */
    function el(tag, attributs, enfants) {
        var node = document.createElement(tag);
        if (attributs) {
            Object.keys(attributs).forEach(function (k) {
                var v = attributs[k];
                if (v === null || v === undefined || v === false) { return; }
                if (k === "text") {
                    node.textContent = String(v);
                } else if (k === "className") {
                    node.className = v;
                } else if (k === "value") {
                    node.value = v;
                } else if (k === "checked") {
                    node.checked = !!v;
                } else if (k.indexOf("on") === 0 && typeof v === "function") {
                    node.addEventListener(k.slice(2), v);
                } else if (v === true) {
                    node.setAttribute(k, "");
                } else {
                    node.setAttribute(k, String(v));
                }
            });
        }
        (enfants || []).forEach(function (enfant) {
            if (enfant === null || enfant === undefined) { return; }
            if (typeof enfant === "string") {
                node.appendChild(document.createTextNode(enfant));
            } else {
                node.appendChild(enfant);
            }
        });
        return node;
    }

    function vider(node) {
        if (!node) { return; }
        while (node.firstChild) { node.removeChild(node.firstChild); }
    }

    function montrer(node, visible) {
        if (!node) { return; }
        node.hidden = !visible;
    }

    function encoder(valeur) {
        return encodeURIComponent(String(valeur));
    }

    /* Recherche insensible à la casse et aux accents : minuscules, ligatures
       décomposées (œ → oe), apostrophes typographiques ramenées à droite,
       puis retrait des diacritiques par NFD. Sert aussi au filtre des tags. */
    function normaliser(v) {
        var s = (v === null || v === undefined) ? "" : String(v).toLowerCase();
        s = s.replace(/\u0153/g, "oe").replace(/\u00e6/g, "ae");
        s = s.replace(/[\u2018\u2019\u02bc\u00b4`\u2032]/g, "'");
        s = s.replace(/[\u2010-\u2015]/g, "-");
        s = s.replace(/\u00a0/g, " ");
        if (s.normalize) { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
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

    /* ==================================================================
       2. ÉTAT DE L'APPLICATION
       ================================================================== */
    var API = "https://biblio.parlement-isere.org";
    try {
        var paramsPage = new URLSearchParams(window.location.search);
        var apiParam = paramsPage.get("api");
        /* Surcharge de test uniquement : 127.0.0.1, toute autre valeur est ignorée. */
        if (apiParam && /^http:\/\/127\.0\.0\.1:\d+$/.test(apiParam)) { API = apiParam.replace(/\/+$/, ""); }
    } catch (e) { /* navigateur sans URLSearchParams : base de production */ }
    var ALLOWED_ORIGIN = new URL(API).origin;

    /* Clés de mémoire : la session et les drapeaux de bascule leur préfixe
       biblio-plus:. */
    var CLE_SESSION = "biblio-plus:session";
    var CLE_STATE = "biblio-plus:state";
    var CLE_TENTE = "biblio-plus:sso-tente";
    var CLE_DECONNEXION = "biblio-plus:deconnexion";
    /* Vue affichée quand un compte est reconnu : « public » ou « privee ». */
    var CLE_VUE = "biblio-vue.v1";
    /* Dernière vue du visiteur en consultation publique (dossiers cochés,
       années, types, recherche), gardée dans SON navigateur (demande CEO du
       23/12/2026, comme pour la page Actualités). Une seule clé, un objet
       { dossiers: [], annees: [], types: [], texte: "" }. Clef absente =
       première visite, tout est affiché. Ne rien y mettre d'autre : aucune
       carte lue ni masquée, le marquage n'existe plus. */
    var CLE_FILTRES = "biblio-filtres.v1";

    var PAR_PAGE_PUBLIC = 12;
    var PAR_PAGE = 25;

    var CREATOR_TYPES = [
        ["author", "Auteur"], ["editor", "Éditeur"],
        ["translator", "Traducteur"], ["contributor", "Contributeur"],
        ["director", "Réalisateur"], ["other", "Autre"],
    ];

    /* Types d'item Zotero -> libellé français. Table reprise du script
       bibliotheque_zotero.py (TYPES), complétée des types courants. */
    var TYPES_FR = {
        report: "Rapport", document: "Document",
        webpage: "Page web", journalArticle: "Article de revue",
        newspaperArticle: "Article de presse", magazineArticle: "Article de magazine",
        map: "Carte", presentation: "Présentation",
        statute: "Texte juridique", podcast: "Audio",
        audioRecording: "Audio", letter: "Lettre",
        thesis: "Thèse", book: "Livre",
        email: "Newsletter", bookSection: "Chapitre",
        conferencePaper: "Communication", encyclopediaArticle: "Article d'encyclopédie",
        dictionaryEntry: "Entrée de dictionnaire", blogPost: "Billet de blog",
        forumPost: "Message de forum", preprint: "Prépublication",
        dataset: "Jeu de données", standard: "Norme",
        patent: "Brevet", artwork: "Illustration",
        film: "Film", videoRecording: "Vidéo",
        computerProgram: "Logiciel", manuscript: "Manuscrit",
        attachment: "Pièce jointe", note: "Note",
        interview: "Entretien", case: "Décision de justice",
        bill: "Proposition de loi", hearing: "Audition",
        instantMessage: "Message instantané", tvBroadcast: "Émission",
        radioBroadcast: "Émission de radio",
    };

    var ACTIONS = {
        "item.create": "Création", "item.copy": "Copie",
        "item.update": "Modification", "item.move": "Déplacement",
        "item.trash": "Mise à la corbeille", "collection.create": "Création de collection",
        "collection.rename": "Renommage de collection", "login": "Connexion",
        "logout": "Déconnexion",
    };

    var etat = {
        /* affichage public */
        docs: [], dossiers: [], parId: {}, annees: [], types: [], tags: [],
        choisisDossiers: {}, filtreAnnee: "", filtreType: "", filtreTag: "",
        filtreTexte: "",
        pageCourante: 0, minuteur: null, minuteurSurvol: null,
        /* affichage connecté */
        session: null, user: null, mode: "lecture", libraries: [], lib: null,
        collections: [], collectionActive: "all", selectedCollectionObj: null,
        /* collection de niveau 1 choisie dans le menu de la bascule : "all"
           (toute la bibliothèque) ou la clé d'une collection racine */
        niveau1: "all",
        items: [], total: 0, start: 0, q: "", tag: "",
        /* filtres Année et Type de la vue privée : valeur de l'option
           (année, "none", ou code Zotero du type), vide si aucun */
        annee: "", itemType: "",
        minuteurSurvolPrive: null,
        itemTypes: null, itemTypesParType: {}, tagsParLib: {},
        detail: null, creation: null, onglet: "biblio", expanded: {},
        popup: null, popupTimer: null, rechercheTimer: null,
        minuteurPanneau: null, ancreDetail: null, chargements: 0,
        /* vue affichée en ce moment : "public" ou "privee" */
        vue: "public"
    };

    /* --- Références DOM : affichage public ------------------------- */
    /* Adresse des données résolue depuis l'emplacement du script : le site
       doit marcher à la racine comme dans un sous-dossier. */
    var script = document.currentScript ||
        document.querySelector('script[src*="bibliotheque.js"]');
    var urlDonnees = script ? new URL("../data/bibliotheque.json", script.src) : null;

    var grille = app ? app.querySelector("#biblio-grille") : null;
    var videEl = app ? app.querySelector(".biblio-vide") : null;
    var pagination = app ? app.querySelector("#biblio-pagination") : null;
    /* Rendu des deux barres de pagination publiques, construit une seule fois
       au démarrage par le socle KslnGrille.pagination.barres. */
    var rendreBarresPubliques = null;
    var recherchePublique = app ? app.querySelector("#biblio-recherche") : null;
    var compteurNb = app ? app.querySelector(".biblio-compteur-nb") : null;
    var compteurMot = app ? app.querySelector(".biblio-compteur-mot") : null;
    /* Encadré de gauche de la vue publique : arbre des dossiers à cases et
       filtres Année, Type, Tag. */
    var cotePublique = $("biblio-cote-publique");
    var arbreDossiers = app ? app.querySelector("#biblio-dossiers") : null;
    var selectAnnee = app ? app.querySelector("#biblio-annee") : null;
    var selectType = app ? app.querySelector("#biblio-type") : null;
    var selectTag = app ? app.querySelector("#biblio-tag") : null;

    /* --- Références DOM : affichage connecté ----------------------- */
    var basculeEl = $("biblio-bascule");
    var basculeGroupe = basculeEl ? basculeEl.querySelector(".biblio-bascule-groupe") : null;
    var basculeBtns = basculeEl ? basculeEl.querySelectorAll(".biblio-bascule-btn") : [];
    /* Menu des collections de niveau 1 : vue privée seule, dans la bascule. */
    var niveau1Select = $("biblio-plus-niveau1");
    var piedEl = $("biblio-pied");
    var piedNomEl = $("biblio-pied-nom");
    var erreurEl = $("biblio-plus-erreur");
    var chargementEl = $("biblio-plus-chargement");
    var messageConnexionEl = $("biblio-plus-message-connexion");
    var repliEl = $("biblio-plus-repli");
    var repliLienEl = $("biblio-plus-repli-lien");
    var dashboardEl = $("biblio-plus-tableau-de-bord");
    var libSelect = $("biblio-plus-lib");
    var ongletBiblio = $("biblio-plus-onglet-biblio");
    var ongletActivite = $("biblio-plus-onglet-activite");
    var vueBiblioEl = $("biblio-plus-vue-biblio");
    /* Encadré de gauche de la vue privée (largeur au survol). */
    var cotePriveeEl = vueBiblioEl ? vueBiblioEl.querySelector(".biblio-cote") : null;
    var nouvelleCollectionBtn = $("biblio-plus-nouvelle-collection");
    var renommerCollectionBtn = $("biblio-plus-renommer-collection");
    var collectionFormEl = $("biblio-plus-collection-form");
    var collectionsMessageEl = $("biblio-plus-collections-message");
    var collectionsEl = $("biblio-plus-collections");
    var compteurEl = $("biblio-plus-compteur");
    var rechercheEl = $("biblio-plus-recherche");
    var anneeSelect = $("biblio-plus-annee");
    var typeSelect = $("biblio-plus-type");
    var tagSelect = $("biblio-plus-tag");
    var ajouterItemBtn = $("biblio-plus-ajouter-item");
    var boutonZotero = $("biblio-plus-zotero");
    var barrePlusEl = $("biblio-plus-barre");
    var lectureEl = $("biblio-plus-lecture");
    var aideZoteroEl = $("biblio-plus-zotero-aide");
    var itemsEl = $("biblio-plus-items");
    var itemsVideEl = $("biblio-plus-items-vide");
    var paginationEl = $("biblio-plus-pagination");
    /* Rendu des deux barres de pagination de la Bibliothèque Plus, construit
       une seule fois au démarrage par le socle KslnGrille.pagination.barres. */
    var rendreBarresPlus = null;
    /* Dernier chargement lancé par un clic de pagination : on remonte quand il
       est fini, sinon la ligne « Chargement... » décale la barre des items et
       la cible de défilement est mesurée trop bas. */
    var dernierChargementPlus = null;
    var detailEl = $("biblio-plus-detail");
    var creationEl = $("biblio-plus-creation");
    var activiteEl = $("biblio-plus-activite");

    /* Voile de la fenêtre de la fiche (créé ici, ferme au clic). */
    var voileEl = null;
    if (appPlus) {
        voileEl = el("div", { className: "biblio-plus-voile", hidden: true });
        voileEl.addEventListener("click", fermerPanneauDetail);
        document.body.appendChild(voileEl);
    }
    if (detailEl) {
        detailEl.setAttribute("role", "dialog");
        detailEl.setAttribute("aria-modal", "true");
        detailEl.setAttribute("aria-label", "Fiche de l'item");
    }

    /* ==================================================================
       3. SESSION ET CLIENT API
       ================================================================== */
    /* Le jeton vit dans localStorage : il survit à la fermeture du navigateur
       et à l'extinction de l'ordinateur. Durée serveur : 30 jours glissants. */
    function lireSession() {
        try {
            var jeton = localStorage.getItem(CLE_SESSION);
            if (jeton) { return jeton; }
            /* Migration douce : un jeton posé avant le 20/12/2026 vivait en
               sessionStorage. */
            var ancien = sessionStorage.getItem(CLE_SESSION);
            if (ancien) {
                try { localStorage.setItem(CLE_SESSION, ancien); sessionStorage.removeItem(CLE_SESSION); } catch (e) { /* rien */ }
                return ancien;
            }
            return "";
        } catch (e) { return ""; }
    }

    function ecrireSession(jeton) {
        etat.session = jeton;
        try { localStorage.setItem(CLE_SESSION, jeton); } catch (e) { /* stockage bloqué */ }
        try { sessionStorage.removeItem(CLE_SESSION); } catch (e) { /* rien */ }
    }

    function effacerSession() {
        etat.session = null;
        etat.mode = "lecture";
        try {
            localStorage.removeItem(CLE_SESSION);
            sessionStorage.removeItem(CLE_SESSION);
            sessionStorage.removeItem(CLE_STATE);
        } catch (e) { /* stockage bloqué */ }
        if (etat.popupTimer) {
            window.clearInterval(etat.popupTimer);
            etat.popupTimer = null;
        }
        etat.popup = null;
        etat.user = null;
        etat.libraries = [];
        etat.collections = [];
        etat.items = [];
        etat.total = 0;
        etat.start = 0;
        etat.q = "";
        etat.tag = "";
        etat.annee = "";
        etat.itemType = "";
        etat.lib = null;
        etat.collectionActive = "all";
        etat.selectedCollectionObj = null;
        etat.detail = null;
        etat.creation = null;
        etat.tagsParLib = {};
        etat.expanded = {};
        vider(libSelect);
        vider(collectionsEl);
        vider(itemsEl);
        vider(detailEl);
        vider(creationEl);
        vider(activiteEl);
        vider(collectionFormEl);
        if (piedNomEl) { piedNomEl.textContent = ""; }
        if (rechercheEl) { rechercheEl.value = ""; }
        if (anneeSelect) { vider(anneeSelect); }
        if (typeSelect) { vider(typeSelect); }
        if (tagSelect) { vider(tagSelect); }
        if (compteurEl) { compteurEl.textContent = "0 items"; }
        montrer(collectionFormEl, false);
        messageCollections("");
        if (repliEl) { repliEl.hidden = true; }
        montrerCompte(false);
    }

    /* 401 en cours de route (jeton expiré ou refusé) : jeton effacé, retour
       silencieux à la vue publique, aucune tentative silencieuse (le drapeau
       est posé), aucun écran de connexion, aucun message.

       Exception : clé Zotero refusée (code zotero_key_refused). Le serveur a
       alors fermé la session d'écriture et retiré le lien Zotero du compte.
       On relance la bascule silencieuse : le compte du Parlement rouvre une
       session de consultation, la bibliothèque s'affiche avec la clé de
       lecture du serveur. */
    function sessionExpiree(relancerSSO) {
        effacerSession();
        if (relancerSSO) {
            retirerSS(CLE_TENTE);
            tenterSSOSilencieux();
            return;
        }
        ecrireSS(CLE_TENTE, "1");
        afficherVuePublique();
    }

    /* --- Requêtes API ---------------------------------------------- */
    function requete(chemin, options) {
        options = options || {};
        var method = options.method || "GET";
        var headers = {};
        if (etat.session) { headers["Authorization"] = "Bearer " + etat.session; }
        var init = { method: method, headers: headers };
        if (options.body !== undefined) {
            headers["Content-Type"] = "application/json";
            init.body = JSON.stringify(options.body);
        }
        chargementDebut();
        return window.fetch(API + chemin, init).then(function (reponse) {
            if (reponse.status === 204) { return null; }
            return reponse.text().then(function (texte) {
                var donnees = null;
                if (texte) {
                    try { donnees = JSON.parse(texte); } catch (e) { donnees = null; }
                }
                if (reponse.status === 401) {
                    var code401 = (donnees && donnees.error && donnees.error.code) || "";
                    sessionExpiree(code401 === "zotero_key_refused");
                    var e401 = new Error("Session expirée.");
                    e401.status = 401;
                    e401.code = code401;
                    throw e401;
                }
                if (!reponse.ok) {
                    var message = (donnees && donnees.error && donnees.error.message)
                        ? donnees.error.message
                        : "Le serveur a renvoyé une erreur (" + reponse.status + ").";
                    var err = new Error(message);
                    err.status = reponse.status;
                    err.code = (donnees && donnees.error && donnees.error.code) || "";
                    throw err;
                }
                return donnees;
            });
        }).catch(function (err) {
            if (err && err.status) { throw err; }
            var reseau = new Error("Le serveur est injoignable. Vérifiez votre connexion et réessayez.");
            reseau.status = 0;
            throw reseau;
        }).then(function (resultat) {
            chargementFin();
            return resultat;
        }, function (err) {
            chargementFin();
            throw err;
        });
    }

    function gererErreur(err) {
        if (!err || err.status === 401) { return; }
        erreurAfficher(err.message || "Une erreur est survenue.");
    }

    /* Sonde silencieuse du jeton au chargement : "ok", "refus" (401 ou 403) ou
       "erreur" (réseau, 5xx). */
    function sonderSession(jeton) {
        try {
            return window.fetch(API + "/api/v1/me", {
                headers: { "Authorization": "Bearer " + jeton }
            }).then(function (reponse) {
                if (reponse.ok) { return "ok"; }
                if (reponse.status === 401 || reponse.status === 403) { return "refus"; }
                return "erreur";
            }).catch(function () { return "erreur"; });
        } catch (e) { return Promise.resolve("erreur"); }
    }

    /* ==================================================================
       4. AUTHENTIFICATION
       ================================================================== */
    function lireSS(cle) {
        try { return sessionStorage.getItem(cle) || ""; } catch (e) { return ""; }
    }

    function ecrireSS(cle, valeur) {
        try { sessionStorage.setItem(cle, valeur); } catch (e) { /* stockage bloqué */ }
    }

    function retirerSS(cle) {
        try { sessionStorage.removeItem(cle); } catch (e) { /* rien */ }
    }

    /* state OAuth / SSO : 48 caractères hexadécimaux (conforme à
       ^[A-Za-z0-9_-]{8,64}$). */
    function genererState() {
        var octets = new Uint8Array(24);
        if (window.crypto && window.crypto.getRandomValues) {
            window.crypto.getRandomValues(octets);
        } else {
            for (var i = 0; i < octets.length; i += 1) {
                octets[i] = Math.floor(Math.random() * 256);
            }
        }
        var sortie = "";
        for (var j = 0; j < octets.length; j += 1) {
            sortie += ("0" + octets[j].toString(16)).slice(-2);
        }
        return sortie;
    }

    function urlOAuth(state) {
        var url = API + "/oauth/start?state=" + encoder(state);
        /* En test local seulement : le faux backend a besoin de connaître
           l'origine vers laquelle poster le message. */
        if (/^http:\/\/127\.0\.0\.1/.test(API)) { url += "&test_origin=" + encoder(window.location.origin); }
        return url;
    }

    /* Départ Authentik : la bascule silencieuse et l'ancienne popup passent
       par la même base d'URL (test_origin en local, le harnais s'en sert). */
    function urlAuthentik(state) {
        var url = API + "/auth/authentik/start?state=" + encoder(state);
        if (/^http:\/\/127\.0\.0\.1/.test(API)) { url += "&test_origin=" + encoder(window.location.origin); }
        return url;
    }

    function estLectureSeule() { return etat.mode !== "ecriture"; }

    function masquerRepli() {
        if (repliEl) { repliEl.hidden = true; }
        if (repliLienEl) { repliLienEl.removeAttribute("href"); }
    }

    /* Signale au serveur que cette connexion Zotero vient d'un compte du
       Parlement : la session Zotero sera ensuite reliée, et se connecter à
       Authentik suffira. */
    function declarerLienZotero(state) {
        try {
            window.fetch(API + "/api/v1/zotero-link", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + etat.session
                },
                body: JSON.stringify({ state: state })
            }).catch(function () { /* sans lien : simple reconnexion Zotero */ });
        } catch (e) { /* rien */ }
    }

    /* Seule popup restante : « Se connecter avec Zotero pour modifier »
       (consentement Zotero non automatisable). */
    function demarrerConnexionZotero() { demarrerPopup(urlOAuth); }

    function demarrerPopup(construireUrl) {
        erreurEffacer();
        messageConnexion("");
        masquerRepli();
        var state = genererState();
        ecrireSS(CLE_STATE, state);
        var url = construireUrl(state);
        if (estLectureSeule() && etat.user) { declarerLienZotero(state); }
        var popup = null;
        try {
            popup = window.open(url, "biblio-plus-oauth", "width=520,height=720");
        } catch (e) {
            popup = null;
        }
        if (!popup) {
            messageConnexion("La fenêtre de connexion a été bloquée par le navigateur. Cliquez sur le lien ci-dessous pour ouvrir la fenêtre.");
            if (repliEl && repliLienEl) {
                repliLienEl.setAttribute("href", url);
                repliLienEl.setAttribute("target", "_blank");
                repliLienEl.setAttribute("rel", "noopener");
                repliLienEl.textContent = "Ouvrir la fenêtre de connexion";
                repliEl.hidden = false;
            }
            return;
        }
        etat.popup = popup;
        if (etat.popupTimer) { window.clearInterval(etat.popupTimer); }
        etat.popupTimer = window.setInterval(function () { if (!etat.popup || etat.popup.closed) {
            window.clearInterval(etat.popupTimer); etat.popupTimer = null; etat.popup = null; if
            (!etat.session) { var stateEncore = lireSS(CLE_STATE); if (stateEncore) {
            retirerSS(CLE_STATE);
            messageConnexion("La fenêtre de connexion s'est fermée sans terminer la connexion. Réessayez.");
            } } } }, 500);
    }

    function surMessage(event) {
        if (event.origin !== ALLOWED_ORIGIN) { return; }
        var data = event.data;
        if (!data || typeof data !== "object") { return; }
        if (data.type !== "biblio-plus-session") { return; }
        var attendu = lireSS(CLE_STATE);
        if (!attendu || data.state !== attendu) { return; }
        if (typeof data.session !== "string" || !data.session.length) { return; }

        retirerSS(CLE_STATE);
        ecrireSession(data.session);
        if (etat.popupTimer) {
            window.clearInterval(etat.popupTimer);
            etat.popupTimer = null;
        }
        if (etat.popup) {
            try { etat.popup.close(); } catch (e) { /* déjà fermée */ }
            etat.popup = null;
        }
        messageConnexion("");
        masquerRepli();
        chargerTableauDeBord();
    }

    /* --- Fragment d'URL : retour de la bascule silencieuse ---------- */
    function decoder(valeur) {
        try { return decodeURIComponent(valeur); } catch (e) { return valeur; }
    }

    /* Paires du fragment (sans le #), uniquement s'il porte un marqueur
       biblio-plus- : les ancres ordinaires ne sont jamais touchées. */
    function lireFragment() {
        var brut = String(window.location.hash || "").replace(/^#/, "");
        if (!brut) { return null; }
        var paires = {};
        var trouve = false;
        brut.split("&").forEach(function (morceau) { var i = morceau.indexOf("="); if (i < 1) {
            return; } var nom = decoder(morceau.slice(0, i)); paires[nom] = decoder(morceau.slice(i
            + 1)); if (nom.indexOf("biblio-plus-") === 0) { trouve = true; } });
        return trouve ? paires : null;
    }

    /* Le jeton ne reste jamais dans la barre d'adresse. */
    function effacerFragment() {
        if (!window.history || !window.history.replaceState) { return; }
        try {
            window.history.replaceState(null, "", window.location.pathname + window.location.search);
        } catch (e) { /* navigateur qui refuse */ }
    }

    /* Tentative silencieuse Authentik : au plus une par session de
       navigation, jamais après une erreur réseau ni une déconnexion. */
    function tenterSSOSilencieux() {
        if (!appPlus) { return; }
        if (lireSS(CLE_TENTE) || lireSS(CLE_DECONNEXION)) { return; }
        var state = genererState();
        ecrireSS(CLE_STATE, state);
        /* Drapeau posé AVANT de naviguer : la page de retour ne relance rien. */
        ecrireSS(CLE_TENTE, "1");
        var urlNext = String(window.location.href).split("#")[0];
        var url = urlAuthentik(state) + "&silent=1&next=" + encoder(urlNext);
        window.location.href = url;
    }

    /* ==================================================================
       5. RENDU COMMUN DES CARTES
       ================================================================== */
    /* Une seule carte pour les deux affichages : article.actus-card.biblio-card
       (classe biblio-plus-item côté connecté), signet du dossier de premier
       niveau (title = chemin complet), pavé de type, titre, résumé, pied
       auteurs + date. d = { variante, cle, typeLabel, typeSlug, titre, texte,
       auteurs, auteursTitre, date, signet, lien, corbeille }. */
    function construireCarte(d) {
        var contenu = [ el("span", { className: "biblio-type" + (d.typeSlug ? " biblio-type--" +
            d.typeSlug : ""), text: d.typeLabel || "" }), el("span", { className: "actus-titre",
            text: d.titre || "(Sans titre)" }) ];
        if (d.corbeille) {
            contenu.push(el("span", { className: "biblio-plus-pastille", text: "Corbeille" }));
        }
        if (d.texte) {
            /* Résumé gardé ENTIER : la coupe à trois lignes est purement CSS. */
            contenu.push(el("span", { className: "actus-texte", text: d.texte }));
        }
        contenu.push(el("span", { className: "actus-pied" }, [ d.auteurs ? el("span", { className:
            "biblio-authors", title: d.auteursTitre || d.auteurs, text: d.auteurs }) : null,
            el("span", { className: "actus-date", text: d.date || "" }) ]));
        var corps = d.lien
            ? el("a", { className: "actus-card-lien", href: d.lien, target: "_blank", rel: "noopener" }, contenu)
            : el("div", { className: "actus-card-lien" + (d.variante === "public" ? " biblio-card-lien--sans" : "") }, contenu);
        var attributs = {
            className: "actus-card biblio-card" + (d.variante === "connecte" ? " biblio-plus-item" : ""),
            "data-cle": d.cle || ""
        };
        if (d.variante === "public") {
            attributs["data-type"] = d.typeSlug || "";
        } else {
            attributs.tabindex = "0";
            attributs.role = "button";
            attributs["aria-label"] = d.titre || "(Sans titre)";
        }
        return el("article", attributs, [ d.signet ? el("span", { className: "biblio-signet",
            title: d.signet.chemin, text: d.signet.racine }) : null, corps ]);
    }

    /* Libellé français d'un type : liste du JSON public (slug -> label), puis
       table TYPES_FR, puis libellé localisé du backend, puis le code brut. */
    function libelleType(code) {
        var i;
        for (i = 0; i < etat.types.length; i += 1) {
            if (etat.types[i].slug === code) { return etat.types[i].label; }
        }
        if (TYPES_FR[code]) { return TYPES_FR[code]; }
        var t = etat.itemTypesParType[code];
        return (t && t.localized) ? t.localized : code;
    }

    /* ==================================================================
       6. VUE PUBLIQUE (JSON statique, filtres, pagination)
       ================================================================== */
    function passeDossiers(item) {
        if (!listeCoches(etat.choisisDossiers).length) { return true; }
        /* Le filtre porte sur les dossiers où l'item est RANGÉ (membres
           directs), jamais sur ses ancêtres : cocher un parent coche ses
           descendants (cascade au clic), la sélection les contient donc. */
        var ids = item.dossiers_membres || item.dossiers_ids || [];
        var i;
        for (i = 0; i < ids.length; i += 1) {
            if (etat.choisisDossiers[ids[i]] === true) { return true; }
        }
        return false;
    }

    function passeAnnees(item) {
        if (!etat.filtreAnnee) { return true; }
        /* Le seau « Sans année » (valeur none) garde les documents dont
           l'année est absente. */
        if (etat.filtreAnnee === "none") {
            return item.annee === null || item.annee === undefined;
        }
        if (item.annee === null || item.annee === undefined) { return false; }
        return String(item.annee) === etat.filtreAnnee;
    }

    function passeTypes(item) {
        if (!etat.filtreType) { return true; }
        return item.type_slug === etat.filtreType;
    }

    function passeTags(item) {
        if (!etat.filtreTag) { return true; }
        var tags = item.tags || [];
        for (var i = 0; i < tags.length; i += 1) {
            if (String(tags[i]) === etat.filtreTag) { return true; }
        }
        return false;
    }

    function passeTexte(item) {
        if (!etat.filtreTexte) { return true; }
        return (item.cherchable || "").indexOf(etat.filtreTexte) !== -1;
    }

    function itemsFiltres() {
        return etat.docs.filter(function (item) { return passeTexte(item) && passeDossiers(item) &&
            passeAnnees(item) && passeTypes(item) && passeTags(item); });
    }

    /* --- Adaptateurs public -> carte commune ----------------------- */
    function cheminComplet(item) {
        var chemin = item.dossier_chemin;
        if (chemin && chemin.length) { return chemin.join(" \u203a "); }
        return item.dossier || "";
    }

    /* Le bandeau du HAUT de carte porte le dossier de PREMIER NIVEAU, la
       racine de l'arbre Zotero où le document est rangé. */
    function dossierPremierNiveau(item) {
        var chemin = item.dossier_chemin;
        if (chemin && chemin.length) { return chemin[0]; }
        var brut = item.dossier || "";
        if (!brut) { return ""; }
        return brut.split(/\s*\u203a\s*/)[0];
    }

    /* Un seul auteur s'écrit en entier, plusieurs se résument au premier suivi
       de « et al. ». Aucun auteur : le champ n'existe pas dans le pied. */
    function auteursCourts(item) {
        var brut = (item.auteurs || "").replace(/\s+/g, " ").trim();
        if (!brut) { return ""; }
        var noms = brut.split(/\s*[;,:]\s*/).filter(function (nom) {
            return nom.length > 0;
        });
        if (noms.length < 2) { return brut; }
        return noms[0] + " et al.";
    }

    function dateAffichee(item) {
        if (item.annee !== null && item.annee !== undefined) { return String(item.annee); }
        return item.date || "";
    }

    function cartePublique(item) {
        var brut = (item.auteurs || "").replace(/\s+/g, " ").trim();
        var premier = dossierPremierNiveau(item);
        return construireCarte({ variante: "public", cle: item.cle, typeLabel: item.type_label,
            typeSlug: item.type_slug, titre: item.titre, texte: item.resume, auteurs:
            auteursCourts(item), auteursTitre: brut, date: dateAffichee(item), signet: premier ? {
            racine: premier, chemin: cheminComplet(item) } : null, lien: item.lien || "" });
    }

    /* --- Rendu ----------------------------------------------------- */
    function rendre() {
        if (!grille) { return; }
        var visibles = itemsFiltres();
        var totalPages = Math.max(1, Math.ceil(visibles.length / PAR_PAGE_PUBLIC));
        if (etat.pageCourante >= totalPages) { etat.pageCourante = totalPages - 1; }
        if (etat.pageCourante < 0) { etat.pageCourante = 0; }

        var debut = etat.pageCourante * PAR_PAGE_PUBLIC;
        var surPage = visibles.slice(debut, debut + PAR_PAGE_PUBLIC);

        /* Les cartes des autres pages sont RETIRÉES du DOM, pas masquées : la
           grille ne contient que la douzaine affichée. */
        vider(grille);
        surPage.forEach(function (item) { grille.appendChild(cartePublique(item)); });

        if (videEl) { videEl.hidden = visibles.length !== 0; }
        if (compteurNb) { compteurNb.textContent = String(visibles.length); }
        if (compteurMot) { compteurMot.textContent = visibles.length === 1 ? "document" : "documents"; }

        rendrePaginationPublique(totalPages);
        majOptionsAnnees();
    }

    /* Le socle écrit le même HTML dans la barre du haut et dans celle du bas.
       Si les deux navs manquent, la fonction de rendu reste sans effet. */
    function rendrePaginationPublique(totalPages) {
        if (!rendreBarresPubliques) { return; }
        rendreBarresPubliques(etat.pageCourante, totalPages);
    }

    function changerFiltre() {
        etat.pageCourante = 0;
        ecrireFiltres();
        rendre();
    }

    /* --- Mémoire de la vue du visiteur ----------------------------- */
    function lireFiltres() {
        try {
            var brut = window.localStorage.getItem(CLE_FILTRES);
            if (!brut) { return null; }
            var objet = JSON.parse(brut);
            return (objet && typeof objet === "object") ? objet : null;
        } catch (e) { return null; }
    }

    function ecrireFiltres() {
        var vue = {
            dossiers: listeCoches(etat.choisisDossiers),
            annees: etat.filtreAnnee ? [etat.filtreAnnee] : [],
            types: etat.filtreType ? [etat.filtreType] : [],
            tags: etat.filtreTag ? [etat.filtreTag] : [],
            texte: etat.filtreTexte || ""
        };
        try { window.localStorage.setItem(CLE_FILTRES, JSON.stringify(vue)); } catch (e) {}
    }

    /* Les champs annees, types et tags sont des LISTES d'au plus un élément :
       une mémoire plus ancienne qui en portait plusieurs reste lisible, seul
       le premier élément est retenu, le reste est ignoré sans bruit. */
    function premierChoisi(liste) {
        if (!liste || !liste.join || !liste.length) { return ""; }
        return String(liste[0]);
    }

    /* Appliquée une fois, après la construction de l'arbre et des menus et
       avant le premier rendu. Les valeurs qui ne correspondent plus à rien
       (dossier supprimé de Zotero, nouvelle année) sont ignorées sans bruit. */
    function restaurerFiltres() {
        var vue = lireFiltres();
        if (!vue) { return; }
        var i;
        var dossiers = (vue.dossiers && vue.dossiers.join) ? vue.dossiers : [];
        for (i = 0; i < dossiers.length; i += 1) {
            var d = etat.parId[dossiers[i]];
            if (d && d.champ) { d.champ.checked = true; }
        }
        majChoisisDossiers();
        etat.dossiers.forEach(function (d) {
            if (d.champ && d.champ.checked) { majAncetres(d.id); }
        });
        var annee = premierChoisi(vue.annees);
        if (annee && selectAnnee) {
            etat.filtreAnnee = annee;
            selectAnnee.value = annee;
            if (selectAnnee.value !== annee) { selectAnnee.value = ""; etat.filtreAnnee = ""; }
        }
        var type = premierChoisi(vue.types);
        if (type && selectType) {
            etat.filtreType = type;
            selectType.value = type;
            if (selectType.value !== type) { selectType.value = ""; etat.filtreType = ""; }
        }
        var tag = premierChoisi(vue.tags);
        if (tag && selectTag) {
            etat.filtreTag = tag;
            selectTag.value = tag;
            if (selectTag.value !== tag) { selectTag.value = ""; etat.filtreTag = ""; }
        }
        if (vue.texte && recherchePublique) {
            recherchePublique.value = vue.texte;
            etat.filtreTexte = normaliser(vue.texte).trim().replace(/\s+/g, " ");
        }
    }

    /* --- Menus Année, Type et Tag de l'encadré ---------------------- */
    /* Options des trois select de l'encadré. Les comptes de l'année suivent
       les autres filtres actifs (texte, dossiers, type, tag), jamais l'année
       elle-même : recalculés après chaque rendu. Les comptes du type et du
       tag sont ceux du JSON, figés à la construction. */
    function majOptionsAnnees() {
        if (!selectAnnee) { return; }
        var comptes = {};
        var sansAnnee = 0;
        etat.docs.forEach(function (item) {
            if (!passeTexte(item) || !passeDossiers(item) || !passeTypes(item)
                || !passeTags(item)) { return; }
            if (item.annee === null || item.annee === undefined) { sansAnnee += 1; return; }
            var cle = String(item.annee);
            comptes[cle] = (comptes[cle] || 0) + 1;
        });
        vider(selectAnnee);
        selectAnnee.appendChild(el("option", { value: "", text: "Toutes" }));
        etat.annees.forEach(function (an) {
            var cle = String(an);
            selectAnnee.appendChild(el("option", { value: cle,
                text: cle + " (" + (comptes[cle] || 0) + ")" }));
        });
        selectAnnee.appendChild(el("option", { value: "none",
            text: "Sans année (" + sansAnnee + ")" }));
        selectAnnee.value = etat.filtreAnnee;
        if (selectAnnee.value !== etat.filtreAnnee) { selectAnnee.value = ""; }
    }

    function construireFiltresPublics() {
        if (selectType) {
            vider(selectType);
            selectType.appendChild(el("option", { value: "", text: "Tous" }));
            etat.types.forEach(function (t) {
                selectType.appendChild(el("option", { value: t.slug,
                    text: t.label + " (" + t.nb + ")" }));
            });
            selectType.value = "";
        }
        if (selectTag) {
            vider(selectTag);
            selectTag.appendChild(el("option", { value: "", text: "Tous" }));
            etat.tags.forEach(function (t) {
                selectTag.appendChild(el("option", { value: t.nom,
                    text: t.nom + " (" + t.nb + ")" }));
            });
            selectTag.value = "";
        }
        if (selectAnnee) {
            vider(selectAnnee);
            selectAnnee.appendChild(el("option", { value: "", text: "Toutes" }));
        }
        majOptionsAnnees();
    }

    /* --- Menu « Dossier » ------------------------------------------ */
    function descendants(id) {
        var liste = [];
        var pile = (etat.parId[id] ? etat.parId[id].enfants.slice() : []);
        while (pile.length) {
            var courant = pile.shift();
            liste.push(courant);
            if (etat.parId[courant]) { pile = pile.concat(etat.parId[courant].enfants); }
        }
        return liste;
    }

    function majAncetres(id) {
        var courant = etat.parId[id];
        while (courant && courant.parent && etat.parId[courant.parent]) {
            var pere = etat.parId[courant.parent];
            var cases = pere.enfants.map(function (fils) { return etat.parId[fils] ?
                etat.parId[fils].champ : null; }).filter(function (c) { return !!c; });
            var coches = 0;
            var melanges = 0;
            cases.forEach(function (c) { if (c.checked) { coches += 1; } else if (c.indeterminate) {
                melanges += 1; } });
            /* Le tiret n'est qu'un AFFICHAGE de la sélection partielle :
               l'état coché du parent reste celui de l'utilisateur, car il porte
               les documents rangés directement dans ce dossier. */
            pere.champ.indeterminate = !!(melanges || (coches > 0 && coches < cases.length));
            courant = pere;
        }
    }

    function majChoisisDossiers() {
        etat.choisisDossiers = {};
        etat.dossiers.forEach(function (d) { if (d.champ && d.champ.checked) {
            etat.choisisDossiers[d.id] = true; } });
    }

    /* --- Arbre des dossiers à cases à cocher ------------------------ */
    function construireArbrePublic() {
        if (!arbreDossiers) { return; }
        vider(arbreDossiers);
        var liste = el("div", { className: "biblio-arbre" });
        etat.dossiers.forEach(function (d) {
            /* Un dossier sans enfant annonce ses propres documents ; un dossier
               à enfants annonce tout son sous-arbre. */
            var nb = (d.enfants && d.enfants.length) ? d.items_total : d.items;
            var profondeur = Math.max(0, d.profondeur || 0);
            var champ = el("input", { type: "checkbox", className: "biblio-arbre-case",
                id: "biblio-dossier-" + d.id, value: d.id, "aria-label": d.nom });
            d.champ = champ;
            var nom = el("label", { className: "biblio-arbre-nom", "for": "biblio-dossier-" + d.id,
                title: d.nom, text: d.nom });
            var ligne = el("div", { className: "biblio-arbre-ligne" }, [
                champ,
                nom,
                el("span", { className: "biblio-arbre-nb", text: "(" + (nb || 0) + ")" })
            ]);
            ligne.style.paddingLeft = (4 + 10 * profondeur) + "px";
            champ.addEventListener("change", function () {
                var fils = descendants(champ.value);
                /* Cocher un parent coche tout son sous-arbre, le décocher
                   décoche son sous-arbre. */
                fils.forEach(function (id) {
                    if (etat.parId[id] && etat.parId[id].champ) {
                        etat.parId[id].champ.checked = champ.checked;
                        etat.parId[id].champ.indeterminate = false;
                    }
                });
                if (champ.checked) { champ.indeterminate = false; }
                /* Remonter la chaîne : un enfant décoché met son parent en état
                   indéterminé. */
                majAncetres(champ.value);
                majChoisisDossiers();
                changerFiltre();
            });
            liste.appendChild(ligne);
        });
        arbreDossiers.appendChild(liste);
        majLargeurSurvol(cotePublique, etat.dossiers);
    }

    /* --- Largeur de l'encadré au survol ----------------------------- */
    /* Calculée sur les DONNÉES (jamais sur les lignes du DOM) : un span de
       mesure .biblio-arbre-nom vit dans document.body, hors de l'encadré.
       Besoin d'une ligne = 4 + 10 * profondeur + 16 (case) + 2 + largeurNom
       + 2 + largeurCompteur, plus 26 de cadre. Plancher 460, plafond 640,
       borné à la largeur de fenêtre moins 32. Mesure à zéro : rien d'écrit,
       le repli CSS de 460 px reste. */
    function majLargeurSurvol(coteEl, entrees) {
        if (!coteEl || !entrees || !entrees.length) { return; }
        var sonde = el("span", { className: "biblio-arbre-nom" });
        var compteur = el("span", { className: "biblio-arbre-nb", text: "(000)" });
        [sonde, compteur].forEach(function (n) {
            n.style.position = "absolute";
            n.style.visibility = "hidden";
            n.style.left = "-9999px";
            n.style.top = "0";
            n.style.whiteSpace = "nowrap";
            document.body.appendChild(n);
        });
        var largeurCompteur = compteur.offsetWidth;
        var largeurNomMax = 0;
        var besoin = 0;
        entrees.forEach(function (entree) {
            if (!entree) { return; }
            var nom = (entree.nom !== undefined && entree.nom !== null) ? entree.nom : entree.name;
            sonde.textContent = String(nom || "");
            var largeurNom = sonde.offsetWidth;
            if (largeurNom > largeurNomMax) { largeurNomMax = largeurNom; }
            var profondeur = Math.max(0, Number(entree.profondeur) || 0);
            var total = 4 + 10 * profondeur + 16 + 2 + largeurNom + 2 + largeurCompteur + 26;
            if (total > besoin) { besoin = total; }
        });
        document.body.removeChild(sonde);
        document.body.removeChild(compteur);
        if (!largeurNomMax || !besoin) { return; }
        var largeur = Math.max(460, Math.ceil(besoin));
        if (largeur > 640) { largeur = 640; }
        var plafond = document.documentElement.clientWidth - 32;
        if (plafond > 0 && largeur > plafond) { largeur = plafond; }
        coteEl.style.setProperty("--biblio-cote-survol", largeur + "px");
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
        etat.dossiers = (donnees.dossiers || []).slice();
        etat.parId = {};
        etat.dossiers.forEach(function (d) { d.enfants = []; d.champ = null; etat.parId[d.id] = d; });
        etat.dossiers.forEach(function (d) { if (d.parent && etat.parId[d.parent]) {
            etat.parId[d.parent].enfants.push(d.id); } });

        etat.docs = (donnees.items || []).slice();
        etat.docs.forEach(function (item) { var tags = (item.tags && item.tags.join) ?
            item.tags.join(" ") : ""; item.titreNormalise = normaliser(item.titre); item.cherchable =
            normaliser([ item.titre, item.auteurs, item.resume, item.dossier, tags ].join(" ")); });
        etat.docs.sort(trier);

        var vues = {};
        etat.annees = [];
        etat.docs.forEach(function (item) { if (item.annee === null || item.annee === undefined) {
            return; } if (vues[item.annee] === true) { return; } vues[item.annee] = true;
            etat.annees.push(item.annee); });
        etat.annees.sort(function (a, b) { return b - a; });

        var parType = {};
        etat.types = [];
        etat.docs.forEach(function (item) { var slug = item.type_slug || "autre"; if
            (!parType[slug]) { parType[slug] = { slug: slug, label: item.type_label || slug, nb: 0,
            ordre: etat.types.length }; etat.types.push(parType[slug]); } parType[slug].nb += 1; });
        /* Compte décroissant puis libellé. */
        etat.types.sort(function (a, b) { if (a.nb !== b.nb) { return b.nb - a.nb; } var la =
            normaliser(a.label); var lb = normaliser(b.label); if (la < lb) { return -1; } return la
            > lb ? 1 : 0; });

        var parTag = {};
        etat.docs.forEach(function (item) { (item.tags || []).forEach(function (nom) { var cle =
            String(nom); if (!parTag[cle]) { parTag[cle] = { nom: cle, nb: 0 }; } parTag[cle].nb
            += 1; }); });
        etat.tags = Object.keys(parTag).map(function (cle) { return parTag[cle]; });
        etat.tags.sort(function (a, b) { var la = normaliser(a.nom); var lb = normaliser(b.nom);
            if (la < lb) { return -1; } return la > lb ? 1 : 0; });

        /* L'arbre est construit AVANT restaurerFiltres() : sans ses cases,
           la mémoire des dossiers échoue en silence. */
        construireArbrePublic();
        construireFiltresPublics();
        restaurerFiltres();
        rendre();
    }

    function erreurPublique(message) {
        if (!grille) { return; }
        vider(grille);
        grille.appendChild(el("p", { className: "biblio-erreur", text: message }));
    }

    function echecPublique() {
        erreurPublique("Les documents n'ont pas pu être chargés.");
        if (compteurNb) { compteurNb.textContent = "0"; }
    }

    /* --- Démarrage de la vue publique ------------------------------ */
    function demarrerVuePublique() {
        if (!app) { return; }
        if (!G) {
            erreurPublique("Le socle des applications (grille.js) n'a pas pu être chargé.");
            return;
        }
        /* Les trois menus déroulants de la barre ont laissé la place à
           l'encadré de gauche : arbre à cases, puis filtres Année, Type et
           Tag. Leurs options sont écrites par construireFiltresPublics(). */
        if (selectAnnee) {
            selectAnnee.addEventListener("change", function () {
                etat.filtreAnnee = selectAnnee.value;
                changerFiltre();
            });
        }
        if (selectType) {
            selectType.addEventListener("change", function () {
                etat.filtreType = selectType.value;
                changerFiltre();
            });
        }
        if (selectTag) {
            selectTag.addEventListener("change", function () {
                etat.filtreTag = selectTag.value;
                changerFiltre();
            });
        }

        /* Largeur de l'encadré au survol : recalculée après un redimensionnement
           (minuteur 150 ms) et dès que les polices sont prêtes. */
        window.addEventListener("resize", function () {
            window.clearTimeout(etat.minuteurSurvol);
            etat.minuteurSurvol = window.setTimeout(function () {
                majLargeurSurvol(cotePublique, etat.dossiers);
            }, 150);
        });
        if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
            document.fonts.ready.then(function () {
                majLargeurSurvol(cotePublique, etat.dossiers);
            });
        }

        if (recherchePublique) {
            recherchePublique.addEventListener("input", function () {
                window.clearTimeout(etat.minuteur); etat.minuteur = window.setTimeout(function () {
                etat.filtreTexte = normaliser(recherchePublique.value).trim() .replace(/\s+/g, " ");
                changerFiltre(); }, 150); });
        }

        /* Pagination du haut rangée dans la barre de filtres, juste avant le
           compteur. Le socle déplace le NŒUD, jamais de copie. */
        var navHaut = app.querySelector("#biblio-pagination-haut");
        var barrePublique = app.querySelector(".actus-bar");
        var compteur = app.querySelector(".actus-compteur");
        G.pagination.ranger(navHaut, barrePublique, compteur);

        /* La paire est créée une seule fois : le clic est branché une fois par
           nav et le même HTML est écrit dans les deux barres. Le changement de
           page reste ici, dans la vue publique. */
        rendreBarresPubliques = G.pagination.barres([navHaut, pagination], {
            page: function () { return etat.pageCourante; },
            aller: function (n) { etat.pageCourante = n; rendre(); },
            remonter: function () {
                G.remonter(app.querySelector(".actus-bar") || app);
            }
        });

        if (!urlDonnees) { echecPublique(); return; }
        window.fetch(urlDonnees.href).then(function (reponse) { if (!reponse.ok) { throw new
            Error("HTTP " + reponse.status); } return reponse.json(); }).then(function (donnees) {
            preparer(donnees); }).catch(function () { echecPublique(); });
    }

    /* ==================================================================
       7. VUE CONNECTÉE (arbre, tag, recherche, fiche, création, activité, déconnexion)
       ================================================================== */
    /* --- Fenêtre centrale de la fiche item -------------------------- */
    /* La fiche s'ouvre dans une fenêtre AU CENTRE de l'écran (classe
       --ouvert), par-dessus la liste, voile compris. Le retrait de
       `hidden` est différé de la durée du fondu à la fermeture. */
    function positionnerFenetreEmbarquee(ancreY) {
        /* Mode embarqué (iframe WordPress à hauteur automatique) : la boîte
           de référence de position:fixed est l'iframe elle-même, qui a la
           hauteur du contenu. La fenêtre doit donc tenir DANS le cadre,
           calée sur la carte cliquée (ancreY, coordonnées du document),
           sinon elle s'ouvrirait au milieu de toute la page, hors de ce
           que voit le visiteur. */
        var hauteurCadre = window.innerHeight || document.documentElement.clientHeight;
        var hauteurMax = Math.min(720, hauteurCadre);
        var haut;
        if (typeof ancreY === "number") {
            haut = Math.round(ancreY - Math.round(hauteurMax * 0.35));
        } else {
            haut = parseFloat(detailEl.style.top) || 0;
        }
        haut = Math.max(0, Math.min(haut, Math.max(0, hauteurCadre - hauteurMax)));
        detailEl.style.top = haut + "px";
        detailEl.style.maxHeight = hauteurMax + "px";
    }

    function panneauDetail(visible, ancreY) {
        if (!detailEl) { return; }
        if (etat.minuteurPanneau) {
            window.clearTimeout(etat.minuteurPanneau);
            etat.minuteurPanneau = null;
        }
        if (visible) {
            if (typeof ancreY === "number") { etat.ancreDetail = ancreY; }
            if (document.body.classList.contains("ksln-embed")) {
                detailEl.classList.add("biblio-plus-detail--embarque");
                positionnerFenetreEmbarquee(ancreY);
            } else {
                detailEl.classList.remove("biblio-plus-detail--embarque");
                detailEl.style.top = "";
                detailEl.style.maxHeight = "";
            }
            detailEl.hidden = false;
            void detailEl.offsetWidth;
            detailEl.classList.add("biblio-plus-detail--ouvert");
            detailEl.scrollTop = 0;
            if (voileEl) {
                voileEl.hidden = false;
                void voileEl.offsetWidth;
                voileEl.classList.add("biblio-plus-voile--visible");
            }
            return;
        }
        detailEl.classList.remove("biblio-plus-detail--ouvert");
        if (voileEl) {
            voileEl.classList.remove("biblio-plus-voile--visible");
            voileEl.hidden = true;
        }
        etat.minuteurPanneau = window.setTimeout(function () { etat.minuteurPanneau = null; if
            (detailEl && !detailEl.classList.contains("biblio-plus-detail--ouvert")) {
            detailEl.hidden = true; } }, 220);
    }

    function fermerPanneauDetail() {
        etat.detail = null;
        etat.creation = null;
        panneauDetail(false);
    }

    /* --- Messages et chargement ------------------------------------ */
    function erreurAfficher(message) {
        if (!erreurEl) { return; }
        erreurEl.textContent = message || "";
        erreurEl.hidden = !message;
    }

    function erreurEffacer() {
        if (!erreurEl) { return; }
        erreurEl.textContent = "";
        erreurEl.hidden = true;
    }

    /* Le pop-up n'apparaît qu'au-delà d'un court délai et s'efface avec une
       petite grâce : les appels qui s'enchaînent au démarrage donnent un
       seul voile au lieu d'un clignotement à chaque requête. */
    var DELAI_CHARGEMENT = 150;
    var GRACE_CHARGEMENT = 240;
    var minuteurChargement = null;
    var masquageChargement = null;

    /* Mode embarqué (iframe WordPress à hauteur automatique) : position:fixed
       se rapporte à l'iframe entière, qui a la hauteur du contenu. Le pop-up
       est donc calé dans la partie visible : sur la fiche ouverte s'il y en a
       une, sinon sous la barre de l'application (remonter y place le visiteur
       au changement de page). */
    function positionnerChargement() {
        if (!chargementEl) { return; }
        if (!document.body.classList.contains("ksln-embed")) {
            chargementEl.style.alignItems = "";
            chargementEl.style.paddingTop = "";
            return;
        }
        var haut = 0;
        if (detailEl && !detailEl.hidden) {
            haut = (parseFloat(detailEl.style.top) || 0) + 90;
        } else {
            var ancre = appPlus ? appPlus.querySelector(".biblio-plus-barre") : null;
            var noeud = ancre || appPlus;
            if (noeud) { haut = noeud.getBoundingClientRect().top + window.pageYOffset; }
            haut += 150;
        }
        chargementEl.style.alignItems = "flex-start";
        chargementEl.style.paddingTop = Math.max(0, Math.round(haut)) + "px";
    }

    function chargementDebut() {
        etat.chargements += 1;
        if (masquageChargement) {
            window.clearTimeout(masquageChargement);
            masquageChargement = null;
        }
        if (minuteurChargement) { return; }
        if (chargementEl && !chargementEl.hidden) { return; }
        minuteurChargement = window.setTimeout(function () {
            minuteurChargement = null;
            if (etat.chargements === 0) { return; }
            positionnerChargement();
            montrer(chargementEl, true);
        }, DELAI_CHARGEMENT);
    }

    function chargementFin() {
        etat.chargements = Math.max(0, etat.chargements - 1);
        if (etat.chargements > 0) { return; }
        if (minuteurChargement) {
            window.clearTimeout(minuteurChargement);
            minuteurChargement = null;
        }
        if (!chargementEl || chargementEl.hidden) { return; }
        if (masquageChargement) { return; }
        masquageChargement = window.setTimeout(function () {
            masquageChargement = null;
            if (etat.chargements === 0) { montrer(chargementEl, false); }
        }, GRACE_CHARGEMENT);
    }

    function messageConnexion(texte) {
        if (!messageConnexionEl) { return; }
        messageConnexionEl.textContent = texte || "";
        messageConnexionEl.hidden = !texte;
    }

    function messageCollections(texte) {
        if (!collectionsMessageEl) { return; }
        collectionsMessageEl.textContent = texte || "";
        collectionsMessageEl.hidden = !texte;
    }

    function statutDetail(texte) {
        var d = etat.detail;
        if (!d || !d.statutEl) { return; }
        d.statutEl.textContent = texte || "";
        d.statutEl.hidden = !texte;
    }

    function statutCreation(texte) {
        var c = etat.creation;
        if (!c || !c.statutEl) { return; }
        c.statutEl.textContent = texte || "";
        c.statutEl.hidden = !texte;
    }

    /* --- Tableau de bord ------------------------------------------- */
    function chargerMetaTypes() {
        if (etat.itemTypes) { return Promise.resolve(etat.itemTypes); }
        return requete("/api/v1/meta/itemtypes").then(function (data) { etat.itemTypes = (data &&
            data.itemTypes) || []; etat.itemTypesParType = {}; etat.itemTypes.forEach(function (t) {
            etat.itemTypesParType[t.itemType] = t; }); return etat.itemTypes; }).catch(function (err) {
            if (err.status === 401) { throw err; } etat.itemTypes = []; return etat.itemTypes; });
    }

    function trierTypes(types) {
        return (types || []).slice().sort(function (a, b) { return
            String(libelleType(a.itemType)).localeCompare(String(libelleType(b.itemType)), "fr"); });
    }

    /* Consultation seule (compte du Parlement) : tout est lisible, rien ne se modifie.
       La modification demande le bouton « Se connecter avec Zotero ». */
    function appliquerMode() {
        var lecture = estLectureSeule();
        montrer(boutonZotero, lecture);
        /* La barre du haut ne portait que le choix de la bibliothèque (descendu
           dans le pied de page) : elle ne réapparaît que pour le bouton Zotero
           de la consultation seule. */
        montrer(barrePlusEl, lecture);
        montrer(lectureEl, lecture);
        montrer(aideZoteroEl, lecture);
        if (ajouterItemBtn) { ajouterItemBtn.hidden = lecture; }
        montrer(nouvelleCollectionBtn, !lecture);
        if (lecture) {
            montrer(renommerCollectionBtn, false);
            montrer(collectionFormEl, false);
        }
    }

    function chargerTableauDeBord() {
        if (!etat.session) { afficherVuePublique(); return; }
        erreurEffacer();
        montrer(dashboardEl, true);
        montrer(creationEl, false);
        montrer(activiteEl, false);
        montrer(vueBiblioEl, true);
        if (ongletBiblio) { ongletBiblio.classList.add("actif"); }
        if (ongletActivite) { ongletActivite.classList.remove("actif"); }

        Promise.all([ requete("/api/v1/me"), requete("/api/v1/libraries") ]).then(function
            (resultats) { etat.user = resultats[0].user; etat.libraries = resultats[1].libraries ||
            []; etat.mode = (etat.user && etat.user.mode) ? etat.user.mode : "ecriture";
            appliquerMode(); if (piedNomEl) { piedNomEl.textContent = (etat.user &&
            etat.user.username ? etat.user.username : "") + (estLectureSeule() ?
            " (consultation)" : ""); } vider(libSelect); etat.libraries.forEach(function (lib) { var suffixe = ""; if
            (lib.type === "group") { suffixe = " (groupe)"; } else if (lib.type === "user") {
            suffixe = " (personnelle)"; } libSelect.appendChild(el("option", { value: lib.id, text:
            lib.name + suffixe })); }); var defaut = null; etat.libraries.forEach(function (lib) {
            if (!defaut && lib.type === "group") { defaut = lib.id; } }); if (!defaut &&
            etat.libraries.length) { defaut = etat.libraries[0].id; } if (!defaut) { defaut =
            "user"; } var existe = etat.libraries.some(function (lib) { return lib.id === etat.lib;
            }); if (!etat.lib || !existe) { etat.lib = defaut; } libSelect.value = etat.lib; return
            chargerMetaTypes(); }).then(function () { return chargerCollections(); }).then(function
            () { return chargerTagsFiltre(); }).then(function () { return chargerFacettesPrivees();
            }).then(function () { return chargerItems();
            }).catch(function (err) { if (err.status === 401) { return; } gererErreur(err); });
    }

    /* --- Collections ----------------------------------------------- */
    /* Les comptes demandés au serveur sont ceux du SOUS-ARBRE
       (counts=subtree=1) : l'arbre affiche subtree_num_items quand il est
       présent, sinon num_items. Un backend plus ancien ignore le paramètre
       et ne renvoie pas subtree_num_items : aucun message, comptes directs. */
    function chargerCollections() {
        if (!etat.lib || !etat.session) { return Promise.resolve(); }
        return requete("/api/v1/libraries/" + encoder(etat.lib)
            + "/collections?counts=subtree=1").then(function
            (data) { etat.collections = (data && data.collections) || []; etat.selectedCollectionObj
            = null; if (etat.collectionActive !== "all") { etat.collections.forEach(function (col) {
            if (col.key === etat.collectionActive) { etat.selectedCollectionObj = col; } }); if
            (!etat.selectedCollectionObj) { etat.collectionActive = "all"; } }
            construireMenuNiveau1(); construireArbre();
            majBoutonRenommer(); }).catch(function (err) { gererErreur(err); });
    }

    /* Collections racines de la bibliothèque active : parent nul, ou parent
       qui n'est pas dans la liste (donnée orpheline), triées par nom. */
    function racinesCollections() {
        var parCle = {};
        etat.collections.forEach(function (col) { parCle[col.key] = col; });
        return etat.collections.filter(function (col) {
            return !col.parent || !parCle[col.parent];
        }).slice().sort(function (a, b) {
            return String(a.name || "").localeCompare(String(b.name || ""), "fr");
        });
    }

    /* Menu des collections de niveau 1 : « Toute la bibliothèque » d'abord,
       puis les racines. La valeur retenue est etat.niveau1 ; une clé qui
       n'existe plus (changement de bibliothèque, collection supprimée)
       retombe sur « all ». */
    function construireMenuNiveau1() {
        if (!niveau1Select) { return; }
        vider(niveau1Select);
        niveau1Select.appendChild(el("option", { value: "all", text: "Toute la bibliothèque" }));
        racinesCollections().forEach(function (col) {
            niveau1Select.appendChild(el("option", { value: col.key, text: col.name }));
        });
        var existe = etat.niveau1 === "all" || etat.collections.some(function (col) {
            return col.key === etat.niveau1;
        });
        if (!existe) { etat.niveau1 = "all"; }
        niveau1Select.value = etat.niveau1;
    }

    /* Filtre par tag, sous l'arborescence : liste des étiquettes de la
       bibliothèque active (GET /tags, déjà triée côté serveur) avec leur
       nombre d'items. La valeur retenue est le nom exact de l'étiquette,
       transmis tel quel en paramètre `tag` de /items. Repli silencieux :
       en cas d'erreur, seul « Tous les tags » reste proposé. */
    function chargerTagsFiltre() {
        if (!tagSelect || !etat.lib || !etat.session) { return Promise.resolve(); }
        return requete("/api/v1/libraries/" + encoder(etat.lib) + "/tags").then(function (data) { var
            brut = (data && data.tags) || []; var tags = []; brut.forEach(function (t) { var nom =
            (typeof t === "string") ? t : ((t && t.tag) ? t.tag : ""); nom = String(nom).trim(); if
            (!nom) { return; } var nb = (t && typeof t.count === "number") ? t.count : 0; tags.push({
            tag: nom, count: nb }); }); vider(tagSelect); tagSelect.appendChild(el("option", { value:
            "", text: "Tous les tags" })); tags.forEach(function (t) { var libelle = t.count > 0 ?
            (t.tag + " (" + t.count + ")") : t.tag; tagSelect.appendChild(el("option", { value: t.tag,
            text: libelle })); }); var existe = tags.some(function (t) { return t.tag === etat.tag; });
            if (!existe) { etat.tag = ""; } tagSelect.value = etat.tag; }).catch(function () {
            vider(tagSelect); tagSelect.appendChild(el("option", { value: "", text: "Tous les tags" }));
            etat.tag = ""; tagSelect.value = ""; });
    }

    /* Facettes Année et Type de la vue privée : GET /collections/<cle>/facets
       suit la collection, le sous-arbre, q et tag, jamais year ni itemType.
       Repli silencieux : toute erreur (404, 4xx, 5xx, réseau) laisse les
       listes existantes telles quelles, sans message ni exception. */
    var facettesSequence = 0;
    var itemsSequence = 0;

    function optionExiste(select, valeur) {
        if (!select) { return false; }
        for (var i = 0; i < select.options.length; i += 1) {
            if (select.options[i].value === valeur) { return true; }
        }
        return false;
    }

    function majFacettesAnnees(years) {
        if (!anneeSelect) { return false; }
        var parAnnee = [];
        var sansAnnee = 0;
        var aSansAnnee = false;
        (years || []).forEach(function (entree) {
            if (!entree || typeof entree !== "object") { return; }
            var nb = (typeof entree.count === "number") ? entree.count : 0;
            if (entree.year === null || entree.year === undefined) {
                sansAnnee += nb;
                aSansAnnee = true;
                return;
            }
            var annee = Number(entree.year);
            if (!isFinite(annee)) { return; }
            parAnnee.push({ annee: annee, count: nb });
        });
        parAnnee.sort(function (a, b) { return b.annee - a.annee; });
        vider(anneeSelect);
        anneeSelect.appendChild(el("option", { value: "", text: "Toutes les années" }));
        parAnnee.forEach(function (entree) {
            anneeSelect.appendChild(el("option", { value: String(entree.annee),
                text: entree.annee + " (" + entree.count + ")" }));
        });
        if (aSansAnnee) {
            anneeSelect.appendChild(el("option", { value: "none",
                text: "Sans année (" + sansAnnee + ")" }));
        }
        if (!optionExiste(anneeSelect, etat.annee)) {
            etat.annee = "";
            anneeSelect.value = "";
            return true;
        }
        anneeSelect.value = etat.annee;
        return false;
    }

    function majFacettesTypes(itemTypes) {
        if (!typeSelect) { return false; }
        var liste = [];
        (itemTypes || []).forEach(function (entree) {
            if (!entree || typeof entree !== "object" || !entree.itemType) { return; }
            liste.push({
                code: String(entree.itemType),
                label: entree.label ? String(entree.label) : String(entree.itemType),
                count: (typeof entree.count === "number") ? entree.count : 0
            });
        });
        vider(typeSelect);
        typeSelect.appendChild(el("option", { value: "", text: "Tous les types" }));
        liste.forEach(function (entree) {
            /* La valeur est le code Zotero, jamais le libellé français. */
            typeSelect.appendChild(el("option", { value: entree.code,
                text: entree.label + " (" + entree.count + ")" }));
        });
        if (!optionExiste(typeSelect, etat.itemType)) {
            etat.itemType = "";
            typeSelect.value = "";
            return true;
        }
        typeSelect.value = etat.itemType;
        return false;
    }

    function chargerFacettesPrivees() {
        if ((!anneeSelect && !typeSelect) || !etat.lib || !etat.session) {
            return Promise.resolve();
        }
        facettesSequence += 1;
        var sequence = facettesSequence;
        var chemin = "/api/v1/libraries/" + encoder(etat.lib)
            + "/collections/" + encoder(etat.collectionActive)
            + "/facets?subtree=1&q=" + encoder(etat.q)
            + (etat.tag ? "&tag=" + encoder(etat.tag) : "");
        return requete(chemin).then(function (data) {
            if (sequence !== facettesSequence) { return; }
            if (!data || typeof data !== "object") { return; }
            var aAnnees = Array.isArray(data.years);
            var aTypes = Array.isArray(data.itemTypes);
            if (!aAnnees && !aTypes) { return; }
            var relance = false;
            if (aAnnees && majFacettesAnnees(data.years)) { relance = true; }
            if (aTypes && majFacettesTypes(data.itemTypes)) { relance = true; }
            if (relance) {
                etat.start = 0;
                chargerItems();
            }
        }).catch(function () { /* repli silencieux */ });
    }

    /* Changement de collection (arbre, menu niveau 1, bibliothèque) :
       année, type, tag et recherche reviennent à vide, page 1. */
    function reinitialiserFiltresPrives() {
        etat.annee = "";
        etat.itemType = "";
        etat.tag = "";
        etat.q = "";
        etat.start = 0;
        window.clearTimeout(etat.rechercheTimer);
        if (anneeSelect) { anneeSelect.value = ""; }
        if (typeSelect) { typeSelect.value = ""; }
        if (tagSelect) { tagSelect.value = ""; }
        if (rechercheEl) { rechercheEl.value = ""; }
    }

    /* Branche affichée dans l'arbre privé : « all » garde toutes les racines,
       une clé ne montre que SA branche, la racine choisie comprise. Une clé
       qui n'existe plus retombe sur « all ». */
    function preparerBranchePrivee() {
        var parCle = {};
        etat.collections.forEach(function (col) { parCle[col.key] = { col: col, enfants: [] }; });
        var racines = [];
        etat.collections.forEach(function (col) { var noeud = parCle[col.key]; if (col.parent &&
            parCle[col.parent]) { parCle[col.parent].enfants.push(noeud); } else {
            racines.push(noeud); } });
        function trier(a, b) {
            return String(a.col.name || "").localeCompare(String(b.col.name || ""), "fr");
        }
        racines.sort(trier);
        Object.keys(parCle).forEach(function (cle) { parCle[cle].enfants.sort(trier); });
        if (etat.niveau1 === "all") { return racines; }
        var choisie = parCle[etat.niveau1] || null;
        if (!choisie) { etat.niveau1 = "all"; return racines; }
        var racine = choisie;
        var garde = 0;
        while (racine.col.parent && parCle[racine.col.parent] && garde < 50) {
            racine = parCle[racine.col.parent];
            garde += 1;
        }
        return [racine];
    }

    function construireArbre() {
        if (!collectionsEl) { return; }
        vider(collectionsEl);
        var affichees = preparerBranchePrivee();

        function liPour(cle, nom, nb, noeudsEnfants, aEnfants, ouvert) {
            var actif = etat.collectionActive === cle;
            var toggle = el("button", { type: "button", className: "biblio-arbre-toggle" +
                (aEnfants ? "" : " biblio-arbre-toggle--vide"), "aria-label": aEnfants ?
                (ouvert ? "Replier" : "Déplier") : "Feuille", "aria-expanded": aEnfants ? (ouvert ?
                "true" : "false") : "false", text: aEnfants ? (ouvert ? "▾" : "▸") : "▸" });
            if (aEnfants) {
                toggle.addEventListener("click", function (ev) { ev.stopPropagation();
                    etat.expanded[cle] = !etat.expanded[cle]; construireArbre(); });
            }
            var nomBtn = el("button", { type: "button", className: "biblio-arbre-nom" + (actif
                ? " actif" : ""), title: nom, text: nom });
            nomBtn.setAttribute("data-cle", cle);
            nomBtn.addEventListener("click", function () { selectionnerCollection(cle); });
            var nbSpan = el("span", { className: "biblio-arbre-nb", text: nb });
            nbSpan.setAttribute("data-nb-cle", cle);
            var ligne = el("div", { className: "biblio-arbre-ligne" + (actif ? " actif" : "")
                }, [toggle, nomBtn, nbSpan]);
            var li = el("li", {}, [ligne]);
            if (aEnfants) {
                var ulEnfants = el("ul", {}, noeudsEnfants.map(rendreNoeud));
                ulEnfants.hidden = !ouvert;
                li.appendChild(ulEnfants);
            }
            return li;
        }

        /* Compte affiché : celui du sous-arbre quand le serveur le donne
           (counts=subtree=1), sinon le compte direct. Aucun message. */
        function nbDe(col) {
            if (col.subtree_num_items !== undefined && col.subtree_num_items !== null) {
                return col.subtree_num_items;
            }
            return (col.num_items === undefined || col.num_items === null) ? 0 : col.num_items;
        }

        function rendreNoeud(noeud) {
            var col = noeud.col;
            var nb = String(nbDe(col));
            var aEnfants = noeud.enfants.length > 0;
            var ouvert = !!etat.expanded[col.key];
            return liPour(col.key, col.name, nb, noeud.enfants, aEnfants, ouvert);
        }

        /* La ligne « Toute la bibliothèque » a quitté l'arbre : elle est
           portée par le menu de niveau 1 de la bascule. */
        collectionsEl.appendChild(el("ul", { className: "biblio-arbre" },
            affichees.map(rendreNoeud)));
        majLargeurSurvol(cotePriveeEl, entreesSurvol(affichees));
    }

    /* Entrées de la mesure du survol : les collections affichées dans
       l'arbre privé, avec leur profondeur (0 pour la racine affichée). */
    function entreesSurvol(noeuds) {
        var entrees = [];
        function descendre(liste, profondeur) {
            (liste || []).forEach(function (noeud) {
                entrees.push({ nom: noeud.col.name, profondeur: profondeur });
                descendre(noeud.enfants, profondeur + 1);
            });
        }
        descendre(noeuds, 0);
        return entrees;
    }

    /* Choix dans le menu de niveau 1 : la collection active devient la
       racine choisie (« all » = toute la bibliothèque), l'arbre est
       reconstruit, la fiche fermée, l'erreur effacée, les items rechargés. */
    function choisirNiveau1(cle) {
        var valeur = cle || "all";
        etat.niveau1 = valeur;
        etat.collectionActive = valeur;
        reinitialiserFiltresPrives();
        etat.selectedCollectionObj = null;
        etat.collections.forEach(function (col) { if (col.key === valeur) {
            etat.selectedCollectionObj = col; } });
        if (valeur !== "all") {
            var aEnfants = etat.collections.some(function (col) { return col.parent === valeur; });
            if (aEnfants) { etat.expanded[valeur] = true; }
        }
        construireArbre();
        majBoutonRenommer();
        fermerPanneauDetail();
        erreurEffacer();
        chargerFacettesPrivees();
        chargerItems();
    }

    function majBoutonRenommer() {
        if (!renommerCollectionBtn) { return; }
        var visible = !!etat.selectedCollectionObj && !estLectureSeule();
        renommerCollectionBtn.hidden = !visible;
        if (!visible && !collectionFormEl.hidden) { montrer(collectionFormEl, false); }
    }

    function selectionnerCollection(cle) {
        etat.collectionActive = cle;
        reinitialiserFiltresPrives();
        etat.selectedCollectionObj = null;
        etat.collections.forEach(function (col) { if (col.key === cle) { etat.selectedCollectionObj
            = col; } });
        construireArbre();
        majBoutonRenommer();
        fermerPanneauDetail();
        erreurEffacer();
        chargerFacettesPrivees();
        chargerItems();
    }

    function ouvrirFormNouvelleCollection() {
        if (!collectionFormEl) { return; }
        vider(collectionFormEl);
        montrer(collectionFormEl, true);
        messageCollections("");
        var nom = el("input", { type: "text", id: "biblio-plus-nouvelle-collection-nom", placeholder: "Nom de la collection" });
        var parent = el("select", { id: "biblio-plus-nouvelle-collection-parent" });
        parent.appendChild(el("option", { value: "", text: "Aucune (racine)" }));
        etat.collections.forEach(function (col) { parent.appendChild(el("option", { value: col.key,
            text: col.name })); });
        var valider = el("button", { type: "button", className:
            "biblio-plus-btn biblio-plus-btn--principal", id:
            "biblio-plus-nouvelle-collection-valider", text: "Créer" });
        var annuler = el("button", { type: "button", className: "biblio-plus-btn", id:
            "biblio-plus-nouvelle-collection-annuler", text: "Annuler" });
        valider.addEventListener("click", function () { var name = nom.value.trim(); if (!name) {
            messageCollections("Le nom de la collection est obligatoire."); return; }
            requete("/api/v1/libraries/" + encoder(etat.lib) + "/collections", { method: "POST", body: {
            name: name, parent: parent.value || null } }).then(function () {
            messageCollections("Collection créée."); montrer(collectionFormEl, false); erreurEffacer();
            return chargerCollections(); }).catch(function (err) { if (err.status === 401) { return; }
            messageCollections("La création a échoué : " + err.message); gererErreur(err); }); });
        annuler.addEventListener("click", function () { montrer(collectionFormEl, false); });
        collectionFormEl.appendChild(el("label", { for: "biblio-plus-nouvelle-collection-nom", text: "Nom de la collection" }));
        collectionFormEl.appendChild(nom);
        collectionFormEl.appendChild(el("label", { for: "biblio-plus-nouvelle-collection-parent", text: "Collection parente (facultative)" }));
        collectionFormEl.appendChild(parent);
        collectionFormEl.appendChild(el("div", { className: "biblio-plus-collection-form-actions" }, [valider, annuler]));
        try { nom.focus(); } catch (e) { /* rien */ }
    }

    function ouvrirFormRenommerCollection() {
        var col = etat.selectedCollectionObj;
        if (!col || !collectionFormEl) { return; }
        vider(collectionFormEl);
        montrer(collectionFormEl, true);
        messageCollections("");
        var nom = el("input", { type: "text", id: "biblio-plus-renommer-collection-nom", placeholder: "Nouveau nom" });
        nom.value = col.name;
        var valider = el("button", { type: "button", className:
            "biblio-plus-btn biblio-plus-btn--principal", id:
            "biblio-plus-renommer-collection-valider", text: "Valider" });
        var annuler = el("button", { type: "button", className: "biblio-plus-btn", id:
            "biblio-plus-renommer-collection-annuler", text: "Annuler" });
        valider.addEventListener("click", function () { var name = nom.value.trim(); if (!name) {
            messageCollections("Le nom de la collection est obligatoire."); return; }
            requete("/api/v1/libraries/" + encoder(etat.lib) + "/collections/" + encoder(col.key), {
            method: "PUT", body: { version: col.version, name: name } }).then(function () {
            messageCollections("Collection renommée."); montrer(collectionFormEl, false);
            erreurEffacer(); return chargerCollections(); }).catch(function (err) { if (err.status
            === 401) { return; } messageCollections("Le renommage a échoué : " + err.message);
            gererErreur(err); }); });
        annuler.addEventListener("click", function () { montrer(collectionFormEl, false); });
        collectionFormEl.appendChild(el("label", { for: "biblio-plus-renommer-collection-nom", text: "Nouveau nom de la collection" }));
        collectionFormEl.appendChild(nom);
        collectionFormEl.appendChild(el("div", { className: "biblio-plus-collection-form-actions" }, [valider, annuler]));
        try { nom.focus(); } catch (e) { /* rien */ }
    }

    /* --- Liste des items ------------------------------------------- */
    /* Agrégation du sous-arbre : la requête porte subtree=1 et le mode
       n'est retenu que si la réponse porte subtree === true. Un backend
       plus ancien ignore le paramètre et ne renvoie pas le drapeau : la
       requête est rejouée SANS subtree=1, sans message d'erreur. */
    function chargerItems() {
        if (!etat.lib || !etat.session) { return Promise.resolve(); }
        itemsSequence += 1;
        var sequence = itemsSequence;
        var base = "/api/v1/libraries/" + encoder(etat.lib)
            + "/collections/" + encoder(etat.collectionActive)
            + "/items?limit=" + PAR_PAGE + "&start=" + etat.start
            + "&q=" + encoder(etat.q)
            + (etat.tag ? "&tag=" + encoder(etat.tag) : "")
            + (etat.annee ? "&year=" + encoder(etat.annee) : "")
            + (etat.itemType ? "&itemType=" + encoder(etat.itemType) : "")
            + "&sort=year";
        function demander(sousArbre) {
            return requete(base + (sousArbre ? "&subtree=1" : ""));
        }
        function appliquer(data) {
            etat.items = (data && data.items) || [];
            etat.total = data && typeof data.total === "number" ? data.total : etat.items.length;
            rendreItems();
            majPagination();
        }
        return demander(true).then(function (data) {
            if (sequence !== itemsSequence) { return null; }
            if (data && data.subtree === true) { return data; }
            return demander(false);
        }).then(function (data) {
            /* Une requête plus récente a pris le relais : ne pas écraser
               l'affichage avec une réponse périmée. */
            if (sequence !== itemsSequence) { return; }
            appliquer(data);
        }).catch(function (err) {
            if (sequence !== itemsSequence) { return; }
            gererErreur(err);
        });
    }

    /* Chemin de l'item dans l'arbre des collections : le bandeau de tête
       de la carte (signet) porte le dossier de PREMIER NIVEAU, son title
       le chemin complet, comme les cartes de « Bibliothèque ».
       Les clés de collections viennent du résumé d'item ; l'arbre de la
       bibliothèque active donne les noms et la chaîne des parents. */
    function cheminItem(item) {
        var cles = item.collections || [];
        if (!cles.length || !etat.collections.length) { return null; }
        var parCle = {};
        etat.collections.forEach(function (c) { parCle[c.key] = c; });
        for (var i = 0; i < cles.length; i += 1) {
            var col = parCle[cles[i]];
            if (!col) { continue; }
            var noms = [col.name];
            var garde = 0;
            while (col.parent && parCle[col.parent] && garde < 50) {
                col = parCle[col.parent];
                noms.unshift(col.name);
                garde += 1;
            }
            return { racine: noms[0], chemin: noms.join(" \u203a ") };
        }
        return null;
    }

    function rendreItems() {
        if (!itemsEl) { return; }
        vider(itemsEl);
        if (compteurEl) { compteurEl.textContent = etat.total + (etat.total === 1 ? " item" : " items"); }
        etat.items.forEach(function (item) {
            var signet = cheminItem(item);
            var carte = construireCarte({
                variante: "connecte",
                cle: item.key,
                typeLabel: libelleType(item.itemType),
                titre: item.title,
                texte: item.abstractNote,
                auteurs: item.creators_summary || "",
                date: item.date || "",
                signet: signet,
                corbeille: !!item.deleted
            });
            /* Ancre de la fenêtre en mode embarqué : milieu de la carte
               cliquée, en coordonnées du document. */
            function ancreCarte() {
                var rect = carte.getBoundingClientRect();
                return rect.top + window.pageYOffset + Math.min(rect.height / 2, 80);
            }
            carte.addEventListener("click", function () { ouvrirItem(item.key, ancreCarte()); });
            carte.addEventListener("keydown", function (ev) {
                if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    ouvrirItem(item.key, ancreCarte());
                }
            });
            itemsEl.appendChild(carte);
        });
        montrer(itemsVideEl, etat.items.length === 0);
    }

    /* Pagination : même barre numérotée que les autres applications
       mkdocs (grille.css + KslnGrille.pagination dans grille.js). La
       pagination reste côté serveur : etat.start et PAR_PAGE commandent
       l'appel chargerItems. */
    function majPagination() {
        if (!rendreBarresPlus) { return; }
        var totalPages = Math.max(1, Math.ceil(etat.total / PAR_PAGE));
        var page = Math.min(totalPages - 1, Math.floor(etat.start / PAR_PAGE));
        rendreBarresPlus(page, totalPages);
    }

    /* --- Éditeur de créateurs -------------------------------------- */
    function creerEditeurCreateurs(createurs, options) {
        options = options || {};
        var sansTitre = !!options.sansTitre;
        var classeChamp = options.classeChamp || null;
        var lignesEl = el("div", { className: "biblio-plus-createurs-lignes" });
        var lignes = [];

        function ajouterLigne(createur) {
            var c = createur || {};
            var nomValeur = c.lastName !== undefined ? (c.lastName || "") : (c.name || "");
            var prenomValeur = c.firstName || "";
            var mode = (c.name && !c.lastName) ? "name" : "lastName";
            var typeValeur = c.creatorType || "author";

            var typeSel = el("select", { "aria-label": "Type de créateur", className: classeChamp });
            var types = CREATOR_TYPES.slice();
            var connu = types.some(function (o) { return o[0] === typeValeur; });
            if (!connu) { types.push([typeValeur, typeValeur]); }
            types.forEach(function (o) { var opt = el("option", { value: o[0], text: o[1] }); if
                (o[0] === typeValeur) { opt.selected = true; } typeSel.appendChild(opt); });
            var nomInput = el("input", { type: "text", placeholder: "Nom", className: classeChamp });
            nomInput.value = nomValeur;
            var prenomInput = el("input", { type: "text", placeholder: "Prénom", className: classeChamp });
            prenomInput.value = prenomValeur;
            var supprBtn = options.boutonSuppr
                ? el("button", { type: "button", className: "biblio-plus-createur-suppr", "aria-label":
                    "Supprimer cet auteur", title: "Supprimer cet auteur", text: "×" })
                : el("button", { type: "button", className: "biblio-plus-btn", text: "Supprimer" });
            var ligne = {
                typeSel: typeSel,
                nomInput: nomInput,
                prenomInput: prenomInput,
                mode: mode
            };
            var rangee = el("div", { className: "biblio-plus-createur-ligne" }, [typeSel, nomInput, prenomInput, supprBtn]);
            supprBtn.addEventListener("click", function () { var idx = lignes.indexOf(ligne); if
                (idx !== -1) { lignes.splice(idx, 1); } if (rangee.parentNode) {
                rangee.parentNode.removeChild(rangee); } });
            lignes.push(ligne);
            lignesEl.appendChild(rangee);
        }

        (createurs || []).forEach(ajouterLigne);

        var ajouterBtn = el("button", { type: "button", className: "biblio-plus-btn", text: "Ajouter un auteur" });
        ajouterBtn.addEventListener("click", function () { ajouterLigne({}); });

        function collecter() {
            var sortie = [];
            lignes.forEach(function (l) { var nom = l.nomInput.value.trim(); var prenom =
                l.prenomInput.value.trim(); if (!nom && !prenom) { return; } var obj = {
                creatorType: l.typeSel.value }; if (prenom) { obj.firstName = prenom; obj.lastName =
                nom; } else if (l.mode === "name") { obj.name = nom; } else { obj.lastName = nom; }
                sortie.push(obj); });
            return sortie;
        }

        var racine = sansTitre
            ? el("div", { className: "biblio-plus-bloc" }, [lignesEl, ajouterBtn])
            : el("div", { className: "biblio-plus-bloc" }, [ el("h4", { className:
                "biblio-plus-bloc-titre", text: "Créateurs" }), lignesEl, ajouterBtn ]);
        return { racine: racine, ajouterLigne: ajouterLigne, collecter: collecter };
    }

    /* --- Étiquettes en pastilles + suggestions --------------------- */
    /* Tags existants de la bibliothèque active, mis en cache par
       bibliothèque. Repli silencieux : toute erreur laisse la liste vide,
       sans message affiché. */
    function suggestionsTags(lib, suite) {
        if (!lib) { suite([]); return; }
        var entree = etat.tagsParLib[lib];
        if (entree && entree.liste) { suite(entree.liste); return; }
        if (entree && entree.promesse) {
            entree.promesse.then(suite, function () { suite([]); });
            return;
        }
        entree = { liste: null, promesse: null };
        etat.tagsParLib[lib] = entree;
        entree.promesse = requete("/api/v1/libraries/" + encoder(lib) + "/tags").then(function
            (data) { var brut = (data && data.tags) || []; var liste = []; brut.forEach(function (t)
            { var texte = (typeof t === "string") ? t : ((t && t.tag) ? t.tag : ""); texte =
            String(texte).trim(); if (texte && liste.indexOf(texte) === -1) { liste.push(texte); }
            }); liste.sort(function (a, b) { return a.localeCompare(b, "fr"); }); entree.liste =
            liste; return liste; }).catch(function () { entree.liste = []; return entree.liste; });
        entree.promesse.then(suite, function () { suite([]); });
    }

    function creerChampEtiquettes(etiquettes, idInput) {
        var tags = [];
        (etiquettes || []).forEach(function (t) { var texte = (typeof t === "string") ? t : ((t &&
            t.tag) ? t.tag : ""); texte = String(texte).trim(); if (!texte) { return; } var doublon
            = tags.some(function (x) { return x.toLowerCase() === texte.toLowerCase(); }); if
            (!doublon) { tags.push(texte); } });

        var zone = el("div", { className: "ksln-popup-champ biblio-plus-tags" });
        var input = el("input", { type: "text", id: idInput, placeholder: "Tags", className:
            "biblio-plus-tags-input", "aria-label": "Tags", autocomplete: "off" });
        var menu = el("div", { className: "ksln-popup-tags-menu", hidden: true });
        var racine = el("div", {
            className: "biblio-plus-champ-popup biblio-plus-champ-popup--large biblio-plus-tags-racine"
        }, [zone, menu]);
        zone.appendChild(input);

        var menuAutorise = false;

        function rendrePastilles() {
            var anciennes = zone.querySelectorAll(".biblio-plus-tag");
            Array.prototype.forEach.call(anciennes, function (n) { if (n.parentNode) {
                n.parentNode.removeChild(n); } });
            tags.forEach(function (texte, i) { var suppr = el("button", { type: "button", className:
                "biblio-plus-tag-suppr", "aria-label": "Retirer le tag " + texte, title:
                "Retirer le tag " + texte, text: "×" }); suppr.addEventListener("click", function
                (ev) { ev.stopPropagation(); retirer(i); }); var pastille = el("span", { className:
                "biblio-plus-tag" }, [ el("span", { className: "biblio-plus-tag-texte", text: texte
                }), suppr ]); zone.insertBefore(pastille, input); });
        }

        function ajouter(texte) {
            var valeur = String(texte || "").trim();
            if (!valeur) { return false; }
            var doublon = tags.some(function (x) { return x.toLowerCase() === valeur.toLowerCase(); });
            if (doublon) { return false; }
            tags.push(valeur);
            rendrePastilles();
            return true;
        }

        function retirer(index) {
            if (index < 0 || index >= tags.length) { return; }
            tags.splice(index, 1);
            rendrePastilles();
        }

        function fermerMenu() {
            menuAutorise = false;
            menu.hidden = true;
        }

        function majMenu() {
            if (!menuAutorise) { return; }
            var cle = normaliser(String(input.value || "").trim());
            var lib = etat.lib;
            suggestionsTags(lib, function (liste) {
                if (!menuAutorise || etat.lib !== lib) { return; }
                var deja = {};
                tags.forEach(function (t) { deja[t.toLowerCase()] = true; });
                var filtres = liste.filter(function (texte) {
                    if (deja[texte.toLowerCase()]) { return false; }
                    if (!cle) { return true; }
                    return normaliser(texte).indexOf(cle) !== -1;
                }).slice(0, 8);
                vider(menu);
                if (!filtres.length) {
                    menu.hidden = true;
                    return;
                }
                filtres.forEach(function (texte) {
                    var opt = el("button", {
                        type: "button",
                        className: "ksln-popup-tags-opt",
                        text: texte
                    });
                    opt.addEventListener("mousedown", function (ev) { ev.preventDefault(); });
                    opt.addEventListener("click", function (ev) {
                        ev.stopPropagation();
                        ajouter(texte);
                        input.value = "";
                        majMenu();
                        try { input.focus(); } catch (e) { /* rien */ }
                    });
                    menu.appendChild(opt);
                });
                menu.hidden = false;
            });
        }

        function ouvrirMenu() {
            menuAutorise = true;
            majMenu();
        }

        input.addEventListener("focus", ouvrirMenu);
        input.addEventListener("input", ouvrirMenu);
        input.addEventListener("keydown", function (ev) { if (ev.key === "Enter") { ev.preventDefault();
            ajouter(input.value); input.value = ""; ouvrirMenu(); return; } if (ev.key === "Backspace"
            && input.value === "") { if (tags.length) { ev.preventDefault(); retirer(tags.length - 1);
            majMenu(); } return; } if (ev.key === "Escape" || ev.key === "Esc") { if (!menu.hidden) {
            ev.preventDefault(); ev.stopPropagation(); fermerMenu(); } } });
        input.addEventListener("blur", function () { window.setTimeout(function () { if
            (!racine.contains(document.activeElement)) { fermerMenu(); } }, 120); });
        zone.addEventListener("click", function (ev) {
            if (ev.target === zone) {
                try { input.focus(); } catch (e) { /* rien */ }
            }
        });

        rendrePastilles();

        function collecter() { return tags.slice(); }

        return { racine: racine, input: input, collecter: collecter, ajouter: ajouter, fermerMenu: fermerMenu };
    }

    /* --- Pop-up de la fiche : champs essentiels --------------------- */
    /* La fiche ne montre que l'essentiel (demande CEO du 19/12/2026) :
       nom, collections, type d'item, résumé, url, année, institution,
       auteurs, tags. Aucun libellé : le placeholder porte le nom du
       champ. Le dessin du pop-up et des champs vient du socle
       (grille.css : .ksln-popup*, bordure #CCC, coins arrondis 5 px,
       titre de la taille des titres de la page). */

    var CHAMPS_INSTITUTION = ["institution", "university", "publisher", "studio", "meetingName"];

    function champsDisponibles(meta) {
        if (meta && meta.fields && meta.fields.length) { return meta.fields; }
        return ["title", "date", "abstractNote"];
    }

    function cleInstitution(meta) {
        var dispo = champsDisponibles(meta);
        for (var i = 0; i < CHAMPS_INSTITUTION.length; i += 1) {
            if (dispo.indexOf(CHAMPS_INSTITUTION[i]) !== -1) { return CHAMPS_INSTITUTION[i]; }
        }
        return null;
    }

    function valeurChamp(fields, nom) {
        if (!fields || fields[nom] === null || fields[nom] === undefined) { return ""; }
        return String(fields[nom]);
    }

    function valeursEssentielles(item, meta) {
        var f = item.fields || {};
        var cleInst = cleInstitution(meta);
        return {
            title: valeurChamp(f, "title") || (item.title || ""),
            date: valeurChamp(f, "date"),
            abstractNote: valeurChamp(f, "abstractNote"),
            url: valeurChamp(f, "url"),
            institution: cleInst ? valeurChamp(f, cleInst) : ""
        };
    }

    function chevronPopup() {
        var ns = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(ns, "svg");
        svg.setAttribute("class", "actus-dd-chevron");
        svg.setAttribute("viewBox", "0 0 12 12");
        svg.setAttribute("aria-hidden", "true");
        var chemin = document.createElementNS(ns, "path");
        chemin.setAttribute("d", "M1 3.5 6 8.5l5-5");
        chemin.setAttribute("fill", "none");
        chemin.setAttribute("stroke", "currentColor");
        chemin.setAttribute("stroke-width", "1.8");
        chemin.setAttribute("stroke-linecap", "round");
        chemin.setAttribute("stroke-linejoin", "round");
        svg.appendChild(chemin);
        return svg;
    }

    /* Collections dans l'ordre de l'arbre (parents avant enfants,
       alphabetique) : le menu du pop-up suit l'arborescence. */
    function collectionsOrdonnees() {
        var parCle = {};
        etat.collections.forEach(function (col) { parCle[col.key] = { col: col, enfants: [] }; });
        var racines = [];
        etat.collections.forEach(function (col) { if (col.parent && parCle[col.parent]) {
            parCle[col.parent].enfants.push(parCle[col.key]); } else {
            racines.push(parCle[col.key]); } });
        function trier(a, b) {
            return String(a.col.name || "").localeCompare(String(b.col.name || ""), "fr");
        }
        racines.sort(trier);
        Object.keys(parCle).forEach(function (cle) { parCle[cle].enfants.sort(trier); });
        var sortie = [];
        function descendre(noeud, prof) {
            sortie.push({ col: noeud.col, prof: prof });
            noeud.enfants.forEach(function (enfant) { descendre(enfant, prof + 1); });
        }
        racines.forEach(function (r) { descendre(r, 0); });
        var vues = {};
        sortie.forEach(function (n) { vues[n.col.key] = true; });
        etat.collections.forEach(function (col) { if (!vues[col.key]) { sortie.push({ col: col,
            prof: 0 }); } });
        return sortie;
    }

    function construireDropdownCollections(selection, prefix) {
        var racine = el("div", { className: "ksln-popup-dd" });
        var resume = el("span", { className: "ksln-popup-dd-resume" });
        var toggle = el("button", { type: "button", className:
            "ksln-popup-champ ksln-popup-dd-toggle", id: prefix + "-collections-toggle",
            "aria-haspopup": "true", "aria-expanded": "false" }, [resume, chevronPopup()]);
        var menu = el("div", { className: "ksln-popup-dd-menu", id: prefix + "-collections-menu",
            hidden: true });
        var cases = [];
        var noeuds = collectionsOrdonnees();
        if (!noeuds.length) {
            menu.appendChild(el("p", { className: "ksln-popup-dd-vide", text: "Aucune collection dans cette bibliothèque." }));
        }
        noeuds.forEach(function (noeud) { var col = noeud.col; var id = prefix + "-col-" + col.key; var
            cb = el("input", { type: "checkbox", id: id, value: col.key }); cb.checked = (selection ||
            []).indexOf(col.key) !== -1; var opt = el("label", { className: "ksln-popup-dd-opt", for: id
            }, [ cb, el("span", { text: col.name }) ]); opt.style.paddingLeft = (9 + noeud.prof * 16) +
            "px"; menu.appendChild(opt); cases.push({ key: col.key, nom: col.name, input: cb }); });

        function majResume() {
            var noms = cases.filter(function (c) { return c.input.checked; }).map(function (c) { return c.nom; });
            if (!noms.length) {
                resume.textContent = "Collections";
                toggle.setAttribute("data-vide", "1");
                toggle.title = "Choisir une ou plusieurs collections";
            } else {
                resume.textContent = noms.join(", ");
                toggle.removeAttribute("data-vide");
                toggle.title = noms.join(", ");
            }
        }
        cases.forEach(function (c) { c.input.addEventListener("change", majResume); });
        majResume();

        function ouvrir(visible) {
            menu.hidden = !visible;
            toggle.setAttribute("aria-expanded", visible ? "true" : "false");
        }
        toggle.addEventListener("click", function (ev) { ev.stopPropagation(); ouvrir(menu.hidden); });
        menu.addEventListener("click", function (ev) { ev.stopPropagation(); });

        racine.appendChild(toggle);
        racine.appendChild(menu);
        return { racine: racine, cases: cases, menu: menu, toggle: toggle };
    }

    function fermerMenusPopup() {
        var menus = document.querySelectorAll(".ksln-popup-dd-menu, .ksln-popup-tags-menu");
        var ferme = false;
        Array.prototype.forEach.call(menus, function (menu) { if (menu.hidden) { return; }
            menu.hidden = true; ferme = true; var racine = menu.parentNode; var toggle = racine ?
            racine.querySelector(".ksln-popup-dd-toggle") : null; if (toggle) {
            toggle.setAttribute("aria-expanded", "false"); } });
        return ferme;
    }

    /* Valeurs saisies à transporter quand le type d'item change (titre, date,
       URL, résumé, institution). */
    function valeursDesChamps(champs, titreInput, cleInst) {
        var vals = { title: titreInput.value };
        champs.forEach(function (c) {
            if (c.name === "date") { vals.date = c.input.value; }
            else if (c.name === "url") { vals.url = c.input.value; }
            else if (c.name === "abstractNote") { vals.abstractNote = c.input.value; }
            else if (cleInst && c.name === cleInst) { vals.institution = c.input.value; }
        });
        return vals;
    }

    /* Champs essentiels de la fiche et de la création, recréés à chaque
       changement de type d'item : année, URL, résumé, institution. ctx porte
       les éléments stables (zone, listes, en-tête) et les champs en cours. */
    function majChampsEssentiels(ctx, vals, meta) {
        Object.keys(ctx.dynWraps).forEach(function (cle) { var w = ctx.dynWraps[cle]; if (w &&
            w.parentNode) { w.parentNode.removeChild(w); } });
        ctx.dynWraps = {};
        vider(ctx.wrapInstitution);
        ctx.wrapInstitution.hidden = true;
        ctx.champs = [{ name: "title", input: ctx.titreInput }];
        if (!meta) { return; }
        var dispo = champsDisponibles(meta);

        function ajouterChamp(slot, nom, placeholder, large) {
            var input = el("input", { type: "text", className: "ksln-popup-champ", id: ctx.prefix +
                "-champ-" + nom, placeholder: placeholder, "aria-label": placeholder, autocomplete:
                "off" });
            input.value = vals[slot] || "";
            ctx.dynWraps[slot] = el("div", { className: "biblio-plus-champ-popup" + (large ?
                " biblio-plus-champ-popup--large" : "") }, [input]);
            ctx.champs.push({ name: nom, input: input });
        }

        if (dispo.indexOf("date") !== -1) { ajouterChamp("date", "date", "Année"); }
        if (dispo.indexOf("url") !== -1) { ajouterChamp("url", "url", "URL", true); }
        if (dispo.indexOf("abstractNote") !== -1) {
            var zoneTexte = el("textarea", { className: "ksln-popup-champ biblio-plus-resume", id:
                ctx.prefix + "-champ-abstractNote", placeholder: "Résumé", "aria-label": "Résumé",
                rows: "8" });
            zoneTexte.value = vals.abstractNote || "";
            ctx.dynWraps.abstractNote = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [zoneTexte]);
            ctx.champs.push({ name: "abstractNote", input: zoneTexte });
        }
        var cleInst = cleInstitution(meta);
        if (cleInst) {
            var instInput = el("input", { type: "text", className: "ksln-popup-champ", id:
                ctx.prefix + "-champ-" + cleInst, placeholder: "Institution", "aria-label":
                "Institution", autocomplete: "off" });
            instInput.value = vals.institution || "";
            ctx.wrapInstitution.appendChild(instInput);
            ctx.wrapInstitution.hidden = false;
            ctx.champs.push({ name: cleInst, input: instInput });
        }

        vider(ctx.zone);
        if (ctx.wrapNom) { ctx.zone.appendChild(ctx.wrapNom); }
        ctx.zone.appendChild(ctx.wrapCollections);
        ctx.zone.appendChild(ctx.wrapType);
        ["date", "url", "abstractNote"].forEach(function (slot) { if (ctx.dynWraps[slot]) {
            ctx.zone.appendChild(ctx.dynWraps[slot]); } });
    }

    /* --- Fiche item ------------------------------------------------ */
    function ouvrirItem(cle, ancreY) {
        if (!etat.lib) { return; }
        erreurEffacer();
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items/" + encoder(cle)).then(function
            (data) { var item = data.item; return requete("/api/v1/meta/itemtypes/" +
            encoder(item.itemType)).then(function (meta) { etat.detail = { item: item, meta: meta };
            rendreDetail(); panneauDetail(true, ancreY); }); }).catch(function (err) { if (err.status
            === 404) { erreurAfficher("Item introuvable."); } else { gererErreur(err); } });
    }

    function rendreDetail() {
        if (!detailEl) { return; }
        vider(detailEl);
        detailEl.setAttribute("aria-label", "Fiche de l'item");
        var d = etat.detail;
        if (!d) { return; }
        var item = d.item;
        var meta = d.meta;
        var prefix = "biblio-plus-detail";
        var itemType = item.itemType || "";
        d.typeActuel = itemType;
        d.typeChoisi = itemType;

        /* Le titre s'édite directement dans l'en-tête du pop-up : plus de
           champ « Nom » qui répétait le titre affiché. */
        var titre = el("input", { type: "text", className:
            "ksln-popup-titre biblio-plus-detail-titre biblio-plus-detail-titre-edition", id: prefix
            + "-champ-title", placeholder: "Titre", "aria-label": "Titre", autocomplete: "off" });
        titre.value = item.title || "";
        d.titreEl = titre;

        var aide = el("p", { className: "biblio-plus-aide", text: "Clé " + item.key + " · version "
            + item.version });
        d.aideEl = aide;
        var aideBtn = el("button", { type: "button", className: "biblio-plus-aide-btn",
            "aria-label": "Détails techniques de l'item", "aria-expanded": "false", text: "i" });
        var aideBulle = el("div", { className: "biblio-plus-aide-bulle", role: "dialog", hidden: true }, [aide]);
        aideBtn.addEventListener("click", function (ev) { ev.stopPropagation(); var ouvrir =
            aideBulle.hidden; aideBulle.hidden = !ouvrir; aideBtn.setAttribute("aria-expanded",
            ouvrir ? "true" : "false"); });
        var fermerXBtn = el("button", { type: "button", className: "biblio-plus-fermer-x", id:
            "biblio-plus-fermer-detail-haut", "aria-label": "Fermer la fiche", title:
            "Fermer la fiche", text: "×" });
        fermerXBtn.addEventListener("click", fermerPanneauDetail);

        /* --- Champs essentiels : collections, type, année, url, résumé,
               tags, auteurs, institution (pas de libellé visible). --- */
        var zone = el("div", { className: "biblio-plus-formulaire" });
        var valeurs = valeursEssentielles(item, meta);
        var titreInput = titre;

        var collectionsUi = construireDropdownCollections(item.collections || [], prefix);
        d.collectionsUi = collectionsUi;
        var wrapCollections = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [collectionsUi.racine]);

        var typeSel = el("select", { className: "ksln-popup-champ", id: prefix + "-type",
            "aria-label": "Type d'item", title: "Type d'item" });
        var types = trierTypes(etat.itemTypes);
        var trouve = false;
        types.forEach(function (t) { var opt = el("option", { value: t.itemType, text:
            libelleType(t.itemType) }); if (t.itemType === itemType) { opt.selected = true; trouve =
            true; } typeSel.appendChild(opt); });
        if (!trouve && itemType) {
            typeSel.appendChild(el("option", { value: itemType, text: libelleType(itemType) }));
            typeSel.value = itemType;
        }
        var wrapType = el("div", { className: "biblio-plus-champ-popup" }, [typeSel]);

        /* L'institution se place sous la section des auteurs, juste
           au-dessus des boutons : son emplacement est stable, seul son
           champ est recréé quand le type d'item change. */
        var wrapInstitution = el("div", { className:
            "biblio-plus-champ-popup biblio-plus-champ-popup--large biblio-plus-institution" });
        wrapInstitution.hidden = true;

        var ctxChamps = {
            prefix: prefix, zone: zone, wrapCollections: wrapCollections,
            wrapType: wrapType, wrapNom: null, titreInput: titreInput,
            wrapInstitution: wrapInstitution, champs: [], dynWraps: {}
        };
        d.ctxChamps = ctxChamps;
        majChampsEssentiels(ctxChamps, valeurs, meta);
        d.champs = ctxChamps.champs;

        typeSel.addEventListener("change", function () {
            var nouveau = typeSel.value;
            if (!nouveau || nouveau === d.typeChoisi) { return; }
            var vals = valeursDesChamps(d.champs, titreInput, cleInstitution(meta));
            typeSel.disabled = true;
            statutDetail("Chargement du nouveau type...");
            requete("/api/v1/meta/itemtypes/" + encoder(nouveau)).then(function (nouveauMeta) {
                if (etat.detail !== d) { return; }
                meta = nouveauMeta;
                d.meta = nouveauMeta;
                d.typeChoisi = nouveau;
                typeSel.disabled = false;
                majChampsEssentiels(d.ctxChamps, vals, meta);
                d.champs = d.ctxChamps.champs;
                statutDetail("");
            }).catch(function (err) {
                typeSel.disabled = false;
                typeSel.value = d.typeChoisi;
                if (err.status !== 401) { statutDetail(err.message); }
            });
        });

        var createursUi = creerEditeurCreateurs(item.creators || [], { sansTitre: true, classeChamp:
            "ksln-popup-champ", boutonSuppr: true });
        d.createursUi = createursUi;

        var tagsUi = creerChampEtiquettes(item.tags || [], prefix + "-tags");
        d.tagsUi = tagsUi;

        var statut = el("p", { className: "biblio-plus-detail-statut", id: "biblio-plus-detail-statut" });
        statut.hidden = true;
        d.statutEl = statut;

        var rechargerBtn = el("button", { type: "button", className: "biblio-plus-btn", id:
            "biblio-plus-recharger", text: "Recharger" });
        rechargerBtn.hidden = true;
        rechargerBtn.addEventListener("click", function () { if (etat.detail) {
            ouvrirItem(etat.detail.item.key); } });
        d.rechargerBtn = rechargerBtn;

        var enregistrerBtn = el("button", { type: "button", className:
            "biblio-plus-btn biblio-plus-btn--principal", id: "biblio-plus-enregistrer", text:
            "Enregistrer" });
        enregistrerBtn.addEventListener("click", enregistrerDetail);

        var corbeilleBtn = el("button", { type: "button", className:
            "biblio-plus-btn biblio-plus-btn--danger", id: "biblio-plus-corbeille", text:
            "Mettre à la corbeille" });
        corbeilleBtn.addEventListener("click", mettreCorbeille);

        detailEl.appendChild(el("div", { className: "biblio-plus-detail-entete" }, [ titre, aideBtn,
            fermerXBtn, aideBulle ]));
        detailEl.appendChild(zone);
        detailEl.appendChild(tagsUi.racine);
        detailEl.appendChild(createursUi.racine);
        detailEl.appendChild(wrapInstitution);
        detailEl.appendChild(el("div", { className: "biblio-plus-actions" }, [ enregistrerBtn,
            corbeilleBtn, rechargerBtn ]));
        detailEl.appendChild(statut);
        verrouillerDetail();
    }

    /* Consultation seule : la fiche s'ouvre en lecture, sans champs ni actions d'ecriture. */
    function verrouillerDetail() {
        if (!estLectureSeule() || !detailEl) { return; }
        var champs = detailEl.querySelectorAll("input, select, textarea");
        for (var i = 0; i < champs.length; i += 1) { champs[i].disabled = true; }
        var boutons = detailEl.querySelectorAll("button");
        for (var j = 0; j < boutons.length; j += 1) {
            var bouton = boutons[j];
            if (bouton.id === "biblio-plus-fermer-detail-haut"
                || bouton.className.indexOf("biblio-plus-aide-btn") !== -1) { continue; }
            if (bouton.id === "biblio-plus-enregistrer" || bouton.id === "biblio-plus-corbeille") {
                bouton.hidden = true;
                continue;
            }
            bouton.disabled = true;
        }
    }

    function enregistrerDetail() {
        var d = etat.detail;
        if (!d) { return; }
        var fields = {};
        d.champs.forEach(function (champ) { fields[champ.name] = champ.input.value; });
        var collections = d.collectionsUi.cases.filter(function (c) { return c.input.checked;
            }).map(function (c) { return c.key; });
        if (etat.lib && etat.lib.indexOf("group-") === 0 && !collections.length) {
            statutDetail("Un item du groupe doit appartenir à une collection.");
            return;
        }
        var payload = {
            version: d.item.version,
            fields: fields,
            creators: d.createursUi.collecter(),
            tags: d.tagsUi.collecter(),
            collections: collections
        };
        if (d.typeChoisi && d.typeChoisi !== d.typeActuel) { payload.itemType = d.typeChoisi; }
        statutDetail("Enregistrement...");
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items/" + encoder(d.item.key), { method:
            "PATCH", body: payload }).then(function (data) { if (etat.detail === d && data && data.item)
            { d.item = data.item; etat.detail.item = data.item; d.typeActuel = data.item.itemType ||
            d.typeChoisi; if (d.titreEl) { d.titreEl.value = data.item.title || ""; }
            statutDetail("Item enregistré."); montrer(d.rechargerBtn, false); if (d.aideEl) {
            d.aideEl.textContent = "Clé " + data.item.key + " · version " + data.item.version; } }
            erreurEffacer(); chargerItems(); chargerCollections(); }).catch(function (err) { if
            (err.status === 401) { return; } if (err.status === 412) {
            statutDetail("Cet item a été modifié ailleurs. Rechargez la fiche."); if (d.rechargerBtn) {
            montrer(d.rechargerBtn, true); } return; } statutDetail(""); gererErreur(err); });
    }

    function mettreCorbeille() {
        var d = etat.detail;
        if (!d) { return; }
        var titre = d.item.title || "(Sans titre)";
        if (!window.confirm("Mettre « " + titre + " » à la corbeille ?")) { return; }
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items/" + encoder(d.item.key), {
            method: "PATCH", body: { version: d.item.version, deleted: 1 } }).then(function () {
            statutDetail("Item mis à la corbeille."); fermerPanneauDetail(); erreurEffacer();
            chargerItems(); chargerCollections(); }).catch(function (err) { if (err.status === 401)
            { return; } if (err.status === 412) {
            statutDetail("Cet item a été modifié ailleurs. Rechargez la fiche."); if
            (d.rechargerBtn) { montrer(d.rechargerBtn, true); } return; } gererErreur(err); });
    }


    /* --- Création d'item : même pop-up que la fiche ---------------- */
    /* « Ajouter un item » ouvre la MÊME fenêtre que la fiche (mêmes
       classes, même voile, même en-tête sticky), avec les champs
       essentiels sans libellé. Le bloc en page #biblio-plus-creation
       n'est plus utilisé. */
    function ouvrirCreation() {
        if (!etat.lib) { return; }
        erreurEffacer();
        var ancre = null;
        if (ajouterItemBtn) {
            var rect = ajouterItemBtn.getBoundingClientRect();
            ancre = rect.top + window.pageYOffset + Math.min(rect.height / 2, 80);
        }
        etat.detail = null;
        etat.creation = null;
        var afficher = function () {
            rendreCreation();
            panneauDetail(true, ancre);
        };
        if (!etat.itemTypes || !etat.itemTypes.length) {
            chargerMetaTypes().then(afficher).catch(gererErreur);
        } else {
            afficher();
        }
    }

    function rendreCreation() {
        if (!detailEl) { return; }
        vider(detailEl);
        detailEl.setAttribute("aria-label", "Ajouter un item");
        var prefix = "biblio-plus-creation";
        var lib = etat.lib;
        var groupe = !!lib && lib.indexOf("group-") === 0;

        var titreEntete = el("h3", { className: "ksln-popup-titre", text: "Ajouter un item" });
        var fermerXBtn = el("button", { type: "button", className: "biblio-plus-fermer-x", id:
            "biblio-plus-fermer-creation-haut", "aria-label": "Fermer", title: "Fermer", text: "×" });
        fermerXBtn.addEventListener("click", fermerPanneauDetail);
        var entete = el("div", { className: "biblio-plus-detail-entete" }, [titreEntete, fermerXBtn]);

        var zone = el("div", { className: "biblio-plus-formulaire" });

        var titreInput = el("input", { type: "text", className: "ksln-popup-champ", id: prefix +
            "-champ-title", placeholder: "Nom", "aria-label": "Nom", autocomplete: "off" });
        var wrapNom = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [titreInput]);

        var collectionsUi = construireDropdownCollections([], prefix);
        var wrapCollections = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [collectionsUi.racine]);

        var typeSel = el("select", { className: "ksln-popup-champ", id: prefix + "-type",
            "aria-label": "Type d'item", title: "Type d'item" });
        var types = trierTypes(etat.itemTypes);
        types.forEach(function (t) { typeSel.appendChild(el("option", { value: t.itemType, text:
            libelleType(t.itemType) })); });
        if (!typeSel.value && types.length) { typeSel.value = types[0].itemType; }
        var wrapType = el("div", { className: "biblio-plus-champ-popup" }, [typeSel]);

        var creation = {
            typeSel: typeSel,
            titreInput: titreInput,
            collectionsUi: collectionsUi,
            champs: [{ name: "title", input: titreInput }],
            meta: null,
            typeChoisi: typeSel.value,
            createursUi: null,
            tagsUi: null,
            statutEl: null,
            groupe: groupe
        };
        etat.creation = creation;

        /* Même emplacement que dans la fiche : l'institution se place
           sous la section des auteurs, juste au-dessus des boutons. */
        var wrapInstitution = el("div", { className:
            "biblio-plus-champ-popup biblio-plus-champ-popup--large biblio-plus-institution" });
        wrapInstitution.hidden = true;

        var ctxChamps = {
            prefix: prefix, zone: zone, wrapCollections: wrapCollections,
            wrapType: wrapType, wrapNom: wrapNom, titreInput: titreInput,
            wrapInstitution: wrapInstitution, champs: [], dynWraps: {}
        };
        creation.ctxChamps = ctxChamps;
        creation.champs = ctxChamps.champs;

        function chargerModele(vals) {
            var type = typeSel.value;
            if (!type) { return; }
            typeSel.disabled = true;
            statutCreation("Chargement du modèle...");
            requete("/api/v1/meta/itemtypes/" + encoder(type)).then(function (meta) {
                if (etat.creation !== creation || typeSel.value !== type) { return; }
                creation.meta = meta;
                creation.typeChoisi = type;
                typeSel.disabled = false;
                majChampsEssentiels(creation.ctxChamps, vals || {}, creation.meta);
                creation.champs = creation.ctxChamps.champs;
                statutCreation("");
            }).catch(function (err) {
                if (etat.creation !== creation) { return; }
                typeSel.disabled = false;
                if (err.status !== 401) {
                    statutCreation("");
                    gererErreur(err);
                }
            });
        }

        typeSel.addEventListener("change", function () {
            var cleInst = creation.meta ? cleInstitution(creation.meta) : null;
            chargerModele(valeursDesChamps(creation.champs, titreInput, cleInst));
        });

        var createursUi = creerEditeurCreateurs([], { sansTitre: true, classeChamp:
            "ksln-popup-champ", boutonSuppr: true });
        creation.createursUi = createursUi;

        var tagsUi = creerChampEtiquettes([], prefix + "-tags");
        creation.tagsUi = tagsUi;

        var statut = el("p", { className: "biblio-plus-detail-statut", id: "biblio-plus-creation-statut" });
        statut.hidden = true;
        creation.statutEl = statut;

        var creerBtn = el("button", { type: "button", className:
            "biblio-plus-btn biblio-plus-btn--principal", id: "biblio-plus-creation-valider", text:
            "Créer l'item" });
        creerBtn.addEventListener("click", creerItem);
        var annulerBtn = el("button", { type: "button", className: "biblio-plus-btn", id:
            "biblio-plus-creation-annuler", text: "Annuler" });
        annulerBtn.addEventListener("click", fermerPanneauDetail);

        detailEl.appendChild(entete);
        detailEl.appendChild(zone);
        detailEl.appendChild(tagsUi.racine);
        detailEl.appendChild(createursUi.racine);
        detailEl.appendChild(wrapInstitution);
        detailEl.appendChild(el("div", { className: "biblio-plus-actions" }, [ creerBtn, annulerBtn ]));
        detailEl.appendChild(statut);

        chargerModele({});
    }

    function creerItem() {
        var c = etat.creation;
        if (!c) { return; }
        var titre = c.titreInput.value.trim();
        if (!titre) {
            statutCreation("Le titre est obligatoire.");
            return;
        }
        var collections = c.collectionsUi.cases.filter(function (col) { return col.input.checked;
            }).map(function (col) { return col.key; });
        if (c.groupe && !collections.length) {
            statutCreation("Un item du groupe doit appartenir à une collection.");
            return;
        }
        if (!c.typeSel.value) {
            statutCreation("Choisissez un type d'item.");
            return;
        }
        if (!c.meta) {
            statutCreation("Le modèle de champs n'est pas encore chargé.");
            return;
        }
        var fields = { title: titre };
        c.champs.forEach(function (champ) { fields[champ.name] = champ.input.value; });
        fields.title = titre;
        var payload = {
            mode: "create",
            itemType: c.typeSel.value,
            fields: fields,
            creators: c.createursUi.collecter(),
            tags: c.tagsUi.collecter(),
            collections: collections
        };
        statutCreation("Création...");
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items", { method: "POST", body: payload
            }).then(function (data) { var nouvel = data && data.item ? data.item : null;
            fermerPanneauDetail(); etat.creation = null; erreurEffacer(); chargerCollections();
            chargerItems(); if (nouvel && nouvel.key) { ouvrirItem(nouvel.key); } }).catch(function
            (err) { if (err.status === 401) { return; } statutCreation(""); gererErreur(err); });
    }

    /* --- Activité -------------------------------------------------- */
    function formaterDate(ts) {
        var d = new Date(Number(ts) * 1000);
        if (isNaN(d.getTime())) { return ""; }
        try {
            return d.toLocaleString("fr-FR", { year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit" });
        } catch (e) {
            return d.toLocaleString();
        }
    }

    function afficherActivite() {
        etat.onglet = "activite";
        if (ongletBiblio) { ongletBiblio.classList.remove("actif"); }
        if (ongletActivite) { ongletActivite.classList.add("actif"); }
        montrer(vueBiblioEl, false);
        montrer(creationEl, false);
        fermerPanneauDetail();
        montrer(activiteEl, true);
        erreurEffacer();
        vider(activiteEl);
        activiteEl.appendChild(el("h3", { className: "biblio-plus-sous-titre", text: "Activité récente" }));
        requete("/api/v1/activity").then(function (data) { if (etat.onglet !== "activite") { return;
            } rendreActivite((data && data.activity) || []); }).catch(function (err) {
            gererErreur(err); });
    }

    function rendreActivite(lignes) {
        var zone = el("div", {});
        if (!lignes.length) {
            zone.appendChild(el("p", { className: "biblio-plus-message", text: "Aucune activité enregistrée." }));
        } else {
            var thead = el("thead", {}, [ el("tr", {}, [ el("th", { text: "Date" }), el("th", {
                text: "Utilisateur" }), el("th", { text: "Action" }), el("th", { text: "Item" }),
                el("th", { text: "Détails" }) ]) ]);
            var tbody = el("tbody", {});
            lignes.forEach(function (ligne) { var libelle = ACTIONS[ligne.action] || ligne.action ||
                ""; var cible = ligne.item || ligne.collection || ""; tbody.appendChild(el("tr", {},
                [ el("td", { text: formaterDate(ligne.ts) }), el("td", { text: ligne.user || "" }),
                el("td", { text: libelle }), el("td", { text: cible }), el("td", { text:
                ligne.details || "" }) ])); });
            zone.appendChild(el("table", { className: "biblio-plus-table" }, [thead, tbody]));
        }
        activiteEl.appendChild(zone);
    }

    function afficherVueBiblio() {
        etat.onglet = "biblio";
        if (ongletBiblio) { ongletBiblio.classList.add("actif"); }
        if (ongletActivite) { ongletActivite.classList.remove("actif"); }
        montrer(activiteEl, false);
        montrer(vueBiblioEl, true);
    }

    /* --- Déconnexion ----------------------------------------------- */
    /* Le bouton « Se déconnecter » a été retiré (demande CEO 23/12/2026) :
       les clés se gèrent depuis Zotero (« Gérer mes clés Zotero » en bas de
       page), et la bascule Public/Privée masque la vue privée sans fermer la
       session. La sortie de session reste gérée par sessionExpiree() quand
       le serveur refuse le jeton. */

    /* --- Fermeture de la pop-up d'aide de la fiche ------------------ */
    function fermerBullesAide() {
        var bulles = document.querySelectorAll(".biblio-plus-aide-bulle");
        var fermee = false;
        Array.prototype.forEach.call(bulles, function (bulle) { if (bulle.hidden) { return; }
            bulle.hidden = true; fermee = true; var entete = bulle.parentNode; var btn = entete ?
            entete.querySelector(".biblio-plus-aide-btn") : null; if (btn) {
            btn.setAttribute("aria-expanded", "false"); } });
        return fermee;
    }

    /* Clic ailleurs : ferme les menus du pop-up et les bulles d'aide. Échap :
       les menus d'abord, puis les bulles, puis le pop-up. */
    document.addEventListener("click", function (ev) {
        var menus = document.querySelectorAll(".ksln-popup-dd-menu, .ksln-popup-tags-menu");
        Array.prototype.forEach.call(menus, function (menu) {
            if (menu.hidden) { return; }
            var racine = menu.parentNode;
            if (racine && racine.contains(ev.target)) { return; }
            menu.hidden = true;
            var toggle = racine ? racine.querySelector(".ksln-popup-dd-toggle") : null;
            if (toggle) { toggle.setAttribute("aria-expanded", "false"); }
        });
        var bulles = document.querySelectorAll(".biblio-plus-aide-bulle");
        Array.prototype.forEach.call(bulles, function (bulle) {
            if (bulle.hidden) { return; }
            var entete = bulle.parentNode;
            if (entete && entete.contains(ev.target)) { return; }
            bulle.hidden = true;
            var btn = entete ? entete.querySelector(".biblio-plus-aide-btn") : null;
            if (btn) { btn.setAttribute("aria-expanded", "false"); }
        });
    });

    document.addEventListener("keydown", function (ev) {
        if (ev.key !== "Escape" && ev.key !== "Esc") { return; }
        if (!fermerMenusPopup() && !fermerBullesAide() && (etat.detail || etat.creation)) {
            fermerPanneauDetail();
        }
    });

    /* ==================================================================
       8. AIGUILLAGE ENTRE LES DEUX VUES
       ================================================================== */
    /* --- Toggle Public / Privée (compte connecté seulement) -------- */
    /* Choix gardé par navigateur : « public » par défaut, comme la page
       qui s'ouvre sur la grille publique. */
    function lireVueChoisie() {
        try {
            return localStorage.getItem(CLE_VUE) === "privee" ? "privee" : "public";
        } catch (e) { return "public"; }
    }

    function ecrireVueChoisie(vue) {
        try {
            localStorage.setItem(CLE_VUE, vue === "privee" ? "privee" : "public");
        } catch (e) { /* stockage bloqué */ }
    }

    /* Le toggle et la ligne « Connecté : … » en bas de page n'existent que
       si un compte est reconnu (session valide). */
    function montrerCompte(visible) {
        montrer(basculeEl, visible);
        montrer(piedEl, visible);
    }

    function majBascule() {
        var vue = (etat.vue === "privee") ? "privee" : "public";
        if (basculeGroupe) { basculeGroupe.setAttribute("data-vue", vue); }
        Array.prototype.forEach.call(basculeBtns, function (bouton) {
            var actif = bouton.getAttribute("data-vue") === vue;
            bouton.classList.toggle("actif", actif);
            bouton.setAttribute("aria-pressed", actif ? "true" : "false");
        });
    }

    /* Affiche l'une des deux vues, sans toucher au choix mémorisé. */
    function afficherVue(vue) {
        if (vue === "privee") {
            montrer(app, false);
            montrer(appPlus, true);
            montrer(dashboardEl, true);
        } else {
            panneauDetail(false);
            montrer(appPlus, false);
            montrer(app, true);
        }
        /* Le choix de la bibliothèque (pied de page) et le menu des
           collections de niveau 1 (bascule) n'ont de sens que dans la vue
           Privée : la vue publique ne montre que la « Documentation
           partagée » statique. */
        montrer(libSelect, vue === "privee");
        montrer(niveau1Select, vue === "privee");
        etat.vue = (vue === "privee") ? "privee" : "public";
        majBascule();
        if (etat.vue === "privee") {
            majLargeurSurvol(cotePriveeEl, entreesSurvol(preparerBranchePrivee()));
        }
    }

    function choisirVue(vue) {
        ecrireVueChoisie(vue);
        afficherVue(vue);
    }

    /* Vue publique seule : compte absent ou perdu. Le toggle et le pied
       disparaissent avec lui. */
    function afficherVuePublique() {
        montrerCompte(false);
        montrer(libSelect, false);
        montrer(niveau1Select, false);
        montrer(dashboardEl, false);
        montrer(creationEl, false);
        montrer(activiteEl, false);
        montrer(appPlus, false);
        panneauDetail(false);
        montrer(app, true);
        etat.onglet = "biblio";
        etat.vue = "public";
        majBascule();
    }

    /* Compte reconnu : toggle et pied visibles, la vue mémorisée s'affiche,
       puis le tableau de bord se charge (même masqué, pour que le passage à
       « Privée » soit immédiat). */
    function connexionDetectee() {
        montrerCompte(true);
        afficherVue(lireVueChoisie());
        chargerTableauDeBord();
    }

    /* Décision au chargement, dans l'ordre du contrat :
       1. fragment de retour (jeton ou sso=absent),
       2. jeton local sondé par GET /api/v1/me,
       3. sinon tentative silencieuse Authentik (une fois par session). */
    function choisirVueAuChargement() {
        if (!appPlus) { return; }
        if (app) { montrer(app, true); }
        montrer(appPlus, false);
        montrerCompte(false);
        etat.vue = "public";
        majBascule();

        var params = lireFragment();
        var jetonFragment = params ? (params["biblio-plus-session"] || "") : "";
        var ssoAbsent = params ? params["biblio-plus-sso"] === "absent" : false;
        if (jetonFragment || ssoAbsent) {
            var attendu = lireSS(CLE_STATE);
            effacerFragment();
            retirerSS(CLE_STATE);
            if (jetonFragment && attendu && params.state === attendu) {
                ecrireSession(jetonFragment);
                connexionDetectee();
                return;
            }
            /* state qui ne correspond pas, ou retour silencieux négatif :
               jeton ignoré, aucun message, vue publique. */
            ecrireSS(CLE_TENTE, "1");
            afficherVuePublique();
            return;
        }

        var local = lireSession();
        if (!local) {
            tenterSSOSilencieux();
            return;
        }
        etat.session = local;
        sonderSession(local).then(function (resultat) {
            if (resultat === "ok") {
                connexionDetectee();
                return;
            }
            if (resultat === "refus") {
                effacerSession();
                tenterSSOSilencieux();
            }
            /* erreur réseau ou 5xx : vue publique, aucune tentative. */
        });
    }

    /* --- Branchements de la vue connectée -------------------------- */
    function demarrerVueConnectee() {
        if (!appPlus) { return; }
        if (boutonZotero) { boutonZotero.addEventListener("click", demarrerConnexionZotero); }
        window.addEventListener("message", surMessage);
        window.addEventListener("resize", function () { if (detailEl && !detailEl.hidden &&
            document.body.classList.contains("ksln-embed")) {
            positionnerFenetreEmbarquee(etat.ancreDetail); }
            if (chargementEl && !chargementEl.hidden) { positionnerChargement(); } });

        Array.prototype.forEach.call(basculeBtns, function (bouton) {
            bouton.addEventListener("click", function () {
                if (!etat.session) { return; }
                var vue = bouton.getAttribute("data-vue");
                if (vue === "privee" || vue === "public") { choisirVue(vue); }
            });
        });

        if (libSelect) {
            libSelect.addEventListener("change", function () {
                etat.lib = libSelect.value;
                etat.collectionActive = "all";
                etat.niveau1 = "all";
                etat.selectedCollectionObj = null;
                reinitialiserFiltresPrives();
                if (niveau1Select) { niveau1Select.value = "all"; }
                fermerPanneauDetail();
                etat.creation = null;
                montrer(creationEl, false);
                montrer(collectionFormEl, false);
                erreurEffacer();
                messageCollections("");
                chargerCollections().then(function () {
                    return chargerTagsFiltre();
                }).then(function () {
                    return chargerFacettesPrivees();
                }).then(function () {
                    return chargerItems();
                });
            });
        }

        /* Menu des collections de niveau 1 (vue privée). */
        if (niveau1Select) {
            niveau1Select.addEventListener("change", function () {
                choisirNiveau1(niveau1Select.value);
            });
        }

        /* Largeur de l'encadré privé au survol : recalcul sur resize et une
           fois les polices chargées, comme la vue publique. */
        window.addEventListener("resize", function () {
            window.clearTimeout(etat.minuteurSurvolPrive);
            etat.minuteurSurvolPrive = window.setTimeout(function () {
                majLargeurSurvol(cotePriveeEl, entreesSurvol(preparerBranchePrivee()));
            }, 150);
        });
        if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
            document.fonts.ready.then(function () {
                majLargeurSurvol(cotePriveeEl, entreesSurvol(preparerBranchePrivee()));
            });
        }

        if (nouvelleCollectionBtn) {
            nouvelleCollectionBtn.addEventListener("click", ouvrirFormNouvelleCollection);
        }
        if (renommerCollectionBtn) {
            renommerCollectionBtn.addEventListener("click", ouvrirFormRenommerCollection);
        }
        if (ajouterItemBtn) { ajouterItemBtn.addEventListener("click", ouvrirCreation); }
        if (ongletBiblio) { ongletBiblio.addEventListener("click", afficherVueBiblio); }
        if (ongletActivite) { ongletActivite.addEventListener("click", afficherActivite); }

        if (G) {
            /* Le socle range la nav du haut dans la barre des items, entre le
               champ de recherche et le compteur, sans jamais la copier. */
            var paginationElHaut = $("biblio-plus-pagination-haut");
            var barreItems = appPlus.querySelector(".biblio-barre-items");
            var compteurPlus = document.getElementById("biblio-plus-compteur");
            G.pagination.ranger(paginationElHaut, barreItems, compteurPlus);

            /* Même paire de barres que la vue publique. La pagination reste
               serveur : chaque clic déplace etat.start puis recharge les items. */
            rendreBarresPlus = G.pagination.barres([paginationElHaut, paginationEl], {
                page: function () { return Math.floor(etat.start / PAR_PAGE); },
                aller: function (numero) {
                    etat.start = Math.max(0, numero * PAR_PAGE);
                    dernierChargementPlus = chargerItems();
                },
                remonter: function () {
                    /* Après le chargement, pas pendant : voir
                       dernierChargementPlus. Sans promesse, on remonte tout
                       de suite comme les autres applications. */
                    var barre = appPlus.querySelector(".biblio-barre-items") || appPlus;
                    if (dernierChargementPlus && dernierChargementPlus.then) {
                        dernierChargementPlus.then(function () { G.remonter(barre); });
                    } else {
                        G.remonter(barre);
                    }
                }
            });
        }
        if (rechercheEl) {
            rechercheEl.addEventListener("input", function () {
                window.clearTimeout(etat.rechercheTimer); etat.rechercheTimer =
                window.setTimeout(function () { etat.q = rechercheEl.value.trim(); etat.start = 0;
                chargerFacettesPrivees(); chargerItems(); }, 350); });
        }
        if (anneeSelect) {
            /* year ne change pas les facettes : seuls les items suivent. */
            anneeSelect.addEventListener("change", function () { etat.annee = anneeSelect.value;
                etat.start = 0; fermerPanneauDetail(); erreurEffacer(); chargerItems(); });
        }
        if (typeSelect) {
            /* itemType ne change pas les facettes : seuls les items suivent. */
            typeSelect.addEventListener("change", function () { etat.itemType = typeSelect.value;
                etat.start = 0; fermerPanneauDetail(); erreurEffacer(); chargerItems(); });
        }
        if (tagSelect) {
            tagSelect.addEventListener("change", function () { etat.tag = tagSelect.value;
                etat.start = 0; fermerPanneauDetail(); erreurEffacer();
                chargerFacettesPrivees(); chargerItems(); });
        }
    }

    /* --- Démarrage ------------------------------------------------- */
    demarrerVuePublique();
    demarrerVueConnectee();
    choisirVueAuChargement();
}());
