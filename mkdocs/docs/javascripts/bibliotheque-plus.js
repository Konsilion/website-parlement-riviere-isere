/* Page « Bibliothèque Plus » : pilotage de la bibliothèque Zotero du
   Parlement (groupe 6610185) et de la bibliothèque personnelle du membre,
   via l'API JSON de https://biblio.parlement-isere.org.

   IIFE, zéro dépendance externe, fetch natif. Tout le contenu Zotero est
   écrit avec textContent (jamais innerHTML) : un titre piégé reste du texte.
   Le socle grille.css / actualites.css fournit les variables et les blocs
   .actus-* réutilisés par stylesheets/bibliotheque-plus.css. */
(function () {
    "use strict";

    var app = document.getElementById("biblio-plus-app");
    if (!app) { return; }

    /* --- Base d'API et origine autorisée --------------------------- */
    var API = "https://biblio.parlement-isere.org";
    try {
        var paramsPage = new URLSearchParams(window.location.search);
        var apiParam = paramsPage.get("api");
        /* Surcharge de test uniquement : 127.0.0.1, toute autre valeur est ignorée. */
        if (apiParam && /^http:\/\/127\.0\.0\.1:\d+$/.test(apiParam)) {
            API = apiParam.replace(/\/+$/, "");
        }
    } catch (e) {
        /* navigateur sans URLSearchParams : on garde la base de production */
    }
    var ALLOWED_ORIGIN = new URL(API).origin;

    var CLE_SESSION = "biblio-plus:session";
    var CLE_STATE = "biblio-plus:state";
    var PAR_PAGE = 25;

    var CREATOR_TYPES = [
        ["author", "Auteur"],
        ["editor", "Éditeur"],
        ["translator", "Traducteur"],
        ["contributor", "Contributeur"],
        ["director", "Réalisateur"],
        ["other", "Autre"]
    ];

    var LABELS_CHAMPS = {
        title: "Titre",
        date: "Date",
        abstractNote: "Résumé",
        publisher: "Éditeur",
        place: "Lieu",
        edition: "Édition",
        ISBN: "ISBN",
        ISSN: "ISSN",
        DOI: "DOI",
        url: "URL",
        publicationTitle: "Revue",
        volume: "Volume",
        issue: "Numéro",
        pages: "Pages",
        extra: "Notes",
        language: "Langue",
        shortTitle: "Titre court",
        institution: "Institution",
        reportType: "Type de rapport",
        reportNumber: "Numéro de rapport",
        websiteTitle: "Site",
        accessDate: "Date de consultation",
        university: "Université",
        thesisType: "Type de thèse",
        series: "Série",
        seriesNumber: "Numéro de série",
        rights: "Droits",
        conferenceName: "Conférence",
        proceedingsTitle: "Actes"
    };

    /* Types d'item Zotero -> libellé français. Table reprise du script
       bibliotheque_zotero.py (TYPES), complétée des types courants. */
    var TYPES_FR = {
        report: "Rapport",
        document: "Document",
        webpage: "Page web",
        journalArticle: "Article de revue",
        newspaperArticle: "Article de presse",
        magazineArticle: "Article de magazine",
        map: "Carte",
        presentation: "Présentation",
        statute: "Texte juridique",
        podcast: "Audio",
        audioRecording: "Audio",
        letter: "Lettre",
        thesis: "Thèse",
        book: "Livre",
        email: "Newsletter",
        bookSection: "Chapitre",
        conferencePaper: "Communication",
        encyclopediaArticle: "Article d'encyclopédie",
        dictionaryEntry: "Entrée de dictionnaire",
        blogPost: "Billet de blog",
        forumPost: "Message de forum",
        preprint: "Prépublication",
        dataset: "Jeu de données",
        standard: "Norme",
        patent: "Brevet",
        artwork: "Illustration",
        film: "Film",
        videoRecording: "Vidéo",
        computerProgram: "Logiciel",
        manuscript: "Manuscrit",
        attachment: "Pièce jointe",
        note: "Note",
        interview: "Entretien",
        case: "Décision de justice",
        bill: "Proposition de loi",
        hearing: "Audition",
        instantMessage: "Message instantané",
        tvBroadcast: "Émission",
        radioBroadcast: "Émission de radio"
    };

    var ACTIONS = {
        "item.create": "Création",
        "item.copy": "Copie",
        "item.update": "Modification",
        "item.move": "Déplacement",
        "item.trash": "Mise à la corbeille",
        "collection.create": "Création de collection",
        "collection.rename": "Renommage de collection",
        "login": "Connexion",
        "logout": "Déconnexion"
    };

    /* --- Références DOM stables ------------------------------------ */
    function $(id) { return document.getElementById(id); }

    var erreurEl = $("biblio-plus-erreur");
    var chargementEl = $("biblio-plus-chargement");
    var connexionEl = $("biblio-plus-connexion");
    var connexionMessageEl = $("biblio-plus-connexion-message");
    var repliEl = $("biblio-plus-repli");
    var repliLienEl = $("biblio-plus-repli-lien");
    var loginBtn = $("biblio-plus-login");
    var dashboardEl = $("biblio-plus-tableau-de-bord");
    var libSelect = $("biblio-plus-lib");
    var utilisateurEl = $("biblio-plus-utilisateur");
    var ongletBiblio = $("biblio-plus-onglet-biblio");
    var ongletActivite = $("biblio-plus-onglet-activite");
    var deconnexionBtn = $("biblio-plus-deconnexion");
    var vueBiblioEl = $("biblio-plus-vue-biblio");
    var nouvelleCollectionBtn = $("biblio-plus-nouvelle-collection");
    var renommerCollectionBtn = $("biblio-plus-renommer-collection");
    var collectionFormEl = $("biblio-plus-collection-form");
    var collectionsMessageEl = $("biblio-plus-collections-message");
    var collectionsEl = $("biblio-plus-collections");
    var compteurEl = $("biblio-plus-compteur");
    var rechercheEl = $("biblio-plus-recherche");
    var tagSelect = $("biblio-plus-tag");
    var ajouterItemBtn = $("biblio-plus-ajouter-item");
    var boutonZotero = $("biblio-plus-zotero");
    var lectureEl = $("biblio-plus-lecture");
    var itemsEl = $("biblio-plus-items");
    var itemsVideEl = $("biblio-plus-items-vide");
    var paginationEl = $("biblio-plus-pagination");
    var detailEl = $("biblio-plus-detail");
    var creationEl = $("biblio-plus-creation");
    var activiteEl = $("biblio-plus-activite");

    /* Voile de la fenêtre de la fiche (créé ici, ferme au clic). */
    var voileEl = el("div", { className: "biblio-plus-voile", hidden: true });
    voileEl.addEventListener("click", fermerPanneauDetail);
    document.body.appendChild(voileEl);
    if (detailEl) {
        detailEl.setAttribute("role", "dialog");
        detailEl.setAttribute("aria-modal", "true");
        detailEl.setAttribute("aria-label", "Fiche de l'item");
    }

    /* --- État local ------------------------------------------------ */
    var etat = {
        session: null,
        user: null,
        mode: "lecture",
        libraries: [],
        lib: null,
        collections: [],
        collectionActive: "all",
        selectedCollectionObj: null,
        items: [],
        total: 0,
        start: 0,
        hasMore: false,
        q: "",
        tag: "",
        itemTypes: null,
        itemTypesParType: {},
        tagsParLib: {},
        detail: null,
        creation: null,
        onglet: "biblio",
        expanded: {},
        popup: null,
        popupTimer: null,
        rechercheTimer: null,
        minuteurPanneau: null,
        ancreDetail: null,
        chargements: 0
    };

    /* --- Petits outils --------------------------------------------- */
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
            if (typeof ancreY === "number") {
                etat.ancreDetail = ancreY;
            }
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
        etat.minuteurPanneau = window.setTimeout(function () {
            etat.minuteurPanneau = null;
            if (detailEl && !detailEl.classList.contains("biblio-plus-detail--ouvert")) {
                detailEl.hidden = true;
            }
        }, 220);
    }

    function fermerPanneauDetail() {
        etat.detail = null;
        etat.creation = null;
        panneauDetail(false);
    }

    function encoder(valeur) {
        return encodeURIComponent(String(valeur));
    }

    function effacerChamp(formulaire) {
        var inputs = formulaire.querySelectorAll("input, textarea, select");
        Array.prototype.forEach.call(inputs, function (champ) {
            var type = (champ.getAttribute("type") || "").toLowerCase();
            if (type === "checkbox" || type === "radio") {
                champ.checked = false;
            } else if (champ.tagName !== "SELECT") {
                champ.value = "";
            }
        });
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

    function chargementDebut() {
        etat.chargements += 1;
        montrer(chargementEl, true);
    }

    function chargementFin() {
        etat.chargements = Math.max(0, etat.chargements - 1);
        if (etat.chargements === 0) { montrer(chargementEl, false); }
    }

    function messageConnexion(texte) {
        if (!connexionMessageEl) { return; }
        connexionMessageEl.textContent = texte || "";
        connexionMessageEl.hidden = !texte;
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

    /* --- Session --------------------------------------------------- */
    /* Le jeton vit dans localStorage : il survit a la fermeture du navigateur
       et a l'extinction de l'ordinateur. Duree serveur : 30 jours glissants. */
    function lireSession() {
        try {
            var jeton = localStorage.getItem(CLE_SESSION);
            if (jeton) { return jeton; }
            /* Migration douce : un jeton pose avant le 20/12/2026 vivait en sessionStorage. */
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
        etat.hasMore = false;
        etat.q = "";
        etat.tag = "";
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
        if (utilisateurEl) { utilisateurEl.textContent = ""; }
        if (rechercheEl) { rechercheEl.value = ""; }
        if (tagSelect) { vider(tagSelect); }
        if (compteurEl) { compteurEl.textContent = "0 items"; }
        montrer(collectionFormEl, false);
        messageCollections("");
        if (repliEl) { repliEl.hidden = true; }
    }

    function sessionExpiree() {
        effacerSession();
        afficherConnexion();
        messageConnexion("Votre session a expiré, reconnectez-vous.");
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
            if (reponse.status === 401) {
                sessionExpiree();
                var e401 = new Error("Votre session a expiré, reconnectez-vous.");
                e401.status = 401;
                throw e401;
            }
            if (reponse.status === 204) { return null; }
            return reponse.text().then(function (texte) {
                var donnees = null;
                if (texte) {
                    try { donnees = JSON.parse(texte); } catch (e) { donnees = null; }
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

    /* --- Connexion OAuth ------------------------------------------- */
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
        if (/^http:\/\/127\.0\.0\.1/.test(API)) {
            url += "&test_origin=" + encoder(window.location.origin);
        }
        return url;
    }

    /* Connexion au compte du Parlement (SSO Authentik) : elle ouvre la consultation. */
    function urlAuthentik(state) {
        var url = API + "/auth/authentik/start?state=" + encoder(state);
        if (/^http:\/\/127\.0\.0\.1/.test(API)) {
            url += "&test_origin=" + encoder(window.location.origin);
        }
        return url;
    }

    function estLectureSeule() { return etat.mode !== "ecriture"; }

    function masquerRepli() {
        if (repliEl) { repliEl.hidden = true; }
        if (repliLienEl) { repliLienEl.removeAttribute("href"); }
    }

    function demarrerConnexion() { demarrerPopup(urlAuthentik); }

    function demarrerConnexionZotero() { demarrerPopup(urlOAuth); }

    /* Signale au serveur que cette connexion Zotero vient d'un compte du Parlement :
       la session Zotero sera ensuite reliee, et se connecter a Authentik suffira. */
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

    function demarrerPopup(construireUrl) {
        erreurEffacer();
        messageConnexion("");
        masquerRepli();
        var state = genererState();
        try { sessionStorage.setItem(CLE_STATE, state); } catch (e) { /* stockage bloqué */ }
        var url = construireUrl(state);
        if (construireUrl === urlOAuth && estLectureSeule() && etat.user) {
            declarerLienZotero(state);
        }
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
                repliLienEl.removeAttribute("rel");
                repliLienEl.textContent = "Ouvrir la fenêtre de connexion";
                repliEl.hidden = false;
            }
            return;
        }
        etat.popup = popup;
        if (etat.popupTimer) { window.clearInterval(etat.popupTimer); }
        etat.popupTimer = window.setInterval(function () {
            if (!etat.popup || etat.popup.closed) {
                window.clearInterval(etat.popupTimer);
                etat.popupTimer = null;
                etat.popup = null;
                if (!etat.session) {
                    var stateEncore = null;
                    try { stateEncore = sessionStorage.getItem(CLE_STATE); } catch (e) { stateEncore = null; }
                    if (stateEncore) {
                        try { sessionStorage.removeItem(CLE_STATE); } catch (e) { /* rien */ }
                        messageConnexion("La fenêtre de connexion s'est fermée sans terminer la connexion. Réessayez.");
                    }
                }
            }
        }, 500);
    }

    function surMessage(event) {
        if (event.origin !== ALLOWED_ORIGIN) { return; }
        var data = event.data;
        if (!data || typeof data !== "object") { return; }
        if (data.type !== "biblio-plus-session") { return; }
        var attendu = null;
        try { attendu = sessionStorage.getItem(CLE_STATE); } catch (e) { attendu = null; }
        if (!attendu || data.state !== attendu) { return; }
        if (typeof data.session !== "string" || !data.session.length) { return; }

        try { sessionStorage.removeItem(CLE_STATE); } catch (e) { /* rien */ }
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

    function afficherConnexion() {
        montrer(dashboardEl, false);
        montrer(creationEl, false);
        montrer(activiteEl, false);
        panneauDetail(false);
        montrer(connexionEl, true);
        etat.onglet = "biblio";
    }

    /* --- Tableau de bord ------------------------------------------- */
    function chargerMetaTypes() {
        if (etat.itemTypes) { return Promise.resolve(etat.itemTypes); }
        return requete("/api/v1/meta/itemtypes").then(function (data) {
            etat.itemTypes = (data && data.itemTypes) || [];
            etat.itemTypesParType = {};
            etat.itemTypes.forEach(function (t) {
                etat.itemTypesParType[t.itemType] = t;
            });
            return etat.itemTypes;
        }).catch(function (err) {
            if (err.status === 401) { throw err; }
            etat.itemTypes = [];
            return etat.itemTypes;
        });
    }

    function libelleType(itemType) {
        if (TYPES_FR[itemType]) { return TYPES_FR[itemType]; }
        var t = etat.itemTypesParType[itemType];
        return (t && t.localized) ? t.localized : itemType;
    }

    function trierTypes(types) {
        return (types || []).slice().sort(function (a, b) {
            return String(libelleType(a.itemType)).localeCompare(String(libelleType(b.itemType)), "fr");
        });
    }

    /* Consultation seule (compte du Parlement) : tout est lisible, rien ne se modifie.
       La modification demande le bouton « Se connecter avec Zotero ». */
    function appliquerMode() {
        var lecture = estLectureSeule();
        montrer(boutonZotero, lecture);
        montrer(lectureEl, lecture);
        if (ajouterItemBtn) { ajouterItemBtn.hidden = lecture; }
        montrer(nouvelleCollectionBtn, !lecture);
        if (lecture) {
            montrer(renommerCollectionBtn, false);
            montrer(collectionFormEl, false);
        }
    }

    function chargerTableauDeBord() {
        if (!etat.session) { afficherConnexion(); return; }
        erreurEffacer();
        montrer(connexionEl, false);
        montrer(dashboardEl, true);
        montrer(creationEl, false);
        montrer(activiteEl, false);
        montrer(vueBiblioEl, true);
        ongletBiblio.classList.add("actif");
        ongletActivite.classList.remove("actif");

        Promise.all([
            requete("/api/v1/me"),
            requete("/api/v1/libraries")
        ]).then(function (resultats) {
            etat.user = resultats[0].user;
            etat.libraries = resultats[1].libraries || [];
            etat.mode = (etat.user && etat.user.mode) ? etat.user.mode : "ecriture";
            appliquerMode();
            utilisateurEl.textContent = "Connecté : " + (etat.user && etat.user.username ? etat.user.username : "") + (estLectureSeule() ? " (consultation)" : "");
            vider(libSelect);
            etat.libraries.forEach(function (lib) {
                var suffixe = "";
                if (lib.type === "group") { suffixe = " (groupe)"; }
                else if (lib.type === "user") { suffixe = " (personnelle)"; }
                libSelect.appendChild(el("option", { value: lib.id, text: lib.name + suffixe }));
            });
            var defaut = null;
            etat.libraries.forEach(function (lib) {
                if (!defaut && lib.type === "group") { defaut = lib.id; }
            });
            if (!defaut && etat.libraries.length) { defaut = etat.libraries[0].id; }
            if (!defaut) { defaut = "user"; }
            var existe = etat.libraries.some(function (lib) { return lib.id === etat.lib; });
            if (!etat.lib || !existe) { etat.lib = defaut; }
            libSelect.value = etat.lib;
            return chargerMetaTypes();
        }).then(function () {
            return chargerCollections();
        }).then(function () {
            return chargerTagsFiltre();
        }).then(function () {
            return chargerItems();
        }).catch(function (err) {
            if (err.status === 401) { return; }
            gererErreur(err);
        });
    }

    /* --- Collections ----------------------------------------------- */
    function chargerCollections() {
        if (!etat.lib || !etat.session) { return Promise.resolve(); }
        return requete("/api/v1/libraries/" + encoder(etat.lib) + "/collections").then(function (data) {
            etat.collections = (data && data.collections) || [];
            etat.selectedCollectionObj = null;
            if (etat.collectionActive !== "all") {
                etat.collections.forEach(function (col) {
                    if (col.key === etat.collectionActive) { etat.selectedCollectionObj = col; }
                });
                if (!etat.selectedCollectionObj) { etat.collectionActive = "all"; }
            }
            construireArbre();
            majBoutonRenommer();
        }).catch(function (err) {
            gererErreur(err);
        });
    }

    /* Filtre par tag, sous l'arborescence : liste des étiquettes de la
       bibliothèque active (GET /tags, déjà triée côté serveur) avec leur
       nombre d'items. La valeur retenue est le nom exact de l'étiquette,
       transmis tel quel en paramètre `tag` de /items. Repli silencieux :
       en cas d'erreur, seul « Tous les tags » reste proposé. */
    function chargerTagsFiltre() {
        if (!tagSelect || !etat.lib || !etat.session) { return Promise.resolve(); }
        return requete("/api/v1/libraries/" + encoder(etat.lib) + "/tags").then(function (data) {
            var brut = (data && data.tags) || [];
            var tags = [];
            brut.forEach(function (t) {
                var nom = (typeof t === "string") ? t : ((t && t.tag) ? t.tag : "");
                nom = String(nom).trim();
                if (!nom) { return; }
                var nb = (t && typeof t.count === "number") ? t.count : 0;
                tags.push({ tag: nom, count: nb });
            });
            vider(tagSelect);
            tagSelect.appendChild(el("option", { value: "", text: "Tous les tags" }));
            tags.forEach(function (t) {
                var libelle = t.count > 0 ? (t.tag + " (" + t.count + ")") : t.tag;
                tagSelect.appendChild(el("option", { value: t.tag, text: libelle }));
            });
            var existe = tags.some(function (t) { return t.tag === etat.tag; });
            if (!existe) { etat.tag = ""; }
            tagSelect.value = etat.tag;
        }).catch(function () {
            vider(tagSelect);
            tagSelect.appendChild(el("option", { value: "", text: "Tous les tags" }));
            etat.tag = "";
            tagSelect.value = "";
        });
    }

    function construireArbre() {
        if (!collectionsEl) { return; }
        vider(collectionsEl);
        var parCle = {};
        etat.collections.forEach(function (col) {
            parCle[col.key] = { col: col, enfants: [] };
        });
        var racines = [];
        etat.collections.forEach(function (col) {
            var noeud = parCle[col.key];
            if (col.parent && parCle[col.parent]) {
                parCle[col.parent].enfants.push(noeud);
            } else {
                racines.push(noeud);
            }
        });
        function trier(a, b) {
            return String(a.col.name || "").localeCompare(String(b.col.name || ""), "fr");
        }
        racines.sort(trier);
        Object.keys(parCle).forEach(function (cle) { parCle[cle].enfants.sort(trier); });

        function liPour(cle, nom, nb, noeudsEnfants, aEnfants, ouvert) {
            var actif = etat.collectionActive === cle;
            var toggle = el("button", {
                type: "button",
                className: "biblio-plus-arbre-toggle" + (aEnfants ? "" : " biblio-plus-arbre-toggle--vide"),
                "aria-label": aEnfants ? (ouvert ? "Replier" : "Déplier") : "Feuille",
                "aria-expanded": aEnfants ? (ouvert ? "true" : "false") : "false",
                text: aEnfants ? (ouvert ? "▾" : "▸") : "▸"
            });
            if (aEnfants) {
                toggle.addEventListener("click", function (ev) {
                    ev.stopPropagation();
                    etat.expanded[cle] = !etat.expanded[cle];
                    construireArbre();
                });
            }
            var nomBtn = el("button", {
                type: "button",
                className: "biblio-plus-arbre-nom" + (actif ? " actif" : ""),
                title: nom,
                text: nom
            });
            nomBtn.setAttribute("data-cle", cle);
            nomBtn.addEventListener("click", function () { selectionnerCollection(cle); });
            var nbSpan = el("span", { className: "biblio-plus-arbre-nb", text: nb });
            nbSpan.setAttribute("data-nb-cle", cle);
            var ligne = el("div", {
                className: "biblio-plus-arbre-ligne" + (actif ? " actif" : "")
            }, [toggle, nomBtn, nbSpan]);
            var li = el("li", {}, [ligne]);
            if (aEnfants) {
                var ulEnfants = el("ul", {}, noeudsEnfants.map(rendreNoeud));
                ulEnfants.hidden = !ouvert;
                li.appendChild(ulEnfants);
            }
            return li;
        }

        function rendreNoeud(noeud) {
            var col = noeud.col;
            var nb = String(col.num_items === undefined || col.num_items === null ? 0 : col.num_items);
            var aEnfants = noeud.enfants.length > 0;
            var ouvert = !!etat.expanded[col.key];
            return liPour(col.key, col.name, nb, noeud.enfants, aEnfants, ouvert);
        }

        var nbAll = etat.total ? String(etat.total) : "";
        var liTout = liPour("all", "Toute la bibliothèque", nbAll, [], false, false);
        var tous = [liTout].concat(racines.map(rendreNoeud));
        collectionsEl.appendChild(el("ul", { className: "biblio-plus-arbre" }, tous));
    }

    function majBoutonRenommer() {
        if (!renommerCollectionBtn) { return; }
        var visible = !!etat.selectedCollectionObj && !estLectureSeule();
        renommerCollectionBtn.hidden = !visible;
        if (!visible && !collectionFormEl.hidden) {
            montrer(collectionFormEl, false);
        }
    }

    function selectionnerCollection(cle) {
        etat.collectionActive = cle;
        etat.start = 0;
        etat.selectedCollectionObj = null;
        etat.collections.forEach(function (col) {
            if (col.key === cle) { etat.selectedCollectionObj = col; }
        });
        construireArbre();
        majBoutonRenommer();
        fermerPanneauDetail();
        erreurEffacer();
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
        etat.collections.forEach(function (col) {
            parent.appendChild(el("option", { value: col.key, text: col.name }));
        });
        var valider = el("button", {
            type: "button", className: "biblio-plus-btn biblio-plus-btn--principal",
            id: "biblio-plus-nouvelle-collection-valider", text: "Créer"
        });
        var annuler = el("button", {
            type: "button", className: "biblio-plus-btn",
            id: "biblio-plus-nouvelle-collection-annuler", text: "Annuler"
        });
        valider.addEventListener("click", function () {
            var name = nom.value.trim();
            if (!name) {
                messageCollections("Le nom de la collection est obligatoire.");
                return;
            }
            requete("/api/v1/libraries/" + encoder(etat.lib) + "/collections", {
                method: "POST",
                body: { name: name, parent: parent.value || null }
            }).then(function () {
                messageCollections("Collection créée.");
                montrer(collectionFormEl, false);
                erreurEffacer();
                return chargerCollections();
            }).catch(function (err) {
                if (err.status === 401) { return; }
                messageCollections("La création a échoué : " + err.message);
                gererErreur(err);
            });
        });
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
        var valider = el("button", {
            type: "button", className: "biblio-plus-btn biblio-plus-btn--principal",
            id: "biblio-plus-renommer-collection-valider", text: "Valider"
        });
        var annuler = el("button", {
            type: "button", className: "biblio-plus-btn",
            id: "biblio-plus-renommer-collection-annuler", text: "Annuler"
        });
        valider.addEventListener("click", function () {
            var name = nom.value.trim();
            if (!name) {
                messageCollections("Le nom de la collection est obligatoire.");
                return;
            }
            requete("/api/v1/libraries/" + encoder(etat.lib) + "/collections/" + encoder(col.key), {
                method: "PUT",
                body: { version: col.version, name: name }
            }).then(function () {
                messageCollections("Collection renommée.");
                montrer(collectionFormEl, false);
                erreurEffacer();
                return chargerCollections();
            }).catch(function (err) {
                if (err.status === 401) { return; }
                messageCollections("Le renommage a échoué : " + err.message);
                gererErreur(err);
            });
        });
        annuler.addEventListener("click", function () { montrer(collectionFormEl, false); });
        collectionFormEl.appendChild(el("label", { for: "biblio-plus-renommer-collection-nom", text: "Nouveau nom de la collection" }));
        collectionFormEl.appendChild(nom);
        collectionFormEl.appendChild(el("div", { className: "biblio-plus-collection-form-actions" }, [valider, annuler]));
        try { nom.focus(); } catch (e) { /* rien */ }
    }

    /* --- Liste des items ------------------------------------------- */
    function chargerItems() {
        if (!etat.lib || !etat.session) { return Promise.resolve(); }
        var chemin = "/api/v1/libraries/" + encoder(etat.lib)
            + "/collections/" + encoder(etat.collectionActive)
            + "/items?limit=" + PAR_PAGE + "&start=" + etat.start
            + "&q=" + encoder(etat.q)
            + (etat.tag ? "&tag=" + encoder(etat.tag) : "");
        return requete(chemin).then(function (data) {
            etat.items = (data && data.items) || [];
            etat.total = data && typeof data.total === "number" ? data.total : etat.items.length;
            etat.hasMore = !!(data && data.has_more);
            rendreItems();
            majPagination();
            var nbAll = collectionsEl ? collectionsEl.querySelector('[data-nb-cle="all"]') : null;
            if (nbAll) { nbAll.textContent = String(etat.total); }
        }).catch(function (err) {
            gererErreur(err);
        });
    }

    /* Chemin de l'item dans l'arbre des collections : le bandeau de tête
       de la carte (signet) porte le dossier de PREMIER NIVEAU, son title
       le chemin complet — comme les cartes de « Bibliothèque ».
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
        if (compteurEl) {
            compteurEl.textContent = etat.total + (etat.total === 1 ? " item" : " items");
        }
        etat.items.forEach(function (item) {
            var signet = cheminItem(item);
            var corps = el("div", { className: "actus-card-lien" }, [
                el("span", { className: "biblio-type", text: libelleType(item.itemType) }),
                el("span", { className: "actus-titre", text: item.title || "(Sans titre)" }),
                item.deleted ? el("span", { className: "biblio-plus-pastille", text: "Corbeille" }) : null,
                item.abstractNote
                    ? el("span", { className: "actus-texte", text: item.abstractNote })
                    : null,
                el("span", { className: "actus-pied" }, [
                    item.creators_summary
                        ? el("span", {
                            className: "biblio-authors",
                            title: item.creators_summary,
                            text: item.creators_summary
                        })
                        : null,
                    el("span", { className: "actus-date", text: item.date || "" })
                ])
            ]);
            var carte = el("article", {
                className: "actus-card biblio-card biblio-plus-item",
                tabindex: "0",
                role: "button",
                "aria-label": item.title || "(Sans titre)"
            }, [
                signet
                    ? el("span", {
                        className: "biblio-signet",
                        title: signet.chemin,
                        text: signet.racine
                    })
                    : null,
                corps
            ]);
            carte.setAttribute("data-cle", item.key);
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
       mkdocs (grille.css + KslnGrille.pagination dans grille.js). */
    function majPagination() {
        if (!paginationEl) { return; }
        var totalPages = Math.max(1, Math.ceil(etat.total / PAR_PAGE));
        var page = Math.min(totalPages - 1, Math.floor(etat.start / PAR_PAGE));
        paginationEl.innerHTML = KslnGrille.pagination.html(page, totalPages);
    }

    /* --- Formulaire des champs (fiche et création) ----------------- */
    function listeChampsModele(meta) {
        var exclus = {
            itemType: 1, creators: 1, tags: 1, collections: 1, relations: 1,
            key: 1, version: 1, dateAdded: 1, dateModified: 1, deleted: 1
        };
        var champs = [];
        function ajouter(nom) {
            if (!nom || exclus[nom] || champs.indexOf(nom) !== -1) { return; }
            champs.push(nom);
        }
        if (meta && meta.fields && meta.fields.length) {
            meta.fields.forEach(ajouter);
        } else if (meta && meta.template && typeof meta.template === "object") {
            Object.keys(meta.template).forEach(function (nom) {
                var valeur = meta.template[nom];
                if (valeur !== null && typeof valeur === "object") { return; }
                ajouter(nom);
            });
        }
        ["title", "date", "abstractNote"].forEach(ajouter);
        return champs;
    }

    function libelleChamp(nom) {
        return LABELS_CHAMPS[nom] || nom;
    }

    function construireFormulaireChamps(meta, valeurs, options) {
        options = options || {};
        var prefix = options.idPrefix || "biblio-plus-champ";
        var exclureTitre = !!options.exclureTitre;
        var grille = el("div", { className: "biblio-plus-formulaire" });
        var champs = [];
        var masques = [];

        listeChampsModele(meta).forEach(function (nom) {
            if (exclureTitre && nom === "title") { return; }
            var valeur = "";
            if (valeurs && valeurs[nom] !== null && valeurs[nom] !== undefined) {
                valeur = String(valeurs[nom]);
            }
            var libelle = libelleChamp(nom);
            var id = prefix + "-champ-" + nom;
            var input;
            if (nom === "abstractNote") {
                input = el("textarea", { id: id, name: nom });
                input.value = valeur;
            } else {
                input = el("input", { type: "text", id: id, name: nom });
                input.value = valeur;
            }
            var wrapper = el("div", {
                className: "biblio-plus-champ-detail" + (nom === "abstractNote" ? " biblio-plus-champ-detail--large" : "")
            }, [
                el("label", { for: id, text: libelle }),
                input
            ]);
            var toujoursVisible = (nom === "title" || nom === "date" || nom === "abstractNote");
            if (!toujoursVisible && valeur === "") {
                wrapper.hidden = true;
                masques.push(wrapper);
            }
            grille.appendChild(wrapper);
            champs.push({ name: nom, input: input, wrapper: wrapper });
        });

        var racine = el("div", {}, [grille]);
        if (masques.length) {
            var plusBtn = el("button", {
                type: "button",
                className: "biblio-plus-btn",
                id: prefix + "-plus-champs",
                text: "Plus de champs"
            });
            plusBtn.addEventListener("click", function () {
                masques.forEach(function (w) { w.hidden = false; });
                plusBtn.hidden = true;
            });
            racine.appendChild(plusBtn);
        }
        return { racine: racine, champs: champs };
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
            types.forEach(function (o) {
                var opt = el("option", { value: o[0], text: o[1] });
                if (o[0] === typeValeur) { opt.selected = true; }
                typeSel.appendChild(opt);
            });
            var nomInput = el("input", { type: "text", placeholder: "Nom", className: classeChamp });
            nomInput.value = nomValeur;
            var prenomInput = el("input", { type: "text", placeholder: "Prénom", className: classeChamp });
            prenomInput.value = prenomValeur;
            var supprBtn = options.boutonSuppr
                ? el("button", {
                    type: "button", className: "biblio-plus-createur-suppr",
                    "aria-label": "Supprimer cet auteur", title: "Supprimer cet auteur", text: "×"
                })
                : el("button", { type: "button", className: "biblio-plus-btn", text: "Supprimer" });
            var ligne = {
                typeSel: typeSel,
                nomInput: nomInput,
                prenomInput: prenomInput,
                mode: mode
            };
            var rangee = el("div", { className: "biblio-plus-createur-ligne" }, [typeSel, nomInput, prenomInput, supprBtn]);
            supprBtn.addEventListener("click", function () {
                var idx = lignes.indexOf(ligne);
                if (idx !== -1) { lignes.splice(idx, 1); }
                if (rangee.parentNode) { rangee.parentNode.removeChild(rangee); }
            });
            lignes.push(ligne);
            lignesEl.appendChild(rangee);
        }

        (createurs || []).forEach(ajouterLigne);

        var ajouterBtn = el("button", { type: "button", className: "biblio-plus-btn", text: "Ajouter un auteur" });
        ajouterBtn.addEventListener("click", function () { ajouterLigne({}); });

        function collecter() {
            var sortie = [];
            lignes.forEach(function (l) {
                var nom = l.nomInput.value.trim();
                var prenom = l.prenomInput.value.trim();
                if (!nom && !prenom) { return; }
                var obj = { creatorType: l.typeSel.value };
                if (prenom) {
                    obj.firstName = prenom;
                    obj.lastName = nom;
                } else if (l.mode === "name") {
                    obj.name = nom;
                } else {
                    obj.lastName = nom;
                }
                sortie.push(obj);
            });
            return sortie;
        }

        var racine = sansTitre
            ? el("div", { className: "biblio-plus-bloc" }, [lignesEl, ajouterBtn])
            : el("div", { className: "biblio-plus-bloc" }, [
                el("h4", { className: "biblio-plus-bloc-titre", text: "Créateurs" }),
                lignesEl,
                ajouterBtn
            ]);
        return { racine: racine, ajouterLigne: ajouterLigne, collecter: collecter };
    }

    /* --- Étiquettes en pastilles + suggestions --------------------- */
    /* Comparaison sans casse ni accents (pour filtrer les suggestions). */
    function normaliserRecherche(texte) {
        var s = String(texte || "");
        try {
            if (s.normalize) { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
        } catch (e) { /* navigateur ancien : comparaison sans accents */ }
        return s.toLowerCase();
    }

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
        entree.promesse = requete("/api/v1/libraries/" + encoder(lib) + "/tags").then(function (data) {
            var brut = (data && data.tags) || [];
            var liste = [];
            brut.forEach(function (t) {
                var texte = (typeof t === "string") ? t : ((t && t.tag) ? t.tag : "");
                texte = String(texte).trim();
                if (texte && liste.indexOf(texte) === -1) { liste.push(texte); }
            });
            liste.sort(function (a, b) { return a.localeCompare(b, "fr"); });
            entree.liste = liste;
            return liste;
        }).catch(function () {
            entree.liste = [];
            return entree.liste;
        });
        entree.promesse.then(suite, function () { suite([]); });
    }

    function creerChampEtiquettes(etiquettes, idInput) {
        var tags = [];
        (etiquettes || []).forEach(function (t) {
            var texte = (typeof t === "string") ? t : ((t && t.tag) ? t.tag : "");
            texte = String(texte).trim();
            if (!texte) { return; }
            var doublon = tags.some(function (x) { return x.toLowerCase() === texte.toLowerCase(); });
            if (!doublon) { tags.push(texte); }
        });

        var zone = el("div", { className: "ksln-popup-champ biblio-plus-tags" });
        var input = el("input", {
            type: "text",
            id: idInput,
            placeholder: "Tags",
            className: "biblio-plus-tags-input",
            "aria-label": "Tags",
            autocomplete: "off"
        });
        var menu = el("div", { className: "ksln-popup-tags-menu", hidden: true });
        var racine = el("div", {
            className: "biblio-plus-champ-popup biblio-plus-champ-popup--large biblio-plus-tags-racine"
        }, [zone, menu]);
        zone.appendChild(input);

        var menuAutorise = false;

        function rendrePastilles() {
            var anciennes = zone.querySelectorAll(".biblio-plus-tag");
            Array.prototype.forEach.call(anciennes, function (n) {
                if (n.parentNode) { n.parentNode.removeChild(n); }
            });
            tags.forEach(function (texte, i) {
                var suppr = el("button", {
                    type: "button",
                    className: "biblio-plus-tag-suppr",
                    "aria-label": "Retirer le tag " + texte,
                    title: "Retirer le tag " + texte,
                    text: "×"
                });
                suppr.addEventListener("click", function (ev) {
                    ev.stopPropagation();
                    retirer(i);
                });
                var pastille = el("span", { className: "biblio-plus-tag" }, [
                    el("span", { className: "biblio-plus-tag-texte", text: texte }),
                    suppr
                ]);
                zone.insertBefore(pastille, input);
            });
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
            var cle = normaliserRecherche(String(input.value || "").trim());
            var lib = etat.lib;
            suggestionsTags(lib, function (liste) {
                if (!menuAutorise || etat.lib !== lib) { return; }
                var deja = {};
                tags.forEach(function (t) { deja[t.toLowerCase()] = true; });
                var filtres = liste.filter(function (texte) {
                    if (deja[texte.toLowerCase()]) { return false; }
                    if (!cle) { return true; }
                    return normaliserRecherche(texte).indexOf(cle) !== -1;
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
        input.addEventListener("keydown", function (ev) {
            if (ev.key === "Enter") {
                ev.preventDefault();
                ajouter(input.value);
                input.value = "";
                ouvrirMenu();
                return;
            }
            if (ev.key === "Backspace" && input.value === "") {
                if (tags.length) {
                    ev.preventDefault();
                    retirer(tags.length - 1);
                    majMenu();
                }
                return;
            }
            if (ev.key === "Escape" || ev.key === "Esc") {
                if (!menu.hidden) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    fermerMenu();
                }
            }
        });
        input.addEventListener("blur", function () {
            window.setTimeout(function () {
                if (!racine.contains(document.activeElement)) { fermerMenu(); }
            }, 120);
        });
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
        etat.collections.forEach(function (col) {
            if (col.parent && parCle[col.parent]) {
                parCle[col.parent].enfants.push(parCle[col.key]);
            } else {
                racines.push(parCle[col.key]);
            }
        });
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
        etat.collections.forEach(function (col) {
            if (!vues[col.key]) { sortie.push({ col: col, prof: 0 }); }
        });
        return sortie;
    }

    function construireDropdownCollections(selection, prefix) {
        var racine = el("div", { className: "ksln-popup-dd" });
        var resume = el("span", { className: "ksln-popup-dd-resume" });
        var toggle = el("button", {
            type: "button",
            className: "ksln-popup-champ ksln-popup-dd-toggle",
            id: prefix + "-collections-toggle",
            "aria-haspopup": "true",
            "aria-expanded": "false"
        }, [resume, chevronPopup()]);
        var menu = el("div", {
            className: "ksln-popup-dd-menu",
            id: prefix + "-collections-menu",
            hidden: true
        });
        var cases = [];
        var noeuds = collectionsOrdonnees();
        if (!noeuds.length) {
            menu.appendChild(el("p", { className: "ksln-popup-dd-vide", text: "Aucune collection dans cette bibliothèque." }));
        }
        noeuds.forEach(function (noeud) {
            var col = noeud.col;
            var id = prefix + "-col-" + col.key;
            var cb = el("input", { type: "checkbox", id: id, value: col.key });
            cb.checked = (selection || []).indexOf(col.key) !== -1;
            var opt = el("label", { className: "ksln-popup-dd-opt", for: id }, [
                cb, el("span", { text: col.name })
            ]);
            opt.style.paddingLeft = (9 + noeud.prof * 16) + "px";
            menu.appendChild(opt);
            cases.push({ key: col.key, nom: col.name, input: cb });
        });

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
        toggle.addEventListener("click", function (ev) {
            ev.stopPropagation();
            ouvrir(menu.hidden);
        });
        menu.addEventListener("click", function (ev) { ev.stopPropagation(); });

        racine.appendChild(toggle);
        racine.appendChild(menu);
        return { racine: racine, cases: cases, menu: menu, toggle: toggle };
    }

    function fermerMenusPopup() {
        var menus = document.querySelectorAll(".ksln-popup-dd-menu, .ksln-popup-tags-menu");
        var ferme = false;
        Array.prototype.forEach.call(menus, function (menu) {
            if (menu.hidden) { return; }
            menu.hidden = true;
            ferme = true;
            var racine = menu.parentNode;
            var toggle = racine ? racine.querySelector(".ksln-popup-dd-toggle") : null;
            if (toggle) { toggle.setAttribute("aria-expanded", "false"); }
        });
        return ferme;
    }

    /* --- Fiche item ------------------------------------------------ */
    function ouvrirItem(cle, ancreY) {
        if (!etat.lib) { return; }
        erreurEffacer();
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items/" + encoder(cle)).then(function (data) {
            var item = data.item;
            return requete("/api/v1/meta/itemtypes/" + encoder(item.itemType)).then(function (meta) {
                etat.detail = { item: item, meta: meta };
                rendreDetail();
                panneauDetail(true, ancreY);
            });
        }).catch(function (err) {
            if (err.status === 404) {
                erreurAfficher("Item introuvable.");
            } else {
                gererErreur(err);
            }
        });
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
        var titre = el("input", {
            type: "text",
            className: "ksln-popup-titre biblio-plus-detail-titre biblio-plus-detail-titre-edition",
            id: prefix + "-champ-title",
            placeholder: "Titre",
            "aria-label": "Titre",
            autocomplete: "off"
        });
        titre.value = item.title || "";
        d.titreEl = titre;

        var aide = el("p", {
            className: "biblio-plus-aide",
            text: "Clé " + item.key + " · version " + item.version
        });
        d.aideEl = aide;
        var aideBtn = el("button", {
            type: "button",
            className: "biblio-plus-aide-btn",
            "aria-label": "Détails techniques de l'item",
            "aria-expanded": "false",
            text: "i"
        });
        var aideBulle = el(
            "div",
            { className: "biblio-plus-aide-bulle", role: "dialog", hidden: true },
            [aide]
        );
        aideBtn.addEventListener("click", function (ev) {
            ev.stopPropagation();
            var ouvrir = aideBulle.hidden;
            aideBulle.hidden = !ouvrir;
            aideBtn.setAttribute("aria-expanded", ouvrir ? "true" : "false");
        });
        d.aideBulle = aideBulle;
        d.aideBtn = aideBtn;
        var fermerXBtn = el("button", {
            type: "button",
            className: "biblio-plus-fermer-x",
            id: "biblio-plus-fermer-detail-haut",
            "aria-label": "Fermer la fiche",
            title: "Fermer la fiche",
            text: "×"
        });
        fermerXBtn.addEventListener("click", fermerPanneauDetail);

        /* --- Champs essentiels : collections, type, année, url, résumé,
               tags, auteurs, institution (pas de libellé visible). --- */
        var zone = el("div", { className: "biblio-plus-formulaire" });
        var valeurs = valeursEssentielles(item, meta);
        var titreInput = titre;

        var collectionsUi = construireDropdownCollections(item.collections || [], prefix);
        d.collectionsUi = collectionsUi;
        var wrapCollections = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [collectionsUi.racine]);

        var typeSel = el("select", {
            className: "ksln-popup-champ", id: prefix + "-type",
            "aria-label": "Type d'item", title: "Type d'item"
        });
        var types = trierTypes(etat.itemTypes);
        var trouve = false;
        types.forEach(function (t) {
            var opt = el("option", { value: t.itemType, text: libelleType(t.itemType) });
            if (t.itemType === itemType) { opt.selected = true; trouve = true; }
            typeSel.appendChild(opt);
        });
        if (!trouve && itemType) {
            typeSel.appendChild(el("option", { value: itemType, text: libelleType(itemType) }));
            typeSel.value = itemType;
        }
        var wrapType = el("div", { className: "biblio-plus-champ-popup" }, [typeSel]);

        var champs = [{ name: "title", input: titreInput }];
        var dynWraps = {};

        /* L'institution se place sous la section des auteurs, juste
           au-dessus des boutons : son emplacement est stable, seul son
           champ est recréé quand le type d'item change. */
        var wrapInstitution = el("div", {
            className: "biblio-plus-champ-popup biblio-plus-champ-popup--large biblio-plus-institution"
        });
        wrapInstitution.hidden = true;
        d.wrapInstitution = wrapInstitution;

        function majChampsDynamiques(vals) {
            Object.keys(dynWraps).forEach(function (cle) {
                var w = dynWraps[cle];
                if (w && w.parentNode) { w.parentNode.removeChild(w); }
            });
            dynWraps = {};
            vider(wrapInstitution);
            wrapInstitution.hidden = true;
            champs = [{ name: "title", input: titreInput }];
            var dispo = champsDisponibles(meta);

            function ajouterChamp(slot, nom, placeholder, large) {
                var input = el("input", {
                    type: "text", className: "ksln-popup-champ",
                    id: prefix + "-champ-" + nom, placeholder: placeholder,
                    "aria-label": placeholder, autocomplete: "off"
                });
                input.value = vals[slot] || "";
                dynWraps[slot] = el("div", {
                    className: "biblio-plus-champ-popup" + (large ? " biblio-plus-champ-popup--large" : "")
                }, [input]);
                champs.push({ name: nom, input: input });
            }

            if (dispo.indexOf("date") !== -1) { ajouterChamp("date", "date", "Année"); }
            if (dispo.indexOf("url") !== -1) { ajouterChamp("url", "url", "URL", true); }
            if (dispo.indexOf("abstractNote") !== -1) {
                var zoneTexte = el("textarea", {
                    className: "ksln-popup-champ biblio-plus-resume", id: prefix + "-champ-abstractNote",
                    placeholder: "Résumé", "aria-label": "Résumé", rows: "8"
                });
                zoneTexte.value = vals.abstractNote || "";
                dynWraps.abstractNote = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [zoneTexte]);
                champs.push({ name: "abstractNote", input: zoneTexte });
            }
            var cleInst = cleInstitution(meta);
            if (cleInst) {
                var instInput = el("input", {
                    type: "text", className: "ksln-popup-champ",
                    id: prefix + "-champ-" + cleInst, placeholder: "Institution",
                    "aria-label": "Institution", autocomplete: "off"
                });
                instInput.value = vals.institution || "";
                wrapInstitution.appendChild(instInput);
                wrapInstitution.hidden = false;
                champs.push({ name: cleInst, input: instInput });
            }

            vider(zone);
            zone.appendChild(wrapCollections);
            zone.appendChild(wrapType);
            ["date", "url", "abstractNote"].forEach(function (slot) {
                if (dynWraps[slot]) { zone.appendChild(dynWraps[slot]); }
            });
        }
        majChampsDynamiques(valeurs);
        d.champs = champs;

        typeSel.addEventListener("change", function () {
            var nouveau = typeSel.value;
            if (!nouveau || nouveau === d.typeChoisi) { return; }
            var vals = { title: titreInput.value };
            var cleInst = cleInstitution(meta);
            champs.forEach(function (c) {
                if (c.name === "date") { vals.date = c.input.value; }
                else if (c.name === "url") { vals.url = c.input.value; }
                else if (c.name === "abstractNote") { vals.abstractNote = c.input.value; }
                else if (cleInst && c.name === cleInst) { vals.institution = c.input.value; }
            });
            typeSel.disabled = true;
            statutDetail("Chargement du nouveau type...");
            requete("/api/v1/meta/itemtypes/" + encoder(nouveau)).then(function (nouveauMeta) {
                if (etat.detail !== d) { return; }
                meta = nouveauMeta;
                d.meta = nouveauMeta;
                d.typeChoisi = nouveau;
                typeSel.disabled = false;
                majChampsDynamiques(vals);
                d.champs = champs;
                statutDetail("");
            }).catch(function (err) {
                typeSel.disabled = false;
                typeSel.value = d.typeChoisi;
                if (err.status !== 401) { statutDetail(err.message); }
            });
        });

        var createursUi = creerEditeurCreateurs(item.creators || [], {
            sansTitre: true,
            classeChamp: "ksln-popup-champ",
            boutonSuppr: true
        });
        d.createursUi = createursUi;

        var tagsUi = creerChampEtiquettes(item.tags || [], prefix + "-tags");
        d.tagsUi = tagsUi;

        var statut = el("p", { className: "biblio-plus-detail-statut", id: "biblio-plus-detail-statut" });
        statut.hidden = true;
        d.statutEl = statut;

        var rechargerBtn = el("button", {
            type: "button", className: "biblio-plus-btn",
            id: "biblio-plus-recharger", text: "Recharger"
        });
        rechargerBtn.hidden = true;
        rechargerBtn.addEventListener("click", function () {
            if (etat.detail) { ouvrirItem(etat.detail.item.key); }
        });
        d.rechargerBtn = rechargerBtn;

        var enregistrerBtn = el("button", {
            type: "button", className: "biblio-plus-btn biblio-plus-btn--principal",
            id: "biblio-plus-enregistrer", text: "Enregistrer"
        });
        enregistrerBtn.addEventListener("click", enregistrerDetail);

        var corbeilleBtn = el("button", {
            type: "button", className: "biblio-plus-btn biblio-plus-btn--danger",
            id: "biblio-plus-corbeille", text: "Mettre à la corbeille"
        });
        corbeilleBtn.addEventListener("click", mettreCorbeille);

        detailEl.appendChild(el("div", { className: "biblio-plus-detail-entete" }, [
            titre, aideBtn, fermerXBtn, aideBulle
        ]));
        detailEl.appendChild(zone);
        detailEl.appendChild(tagsUi.racine);
        detailEl.appendChild(createursUi.racine);
        detailEl.appendChild(wrapInstitution);
        detailEl.appendChild(el("div", { className: "biblio-plus-actions" }, [
            enregistrerBtn, corbeilleBtn, rechargerBtn
        ]));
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
        d.champs.forEach(function (champ) {
            fields[champ.name] = champ.input.value;
        });
        var collections = d.collectionsUi.cases.filter(function (c) {
            return c.input.checked;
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
        if (d.typeChoisi && d.typeChoisi !== d.typeActuel) {
            payload.itemType = d.typeChoisi;
        }
        statutDetail("Enregistrement...");
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items/" + encoder(d.item.key), {
            method: "PATCH",
            body: payload
        }).then(function (data) {
            if (etat.detail === d && data && data.item) {
                d.item = data.item;
                etat.detail.item = data.item;
                d.typeActuel = data.item.itemType || d.typeChoisi;
                if (d.titreEl) { d.titreEl.value = data.item.title || ""; }
                statutDetail("Item enregistré.");
                montrer(d.rechargerBtn, false);
                if (d.aideEl) {
                    d.aideEl.textContent = "Clé " + data.item.key + " · version " + data.item.version;
                }
            }
            erreurEffacer();
            chargerItems();
            chargerCollections();
        }).catch(function (err) {
            if (err.status === 401) { return; }
            if (err.status === 412) {
                statutDetail("Cet item a été modifié ailleurs. Rechargez la fiche.");
                if (d.rechargerBtn) { montrer(d.rechargerBtn, true); }
                return;
            }
            statutDetail("");
            gererErreur(err);
        });
    }

    function mettreCorbeille() {
        var d = etat.detail;
        if (!d) { return; }
        var titre = d.item.title || "(Sans titre)";
        if (!window.confirm("Mettre « " + titre + " » à la corbeille ?")) { return; }
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items/" + encoder(d.item.key), {
            method: "PATCH",
            body: { version: d.item.version, deleted: 1 }
        }).then(function () {
            statutDetail("Item mis à la corbeille.");
            fermerPanneauDetail();
            erreurEffacer();
            chargerItems();
            chargerCollections();
        }).catch(function (err) {
            if (err.status === 401) { return; }
            if (err.status === 412) {
                statutDetail("Cet item a été modifié ailleurs. Rechargez la fiche.");
                if (d.rechargerBtn) { montrer(d.rechargerBtn, true); }
                return;
            }
            gererErreur(err);
        });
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
        var fermerXBtn = el("button", {
            type: "button", className: "biblio-plus-fermer-x",
            id: "biblio-plus-fermer-creation-haut",
            "aria-label": "Fermer", title: "Fermer", text: "×"
        });
        fermerXBtn.addEventListener("click", fermerPanneauDetail);
        var entete = el("div", { className: "biblio-plus-detail-entete" }, [titreEntete, fermerXBtn]);

        var zone = el("div", { className: "biblio-plus-formulaire" });

        var titreInput = el("input", {
            type: "text", className: "ksln-popup-champ", id: prefix + "-champ-title",
            placeholder: "Nom", "aria-label": "Nom", autocomplete: "off"
        });
        var wrapNom = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [titreInput]);

        var collectionsUi = construireDropdownCollections([], prefix);
        var wrapCollections = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [collectionsUi.racine]);

        var typeSel = el("select", {
            className: "ksln-popup-champ", id: prefix + "-type",
            "aria-label": "Type d'item", title: "Type d'item"
        });
        var types = trierTypes(etat.itemTypes);
        types.forEach(function (t) {
            typeSel.appendChild(el("option", { value: t.itemType, text: libelleType(t.itemType) }));
        });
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
            dynWraps: {},
            groupe: groupe
        };
        etat.creation = creation;

        /* Même emplacement que dans la fiche : l'institution se place
           sous la section des auteurs, juste au-dessus des boutons. */
        var wrapInstitution = el("div", {
            className: "biblio-plus-champ-popup biblio-plus-champ-popup--large biblio-plus-institution"
        });
        wrapInstitution.hidden = true;
        creation.wrapInstitution = wrapInstitution;

        function majChampsDynamiques(vals) {
            Object.keys(creation.dynWraps).forEach(function (cle) {
                var w = creation.dynWraps[cle];
                if (w && w.parentNode) { w.parentNode.removeChild(w); }
            });
            creation.dynWraps = {};
            vider(wrapInstitution);
            wrapInstitution.hidden = true;
            creation.champs = [{ name: "title", input: titreInput }];
            var meta = creation.meta;
            if (!meta) { return; }
            var dispo = champsDisponibles(meta);

            function ajouterChamp(slot, nom, placeholder, large) {
                var input = el("input", {
                    type: "text", className: "ksln-popup-champ",
                    id: prefix + "-champ-" + nom, placeholder: placeholder,
                    "aria-label": placeholder, autocomplete: "off"
                });
                input.value = vals[slot] || "";
                creation.dynWraps[slot] = el("div", {
                    className: "biblio-plus-champ-popup" + (large ? " biblio-plus-champ-popup--large" : "")
                }, [input]);
                creation.champs.push({ name: nom, input: input });
            }

            if (dispo.indexOf("date") !== -1) { ajouterChamp("date", "date", "Année"); }
            if (dispo.indexOf("url") !== -1) { ajouterChamp("url", "url", "URL", true); }
            if (dispo.indexOf("abstractNote") !== -1) {
                var zoneTexte = el("textarea", {
                    className: "ksln-popup-champ biblio-plus-resume", id: prefix + "-champ-abstractNote",
                    placeholder: "Résumé", "aria-label": "Résumé", rows: "8"
                });
                zoneTexte.value = vals.abstractNote || "";
                creation.dynWraps.abstractNote = el("div", { className: "biblio-plus-champ-popup biblio-plus-champ-popup--large" }, [zoneTexte]);
                creation.champs.push({ name: "abstractNote", input: zoneTexte });
            }
            var cleInst = cleInstitution(meta);
            if (cleInst) {
                var instInput = el("input", {
                    type: "text", className: "ksln-popup-champ",
                    id: prefix + "-champ-" + cleInst, placeholder: "Institution",
                    "aria-label": "Institution", autocomplete: "off"
                });
                instInput.value = vals.institution || "";
                wrapInstitution.appendChild(instInput);
                wrapInstitution.hidden = false;
                creation.champs.push({ name: cleInst, input: instInput });
            }

            vider(zone);
            zone.appendChild(wrapNom);
            zone.appendChild(wrapCollections);
            zone.appendChild(wrapType);
            ["date", "url", "abstractNote"].forEach(function (slot) {
                if (creation.dynWraps[slot]) { zone.appendChild(creation.dynWraps[slot]); }
            });
        }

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
                majChampsDynamiques(vals || {});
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
            var vals = { title: titreInput.value };
            var cleInst = creation.meta ? cleInstitution(creation.meta) : null;
            creation.champs.forEach(function (c) {
                if (c.name === "date") { vals.date = c.input.value; }
                else if (c.name === "url") { vals.url = c.input.value; }
                else if (c.name === "abstractNote") { vals.abstractNote = c.input.value; }
                else if (cleInst && c.name === cleInst) { vals.institution = c.input.value; }
            });
            chargerModele(vals);
        });

        var createursUi = creerEditeurCreateurs([], {
            sansTitre: true,
            classeChamp: "ksln-popup-champ",
            boutonSuppr: true
        });
        creation.createursUi = createursUi;

        var tagsUi = creerChampEtiquettes([], prefix + "-tags");
        creation.tagsUi = tagsUi;

        var statut = el("p", { className: "biblio-plus-detail-statut", id: "biblio-plus-creation-statut" });
        statut.hidden = true;
        creation.statutEl = statut;

        var creerBtn = el("button", {
            type: "button", className: "biblio-plus-btn biblio-plus-btn--principal",
            id: "biblio-plus-creation-valider", text: "Créer l'item"
        });
        creerBtn.addEventListener("click", creerItem);
        var annulerBtn = el("button", {
            type: "button", className: "biblio-plus-btn",
            id: "biblio-plus-creation-annuler", text: "Annuler"
        });
        annulerBtn.addEventListener("click", fermerPanneauDetail);

        detailEl.appendChild(entete);
        detailEl.appendChild(zone);
        detailEl.appendChild(tagsUi.racine);
        detailEl.appendChild(createursUi.racine);
        detailEl.appendChild(wrapInstitution);
        detailEl.appendChild(el("div", { className: "biblio-plus-actions" }, [
            creerBtn, annulerBtn
        ]));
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
        var collections = c.collectionsUi.cases.filter(function (col) {
            return col.input.checked;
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
        c.champs.forEach(function (champ) {
            fields[champ.name] = champ.input.value;
        });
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
        requete("/api/v1/libraries/" + encoder(etat.lib) + "/items", {
            method: "POST",
            body: payload
        }).then(function (data) {
            var nouvel = data && data.item ? data.item : null;
            fermerPanneauDetail();
            etat.creation = null;
            erreurEffacer();
            chargerCollections();
            chargerItems();
            if (nouvel && nouvel.key) { ouvrirItem(nouvel.key); }
        }).catch(function (err) {
            if (err.status === 401) { return; }
            statutCreation("");
            gererErreur(err);
        });
    }

    /* --- Activité -------------------------------------------------- */
    function formaterDate(ts) {
        var d = new Date(Number(ts) * 1000);
        if (isNaN(d.getTime())) { return ""; }
        try {
            return d.toLocaleString("fr-FR", {
                year: "numeric", month: "2-digit", day: "2-digit",
                hour: "2-digit", minute: "2-digit"
            });
        } catch (e) {
            return d.toLocaleString();
        }
    }

    function afficherActivite() {
        etat.onglet = "activite";
        ongletBiblio.classList.remove("actif");
        ongletActivite.classList.add("actif");
        montrer(vueBiblioEl, false);
        montrer(creationEl, false);
        fermerPanneauDetail();
        montrer(activiteEl, true);
        erreurEffacer();
        vider(activiteEl);
        activiteEl.appendChild(el("h3", { className: "biblio-plus-sous-titre", text: "Activité récente" }));
        requete("/api/v1/activity").then(function (data) {
            if (etat.onglet !== "activite") { return; }
            rendreActivite((data && data.activity) || []);
        }).catch(function (err) {
            gererErreur(err);
        });
    }

    function rendreActivite(lignes) {
        var zone = el("div", {});
        if (!lignes.length) {
            zone.appendChild(el("p", { className: "biblio-plus-message", text: "Aucune activité enregistrée." }));
        } else {
            var thead = el("thead", {}, [
                el("tr", {}, [
                    el("th", { text: "Date" }),
                    el("th", { text: "Utilisateur" }),
                    el("th", { text: "Action" }),
                    el("th", { text: "Item" }),
                    el("th", { text: "Détails" })
                ])
            ]);
            var tbody = el("tbody", {});
            lignes.forEach(function (ligne) {
                var libelle = ACTIONS[ligne.action] || ligne.action || "";
                var cible = ligne.item || ligne.collection || "";
                tbody.appendChild(el("tr", {}, [
                    el("td", { text: formaterDate(ligne.ts) }),
                    el("td", { text: ligne.user || "" }),
                    el("td", { text: libelle }),
                    el("td", { text: cible }),
                    el("td", { text: ligne.details || "" })
                ]));
            });
            zone.appendChild(el("table", { className: "biblio-plus-table" }, [thead, tbody]));
        }
        activiteEl.appendChild(zone);
    }

    function afficherVueBiblio() {
        etat.onglet = "biblio";
        ongletBiblio.classList.add("actif");
        ongletActivite.classList.remove("actif");
        montrer(activiteEl, false);
        montrer(vueBiblioEl, true);
    }

    /* --- Déconnexion ----------------------------------------------- */
    function deconnexion() {
        var promesse = etat.session
            ? requete("/api/v1/logout", { method: "POST" })
            : Promise.resolve();
        promesse.catch(function () { /* on efface quand même la session locale */ }).then(function () {
            effacerSession();
            afficherConnexion();
            messageConnexion("Vous êtes déconnecté.");
        });
    }

    /* --- Fermeture de la pop-up d'aide de la fiche ------------------ */
    function fermerBullesAide() {
        var bulles = document.querySelectorAll(".biblio-plus-aide-bulle");
        var fermee = false;
        Array.prototype.forEach.call(bulles, function (bulle) {
            if (bulle.hidden) { return; }
            bulle.hidden = true;
            fermee = true;
            var entete = bulle.parentNode;
            var btn = entete ? entete.querySelector(".biblio-plus-aide-btn") : null;
            if (btn) { btn.setAttribute("aria-expanded", "false"); }
        });
        return fermee;
    }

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
        if (ev.key === "Escape" || ev.key === "Esc") {
            if (!fermerMenusPopup() && !fermerBullesAide() && (etat.detail || etat.creation)) {
                fermerPanneauDetail();
            }
        }
    });

    /* --- Branchements ---------------------------------------------- */
    if (loginBtn) { loginBtn.addEventListener("click", demarrerConnexion); }
    if (boutonZotero) { boutonZotero.addEventListener("click", demarrerConnexionZotero); }
    window.addEventListener("message", surMessage);
    window.addEventListener("resize", function () {
        if (detailEl && !detailEl.hidden && document.body.classList.contains("ksln-embed")) {
            positionnerFenetreEmbarquee(etat.ancreDetail);
        }
    });

    if (deconnexionBtn) { deconnexionBtn.addEventListener("click", deconnexion); }

    if (libSelect) {
        libSelect.addEventListener("change", function () {
            etat.lib = libSelect.value;
            etat.collectionActive = "all";
            etat.selectedCollectionObj = null;
            etat.start = 0;
            etat.q = "";
            etat.tag = "";
            if (rechercheEl) { rechercheEl.value = ""; }
            fermerPanneauDetail();
            etat.creation = null;
            montrer(creationEl, false);
            montrer(collectionFormEl, false);
            erreurEffacer();
            messageCollections("");
            chargerCollections().then(function () { return chargerTagsFiltre(); }).then(function () { return chargerItems(); });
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

    if (paginationEl && window.KslnGrille) {
        KslnGrille.pagination.brancher(paginationEl, {
            page: function () { return Math.floor(etat.start / PAR_PAGE); },
            aller: function (numero) {
                etat.start = Math.max(0, numero * PAR_PAGE);
                chargerItems();
            }
        });
    }
    if (rechercheEl) {
        rechercheEl.addEventListener("input", function () {
            window.clearTimeout(etat.rechercheTimer);
            etat.rechercheTimer = window.setTimeout(function () {
                etat.q = rechercheEl.value.trim();
                etat.start = 0;
                chargerItems();
            }, 350);
        });
    }
    if (tagSelect) {
        tagSelect.addEventListener("change", function () {
            etat.tag = tagSelect.value;
            etat.start = 0;
            fermerPanneauDetail();
            erreurEffacer();
            chargerItems();
        });
    }

    /* --- Démarrage ------------------------------------------------- */
    (function demarrer() {
        var session = lireSession();
        if (session) {
            etat.session = session;
            chargerTableauDeBord();
        } else {
            afficherConnexion();
        }
    }());
}());