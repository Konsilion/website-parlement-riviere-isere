/* Page « Agendas » : les deux agendas partagés du Parlement (les rendez-vous
   du collectif et la veille territoriale), avec filtre par agenda, filtre de
   période et quatre affichages :

       mois     calendrier du mois (lundi → dimanche, semaines en lignes)
       semaine  sept colonnes de jours pour une semaine
       liste    liste chronologique groupée par mois
       grille   cartes, comme à l'origine

   Ce fichier ne porte QUE ce qui est propre aux agendas : le chargement des
   données, les filtres, les quatre rendus, le panneau de détail. Les menus
   déroulants et la pagination viennent du socle commun des applications
   (javascripts/grille.js) et leurs styles de stylesheets/grille.css.

   Les données sont un fichier statique (../data/agendas.json), écrit par
   scripts/agendas_caldav.py : aucune requête à Nextcloud depuis le navigateur,
   aucun identifiant, aucun mot de passe.

   SÉCURITÉ : tout le contenu vient d'un calendrier, donc d'un champ libre.
   Rien n'est écrit par `innerHTML` sauf la pagination du socle : les cartes,
   les cases du calendrier et le panneau de détail se construisent avec
   `createElement` et `textContent`.

   Sans #agendas-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("agendas-app");
    if (!app) { return; }

    var script = document.currentScript ||
        document.querySelector('script[src*="agendas.js"]');
    var urlDonnees = script ? new URL("../data/agendas.json", script.src) : null;

    var grille = app.querySelector("#agendas-grille");
    var calendrier = app.querySelector("#agendas-calendrier");
    var detail = app.querySelector("#agendas-detail");
    var vide = app.querySelector(".agendas-vide");
    var pagination = app.querySelector("#agendas-pagination");
    /* La pagination du haut vit dans la barre de filtres. On la cherche par
       son identifiant puis par sa classe, pour que la page continue de
       marcher si le balisage perd son identifiant. */
    var navHaut = app.querySelector("#agendas-pagination-haut")
        || app.querySelector(".ksln-pagination--haut");
    var compteurNb = app.querySelector(".agendas-compteur-nb");
    var compteurMot = app.querySelector(".agendas-compteur-mot");

    var ddAgendas = app.querySelector("#agendas-dd-agendas");
    var ddPeriode = app.querySelector("#agendas-dd-periode");
    var ddAffichage = app.querySelector("#agendas-dd-affichage");

    var G = window.KslnGrille;
    if (!G) {
        erreur("Le socle des applications (grille.js) n'a pas pu être chargé.");
        return;
    }

    /* Huit cartes par page : une carte d'agenda est plus haute qu'un article
       (date, lieu, description), huit tiennent sur un écran de bureau. La vue
       « liste » est plus compacte, elle en montre vingt. */
    var PAR_PAGE = 8;
    var PAR_PAGE_LISTE = 20;

    /* Trois événements par case au plus : au-delà, la case annonce « + N
       autres » et la journée entière s'ouvre dans le panneau. */
    var MAX_PUCES = 3;

    /* Un événement qui court sur plusieurs jours paraît sur CHACUN d'eux
       (demande CEO du 16/12/2026). La borne évite qu'une faute de saisie
       dans le calendrier (fin en 2099) ne remplisse des mois entiers. */
    var MAX_JOURS_EVENEMENT = 366;

    var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet",
        "août", "septembre", "octobre", "novembre", "décembre"];
    var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi",
        "samedi"];
    var JOURS_COURTS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];

    var LIBELLES_VUE = {
        mois: "Agenda mensuel",
        semaine: "Agenda hebdomadaire",
        liste: "Agenda liste",
        grille: "Agenda grille"
    };

    /* Vue d'ouverture de la page : « liste » (demande CEO du 16/12/2026).
       Doit rester alignée sur la radio `checked` de la page Agendas. */
    var VUE_DEFAUT = "liste";
    var vue = VUE_DEFAUT;
    var pageCourante = 0;
    var filtreAgenda = "";
    var periode = "avenir";
    var evenements = [];
    var agendas = [];
    var agendasParCle = {};

    /* Le mois et la semaine affichés. Ils ne sont pas mémorisés d'une visite
       à l'autre : la page s'ouvre toujours sur le mois courant. */
    var ancreMois = null;
    var ancreSemaine = null;
    var dernierFocus = null;

    /* --- Outils --------------------------------------------------- */

    function el(tag, classe, texte) {
        var noeud = document.createElement(tag);
        if (classe) { noeud.className = classe; }
        if (texte !== undefined && texte !== null) { noeud.textContent = texte; }
        return noeud;
    }

    /* Épingle de localisation grise posée à gauche du lieu (demande CEO du
       16/12/2026). Dessinée ici en SVG : aucune police d'icônes à charger, et
       la couleur suit celle du texte (`currentColor`). */
    var CHEMIN_EPINGLE = "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 "
        + "7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z";

    function epingle() {
        var ns = "http://www.w3.org/2000/svg";
        var svg = document.createElementNS(ns, "svg");
        svg.setAttribute("class", "agendas-epingle");
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("width", "14");
        svg.setAttribute("height", "14");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        var trace = document.createElementNS(ns, "path");
        trace.setAttribute("d", CHEMIN_EPINGLE);
        trace.setAttribute("fill", "currentColor");
        svg.appendChild(trace);
        return svg;
    }

    /* Le lieu tel qu'il est écrit dans l'agenda du nuage, même quand c'est une
       adresse web : il est publié sans retouche et précédé de l'épingle. */
    function noeudLieu(tag, classe, texte) {
        var bloc = el(tag, classe);
        bloc.appendChild(epingle());
        bloc.appendChild(el("span", "agendas-lieu-texte", texte || ""));
        return bloc;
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

    /* --- Dates de calendrier --------------------------------------- */

    function deux(n) { return (n < 10 ? "0" : "") + n; }

    function debutJour(d) {
        var x = new Date(d.getTime());
        x.setHours(0, 0, 0, 0);
        return x;
    }

    function ajouterJours(d, n) {
        var x = debutJour(d);
        x.setDate(x.getDate() + n);
        return x;
    }

    /* La semaine commence le lundi, comme le calendrier français. */
    function lundiDe(d) {
        var x = debutJour(d);
        return ajouterJours(x, -((x.getDay() + 6) % 7));
    }

    function premierDuMois(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }

    function cleJour(d) {
        return d.getFullYear() + "-" + deux(d.getMonth() + 1) + "-" + deux(d.getDate());
    }

    function jourDe(e) { return debutJour(dateDe(e)); }

    function memeJour(a, b) { return cleJour(a) === cleJour(b); }

    function dateLongue(d) {
        return JOURS[d.getDay()] + " " + d.getDate() + " " + MOIS[d.getMonth()]
            + " " + d.getFullYear();
    }

    /* Numéro de semaine ISO, affiché sur la case du lundi. */
    function numeroSemaine(d) {
        var cible = new Date(d.getFullYear(), d.getMonth(), d.getDate());
        cible.setDate(cible.getDate() - ((cible.getDay() + 6) % 7) + 3);
        var repere = new Date(cible.getFullYear(), 0, 4);
        repere.setDate(repere.getDate() - ((repere.getDay() + 6) % 7) + 3);
        return 1 + Math.round((cible - repere) / (7 * 86400000));
    }

    function moisMajuscule(d) {
        var mot = MOIS[d.getMonth()];
        return mot.charAt(0).toUpperCase() + mot.slice(1) + " " + d.getFullYear();
    }

    function titreSemaine(lundi) {
        var fin = ajouterJours(lundi, 6);
        if (lundi.getMonth() === fin.getMonth()) {
            return "du " + lundi.getDate() + " au " + fin.getDate() + " "
                + MOIS[fin.getMonth()] + " " + fin.getFullYear();
        }
        if (lundi.getFullYear() === fin.getFullYear()) {
            return "du " + lundi.getDate() + " " + MOIS[lundi.getMonth()]
                + " au " + fin.getDate() + " " + MOIS[fin.getMonth()]
                + " " + fin.getFullYear();
        }
        return "du " + lundi.getDate() + " " + MOIS[lundi.getMonth()] + " "
            + lundi.getFullYear() + " au " + fin.getDate() + " "
            + MOIS[fin.getMonth()] + " " + fin.getFullYear();
    }

    /* Événement le plus proche d'aujourd'hui : sert à ouvrir le calendrier sur
       un mois utile quand le mois courant est vide (les agendas publiés sont
       souvent à venir de plusieurs semaines). */
    function plusProche(liste) {
        var maintenant = Date.now();
        var retenu = null;
        var ecart = Infinity;
        liste.forEach(function (e) {
            var d = Math.abs(dateDe(e).getTime() - maintenant);
            if (d < ecart) { ecart = d; retenu = e; }
        });
        return retenu;
    }

    function ancresInitiales(liste) {
        var auj = new Date();
        var groupes = parJour(liste);
        var proche = plusProche(liste);

        ancreMois = premierDuMois(auj);
        if (!groupes[cleJour(auj)] && proche) {
            ancreMois = premierDuMois(jourDe(proche));
        }
        ancreSemaine = lundiDe(auj);
        if (!groupes[cleJour(auj)] && proche) {
            ancreSemaine = lundiDe(jourDe(proche));
        }
    }

    /* Dernier jour où paraît un événement : un événement qui court sur
       plusieurs jours tient sur chacun d'eux, dans la vue mensuelle comme
       dans la vue hebdomadaire.

       Le DTEND d'un calendrier est EXCLUSIF (du 25 au 26 mars s'écrit
       fin = 27 mars 00:00) et une journée entière finit à minuit : on
       retire donc une milliseconde avant de lire le jour de fin. */
    function dernierJourDe(e) {
        var debut = jourDe(e);
        var fin = debutJour(new Date(dateFin(e).getTime() - 1));
        if (fin.getTime() < debut.getTime()) { fin = debut; }
        var borne = ajouterJours(debut, MAX_JOURS_EVENEMENT - 1);
        if (fin.getTime() > borne.getTime()) { fin = borne; }
        return fin;
    }

    function multiJour(e) {
        return cleJour(dernierJourDe(e)) !== cleJour(jourDe(e));
    }

    function parJour(liste) {
        var groupes = {};
        liste.forEach(function (e) {
            var jour = jourDe(e);
            var dernier = dernierJourDe(e);
            while (jour.getTime() <= dernier.getTime()) {
                var k = cleJour(jour);
                if (!groupes[k]) { groupes[k] = []; }
                groupes[k].push(e);
                jour = ajouterJours(jour, 1);
            }
        });
        return groupes;
    }

    /* Heure affichée à la française : 19:00 devient 19h00. */
    function heureLisible(h) {
        if (!h) { return ""; }
        var m = /^(\d{1,2}):(\d{2})$/.exec(String(h).trim());
        if (!m) { return String(h); }
        return m[1] + "h" + m[2];
    }

    function horaires(e) {
        if (e.journee) { return "Toute la journée"; }
        if (!e.heure) { return ""; }
        var fin = dateFin(e);
        var finMot = heureLisible(e.heure_fin);
        if (finMot && e.heure_fin !== e.heure) {
            var autreJour = !memeJour(dateDe(e), fin);
            return heureLisible(e.heure) + " – " + finMot
                + (autreJour && !multiJour(e)
                    ? " le " + fin.getDate() + " " + MOIS[fin.getMonth()] : "");
        }
        return heureLisible(e.heure);
    }

    /* --- Fichier iCalendar (ajout dans l'agenda de l'appareil) ------ */

    /* Échappement RFC 5545 : antislash, point-virgule, virgule et retours
       ligne. Un retour ligne devient la séquence \n littérale. */
    function echapperIcal(v) {
        return String(v === null || v === undefined ? "" : v)
            .replace(/\\/g, "\\\\")
            .replace(/;/g, "\\;")
            .replace(/,/g, "\\,")
            .replace(/\r\n|\r|\n/g, "\\n");
    }

    /* Taille en octets d'une chaîne UTF-8. */
    function octetsIcal(t) {
        if (window.TextEncoder) { return new TextEncoder().encode(t).length; }
        return unescape(encodeURIComponent(t)).length;
    }

    /* Repli des lignes à 75 octets (RFC 5545) : une continuation commence par
       une espace, qui compte dans les 75 octets, et ne coupe jamais un
       caractère multi-octets en deux. */
    function replierIcal(ligne) {
        if (octetsIcal(ligne) <= 75) { return ligne; }
        var morceaux = [];
        var courant = "";
        var taille = 0;
        var i = 0;
        while (i < ligne.length) {
            var c = ligne.charAt(i);
            var code = ligne.charCodeAt(i);
            if (code >= 0xd800 && code <= 0xdbff && i + 1 < ligne.length) {
                c += ligne.charAt(i + 1);
                i += 1;
            }
            var n = octetsIcal(c);
            if (courant && taille + n > 75) {
                morceaux.push(courant);
                courant = " " + c;
                taille = 1 + n;
            } else {
                courant += c;
                taille += n;
            }
            i += 1;
        }
        if (courant) { morceaux.push(courant); }
        return morceaux.join("\r\n");
    }

    /* Horodatage UTC au format iCalendar : AAAAMMJJTHHMMSSZ. */
    function horodatageUtcIcal(d) {
        return d.getUTCFullYear() + deux(d.getUTCMonth() + 1)
            + deux(d.getUTCDate()) + "T" + deux(d.getUTCHours())
            + deux(d.getUTCMinutes()) + deux(d.getUTCSeconds()) + "Z";
    }

    /* Date seule (événement « toute la journée ») : on lit le jour LOCAL,
       celui que la page affiche, pour ne pas glisser d'un jour selon le
       fuseau du visiteur. */
    function dateSeuleIcal(d) {
        return d.getFullYear() + deux(d.getMonth() + 1) + deux(d.getDate());
    }

    function nomFichierIcs(e) {
        var base = normaliser(e.titre || "").replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
        if (base.length > 60) { base = base.slice(0, 60).replace(/-+$/, ""); }
        return "evenement-" + (base || "agenda") + ".ics";
    }

    /* Contenu d'un VEVENT minimal. Le DTEND d'une journée entière est le
       lendemain, borne exclue par le format. */
    function contenuIcs(e) {
        var debut = dateDe(e);
        var fin = dateFin(e);
        var lignes = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "PRODID:-//Parlement de la riviere Isere//Agendas//FR",
            "CALSCALE:GREGORIAN",
            "METHOD:PUBLISH",
            "BEGIN:VEVENT",
            "UID:" + echapperIcal(e.uid
                || (nomFichierIcs(e).replace(/\.ics$/, "") + "@parlement-isere.org")),
            "DTSTAMP:" + horodatageUtcIcal(new Date())
        ];
        if (e.journee) {
            lignes.push("DTSTART;VALUE=DATE:" + dateSeuleIcal(debut));
            lignes.push("DTEND;VALUE=DATE:" + dateSeuleIcal(ajouterJours(debut, 1)));
        } else {
            if (fin.getTime() <= debut.getTime()) {
                fin = new Date(debut.getTime() + 3600000);
            }
            lignes.push("DTSTART:" + horodatageUtcIcal(debut));
            lignes.push("DTEND:" + horodatageUtcIcal(fin));
        }
        lignes.push("SUMMARY:" + echapperIcal(e.titre || ""));
        if (e.lieu) { lignes.push("LOCATION:" + echapperIcal(e.lieu)); }
        if (e.texte) { lignes.push("DESCRIPTION:" + echapperIcal(e.texte)); }
        if (e.url && /^https?:\/\//i.test(e.url)) { lignes.push("URL:" + e.url); }
        lignes.push("END:VEVENT", "END:VCALENDAR");
        return lignes.map(replierIcal).join("\r\n") + "\r\n";
    }

    /* Le fichier part par un lien <a download> cliqué par le script : sur
       ordinateur comme sur téléphone, le système propose ensuite
       l'application agenda de l'appareil. */
    function telechargerIcs(e) {
        var blob = new Blob([contenuIcs(e)],
            { type: "text/calendar;charset=utf-8" });
        var adresse = URL.createObjectURL(blob);
        var lien = document.createElement("a");
        lien.href = adresse;
        lien.download = nomFichierIcs(e);
        lien.style.display = "none";
        document.body.appendChild(lien);
        lien.click();
        document.body.removeChild(lien);
        window.setTimeout(function () { URL.revokeObjectURL(adresse); }, 4000);
    }

    /* Adresse d'ajout à l'agenda. Sur mobile et dans Safari, le navigateur
       ouvre lui-même le .ics (feuille Agenda d'iOS, import Calendar sur
       macOS). Dans les navigateurs d'ordinateur (Chrome, Edge, Firefox),
       un lien https vers un .ics est simplement téléchargé : on passe par
       le schéma webcal:// qui appelle l'application agenda par défaut
       (Thunderbird, Outlook, Calendar). */
    function adresseAgenda(chemin) {
        var mobile = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent);
        var safari = /Safari/i.test(navigator.userAgent)
            && !/Chrome|Chromium|CriOS|Edg|OPR/i.test(navigator.userAgent);
        if (mobile || safari) { return chemin; }
        var relatif = chemin.replace(/^https?:\/\/[^\/]+/i, "");
        return "webcal://" + window.location.host + relatif;
    }

    function boutonAjouter(e) {
        if (e.ics && /^(https?:\/\/|\/)/i.test(e.ics)) {
            var lien = el("a", "agendas-ajout",
                "Ajouter cet événement à votre agenda");
            lien.href = adresseAgenda(e.ics);
            lien.type = "text/calendar";
            lien.target = "_top";
            lien.addEventListener("click", function (ev) { ev.stopPropagation(); });
            return lien;
        }
        var bouton = el("button", "agendas-ajout",
            "Ajouter cet événement à votre agenda");
        bouton.type = "button";
        bouton.addEventListener("click", function (ev) {
            ev.stopPropagation();
            telechargerIcs(e);
        });
        return bouton;
    }

    /* --- Une carte (vue grille) ------------------------------------ */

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
        var morceaux = [];
        morceaux.push(date.getDate() + " " + MOIS[date.getMonth()] + " " + date.getFullYear());
        var quandMeme = horaires(e);
        if (quandMeme) { morceaux.push(quandMeme); }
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
            corps.appendChild(noeudLieu("span", "agendas-lieu", e.lieu));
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
            /* Pas de chargement différé : sans dimensions connues, un logo
               `loading=lazy` reste large de 0 px et ne se charge jamais. */
            logo.width = 34;
            logo.height = 34;
            logo.decoding = "async";
            pied.appendChild(logo);
        } else if (agenda) {
            pied.appendChild(el("span", "agendas-etiquette", agenda.nom));
        }
        pied.appendChild(boutonAjouter(e));
        if (e.url && /^https?:\/\//i.test(e.url)) {
            var suite = el("a", "agendas-suite", "Voir lien");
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

    /* --- Panneau de détail ----------------------------------------- */

    function viderDetail() {
        if (!detail) { return; }
        detail.hidden = true;
        detail.textContent = "";
    }

    function fermerDetail() {
        viderDetail();
        if (dernierFocus && document.contains(dernierFocus)) {
            try { dernierFocus.focus(); } catch (e) { /* focus refusé */ }
        }
        dernierFocus = null;
    }

    function boutonFermer() {
        var bouton = el("button", "agendas-detail-fermer", "\u00d7");
        bouton.type = "button";
        bouton.setAttribute("aria-label", "Fermer le détail");
        bouton.addEventListener("click", fermerDetail);
        return bouton;
    }

    /* Le détail d'un événement, dans un panneau construit dans la page : ni
       alerte, ni fenêtre modale, ni innerHTML. `retour` ramène à la journée
       quand on vient de la vue « Événements du … ». */
    function ouvrirDetail(e, retour) {
        if (!detail) { return; }
        if (detail.hidden) { dernierFocus = document.activeElement; }
        detail.textContent = "";
        detail.hidden = false;

        var tete = el("div", "agendas-detail-tete");
        var agenda = agendasParCle[e.agenda];
        if (agenda) {
            tete.appendChild(el("span", "agendas-etiquette", agenda.nom));
        }
        tete.appendChild(boutonFermer());
        detail.appendChild(tete);

        detail.appendChild(el("h3", "agendas-detail-titre", e.titre || "Événement"));

        var quandTexte;
        if (multiJour(e)) {
            quandTexte = "du " + dateLongue(dateDe(e)) + " au "
                + dateLongue(dernierJourDe(e));
        } else {
            quandTexte = dateLongue(dateDe(e));
        }
        var heure = horaires(e);
        if (heure) { quandTexte += " · " + heure; }
        detail.appendChild(el("p", "agendas-detail-quand", quandTexte));

        if (e.lieu) {
            detail.appendChild(noeudLieu("p", "agendas-detail-lieu", e.lieu));
        }

        var blocs = paragraphes(e.texte);
        var corps = el("div", "agendas-detail-texte");
        if (blocs.length) {
            blocs.forEach(function (bloc) { corps.appendChild(el("p", null, bloc)); });
        } else {
            var rien = el("p", "agendas-detail-vide");
            rien.appendChild(el("em", null, "(aucune description dans l'agenda)"));
            corps.appendChild(rien);
        }
        detail.appendChild(corps);

        var actions = el("div", "agendas-detail-actions");
        if (retour) {
            var retourBouton = el("button", "agendas-detail-retour",
                "Retour à la journée du " + retour.jour.getDate() + " "
                + MOIS[retour.jour.getMonth()]);
            retourBouton.type = "button";
            retourBouton.addEventListener("click", function () {
                ouvrirJour(retour.jour, retour.evts);
            });
            actions.appendChild(retourBouton);
        }
        actions.appendChild(boutonAjouter(e));
        if (e.url && /^https?:\/\//i.test(e.url)) {
            var suite = el("a", "agendas-suite", "Voir lien");
            suite.href = e.url;
            suite.target = "_blank";
            suite.rel = "noopener";
            actions.appendChild(suite);
        }
        detail.appendChild(actions);

        amener(detail);
    }

    /* Les événements d'une journée, dans le même panneau : c'est ce que la case
       d'un jour ouvre sur un téléphone, où les libellés ne tiennent pas. */
    function ouvrirJour(jour, evts) {
        if (!detail || !evts || !evts.length) { return; }
        if (detail.hidden) { dernierFocus = document.activeElement; }
        detail.textContent = "";
        detail.hidden = false;

        var tete = el("div", "agendas-detail-tete");
        tete.appendChild(el("span", "agendas-detail-mot", "Journée"));
        tete.appendChild(boutonFermer());
        detail.appendChild(tete);

        detail.appendChild(el("h3", "agendas-detail-titre",
            "Événements du " + dateLongue(jour)));

        var lignes = el("div", "agendas-detail-jour");
        evts.forEach(function (evenement) {
            var ligne = el("button", "agendas-detail-ligne");
            ligne.type = "button";
            ligne.appendChild(el("span", "agendas-detail-heure",
                evenement.journee ? "journée" : heureLisible(evenement.heure)));
            ligne.appendChild(el("span", "agendas-detail-ligne-titre",
                evenement.titre || ""));
            if (evenement.lieu) {
                ligne.appendChild(noeudLieu("span", "agendas-detail-ligne-lieu",
                    evenement.lieu));
            }
            ligne.addEventListener("click", function () {
                ouvrirDetail(evenement, { jour: jour, evts: evts });
            });
            lignes.appendChild(ligne);
        });
        detail.appendChild(lignes);

        amener(detail);
    }

    /* Amène le panneau à l'écran. En mode embarqué (iframe de la vitrine),
       c'est la page hôte qui défile : G.remonter envoie le message. */
    function amener(noeud) {
        window.setTimeout(function () {
            if (noeud && !noeud.hidden) { G.remonter(noeud); }
        }, 40);
    }

    /* --- Une pastille d'événement (mois et semaine) ----------------- */

    function teinteDe(cle) {
        var rang = 0;
        for (var i = 0; i < agendas.length; i += 1) {
            if (agendas[i].cle === cle) { rang = i; break; }
        }
        return "agendas-cal-ev--t" + (rang % 3);
    }

    function puce(e, jour) {
        var bouton = el("button", "agendas-cal-ev");
        bouton.type = "button";
        bouton.classList.add(teinteDe(e.agenda));
        /* Les jours SUIVANTS d'un événement de plusieurs jours portent
           « suite » : la date de début n'est pas répétée à chaque case. */
        var apresDebut = jour && jour.getTime() > jourDe(e).getTime();
        bouton.appendChild(el("span", "agendas-cal-heure",
            apresDebut ? "suite"
                : (e.journee ? "journée" : heureLisible(e.heure))));
        bouton.appendChild(el("span", "agendas-cal-intitule", e.titre || ""));
        var infobulle = (e.heure ? heureLisible(e.heure) + " " : "") + (e.titre || "");
        if (multiJour(e)) {
            var der = dernierJourDe(e);
            infobulle += " (du " + dateDe(e).getDate() + " "
                + MOIS[dateDe(e).getMonth()] + " au " + der.getDate() + " "
                + MOIS[der.getMonth()] + ")";
        }
        bouton.title = infobulle;
        bouton.addEventListener("click", function (ev) {
            ev.stopPropagation();
            ouvrirDetail(e);
        });
        return bouton;
    }

    /* --- Navigation d'une vue (‹ titre ›  Aujourd'hui) -------------- */

    function teteNav(titre, surPas, surAujourdhui, libellePas) {
        var mots = libellePas || { avant: "Période précédente", apres: "Période suivante" };
        var tete = el("div", "agendas-cal-tete");

        var nav = el("div", "agendas-cal-nav");
        var avant = el("button", "agendas-cal-fleche", "\u2039");
        avant.type = "button";
        avant.setAttribute("aria-label", mots.avant);
        avant.addEventListener("click", function () { surPas(-1); });
        nav.appendChild(avant);

        nav.appendChild(el("h3", "agendas-cal-titre", titre));

        var apres = el("button", "agendas-cal-fleche", "\u203a");
        apres.type = "button";
        apres.setAttribute("aria-label", mots.apres);
        apres.addEventListener("click", function () { surPas(1); });
        nav.appendChild(apres);
        tete.appendChild(nav);

        var auj = el("button", "agendas-cal-auj", "Aujourd'hui");
        auj.type = "button";
        auj.addEventListener("click", surAujourdhui);
        tete.appendChild(auj);

        return tete;
    }

    /* --- Vue « Agenda mensuel » ------------------------------------ */

    function caseJour(d, horsMois, evts) {
        var case_ = el("div", "agendas-cal-case");
        case_.setAttribute("data-jour", cleJour(d));
        if (horsMois) { case_.classList.add("agendas-cal-case--hors"); }
        if (d.getDay() === 0 || d.getDay() === 6) {
            case_.classList.add("agendas-cal-case--we");
        }
        if (memeJour(d, new Date())) {
            case_.classList.add("agendas-cal-case--auj");
        }

        var tete = el("div", "agendas-cal-case-tete");
        if (d.getDay() === 1) {
            tete.appendChild(el("span", "agendas-cal-sem", "S" + numeroSemaine(d)));
        }
        var num = el("button", "agendas-cal-num", String(d.getDate()));
        num.type = "button";
        var annonce = dateLongue(d);
        if (evts.length) {
            annonce += ", " + evts.length + " événement" + (evts.length > 1 ? "s" : "");
        }
        num.setAttribute("aria-label", annonce);
        num.addEventListener("click", function () { ouvrirJour(d, evts); });
        tete.appendChild(num);
        case_.appendChild(tete);

        var zone = el("div", "agendas-cal-evts");
        evts.slice(0, MAX_PUCES).forEach(function (e) {
            zone.appendChild(puce(e, d));
        });
        if (evts.length > MAX_PUCES) {
            var plus = el("button", "agendas-cal-plus",
                "+ " + (evts.length - MAX_PUCES) + " autres");
            plus.type = "button";
            plus.setAttribute("aria-label", "Voir les " + evts.length
                + " événements du " + dateLongue(d));
            plus.addEventListener("click", function (ev) {
                ev.stopPropagation();
                ouvrirJour(d, evts);
            });
            zone.appendChild(plus);
        }
        case_.appendChild(zone);
        return case_;
    }

    function afficherMois(liste) {
        var groupes = parJour(liste);
        var premier = ancreMois;
        var debut = lundiDe(premier);
        var fin = ajouterJours(lundiDe(new Date(premier.getFullYear(),
            premier.getMonth() + 1, 0)), 6);

        calendrier.textContent = "";
        var bloc = el("div", "agendas-cal agendas-cal--mois");
        bloc.appendChild(teteNav(moisMajuscule(premier), function (pas) {
            ancreMois = new Date(premier.getFullYear(), premier.getMonth() + pas, 1);
            rendre();
        }, function () {
            ancreMois = premierDuMois(new Date());
            rendre();
        }, { avant: "Mois précédent", apres: "Mois suivant" }));

        var grilleMois = el("div", "agendas-cal-grille");
        for (var j = 0; j < 7; j += 1) {
            grilleMois.appendChild(el("div", "agendas-cal-entete",
                JOURS_COURTS[(j + 1) % 7]));
        }

        var jour = debut;
        while (jour.getTime() <= fin.getTime()) {
            var evts = groupes[cleJour(jour)] || [];
            grilleMois.appendChild(caseJour(jour, jour.getMonth() !== premier.getMonth(), evts));
            jour = ajouterJours(jour, 1);
        }
        bloc.appendChild(grilleMois);
        calendrier.appendChild(bloc);
    }

    /* --- Vue « Agenda hebdomadaire » -------------------------------- */

    function afficherSemaine(liste) {
        var groupes = parJour(liste);
        var lundi = ancreSemaine;

        calendrier.textContent = "";
        var bloc = el("div", "agendas-cal agendas-sem");
        bloc.appendChild(teteNav(titreSemaine(lundi), function (pas) {
            ancreSemaine = ajouterJours(lundi, pas * 7);
            rendre();
        }, function () {
            ancreSemaine = lundiDe(new Date());
            rendre();
        }, { avant: "Semaine précédente", apres: "Semaine suivante" }));

        var jours = el("div", "agendas-sem-jours");
        for (var i = 0; i < 7; i += 1) {
            var d = ajouterJours(lundi, i);
            var evts = groupes[cleJour(d)] || [];
            var col = el("div", "agendas-sem-jour");
            if (memeJour(d, new Date())) { col.classList.add("agendas-sem-jour--auj"); }

            var tete = el("div", "agendas-sem-tete");
            tete.appendChild(el("span", "agendas-sem-nom", JOURS[d.getDay()]));
            tete.appendChild(el("span", "agendas-sem-num", String(d.getDate())));
            if (d.getDate() === 1) {
                tete.appendChild(el("span", "agendas-sem-mois", MOIS[d.getMonth()]));
            }
            col.appendChild(tete);

            var zone = el("div", "agendas-sem-evts");
            if (!evts.length) {
                zone.appendChild(el("p", "agendas-sem-vide", "Rien ce jour"));
            } else {
                evts.forEach(function (e) {
                    var p = puce(e, d);
                    p.classList.add("agendas-sem-ev");
                    zone.appendChild(p);
                });
            }
            col.appendChild(zone);
            jours.appendChild(col);
        }
        bloc.appendChild(jours);
        calendrier.appendChild(bloc);
    }

    /* --- Vue « Agenda liste » --------------------------------------- */

    function afficherListe(liste) {
        var totalPages = Math.max(1, Math.ceil(liste.length / PAR_PAGE_LISTE));
        if (pageCourante >= totalPages) { pageCourante = totalPages - 1; }
        if (pageCourante < 0) { pageCourante = 0; }
        var debut = pageCourante * PAR_PAGE_LISTE;
        var tranche = liste.slice(debut, debut + PAR_PAGE_LISTE);

        calendrier.textContent = "";
        var bloc = el("div", "agendas-liste");

        var moisCourant = "";
        var section = null;
        tranche.forEach(function (e) {
            var d = dateDe(e);
            var cle = d.getFullYear() + "-" + d.getMonth();
            if (cle !== moisCourant) {
                moisCourant = cle;
                var titre = MOIS[d.getMonth()];
                titre = titre.charAt(0).toUpperCase() + titre.slice(1)
                    + " " + d.getFullYear();
                bloc.appendChild(el("h3", "agendas-liste-mois", titre));
                section = el("div", "agendas-liste-groupe");
                bloc.appendChild(section);
            }
            var ligne = el("button", "agendas-liste-ligne");
            ligne.type = "button";
            var etiquetteDate = JOURS_COURTS[d.getDay()] + " " + d.getDate();
            if (multiJour(e)) {
                var derListe = dernierJourDe(e);
                etiquetteDate += " au " + JOURS_COURTS[derListe.getDay()] + " "
                    + derListe.getDate();
            }
            ligne.appendChild(el("span", "agendas-liste-date " + teinteDe(e.agenda),
                etiquetteDate));
            ligne.appendChild(el("span", "agendas-liste-heure",
                e.journee ? "journée" : heureLisible(e.heure)));
            var titreLigne = el("span", "agendas-liste-titre");
            titreLigne.appendChild(el("span", "agendas-liste-titre-texte",
                e.titre || ""));
            /* Petit logo de l'agenda porteur à la fin du titre : seul
               l'agenda du Parlement en a un, la Veille n'affiche rien. Pas
               d'étiquette texte à côté dans cette vue. */
            var agendaLigne = agendasParCle[e.agenda];
            if (agendaLigne && agendaLigne.logo) {
                var logoLigne = el("img", "agendas-liste-logo");
                logoLigne.src = agendaLigne.logo;
                logoLigne.alt = agendaLigne.nom;
                logoLigne.title = agendaLigne.nom;
                logoLigne.width = 16;
                logoLigne.height = 16;
                logoLigne.decoding = "async";
                titreLigne.appendChild(logoLigne);
            }
            ligne.appendChild(titreLigne);
            if (e.lieu) {
                ligne.appendChild(noeudLieu("span", "agendas-liste-lieu", e.lieu));
            } else {
                ligne.appendChild(el("span", "agendas-liste-lieu", ""));
            }
            ligne.addEventListener("click", function () { ouvrirDetail(e); });
            section.appendChild(ligne);
        });
        calendrier.appendChild(bloc);

        rendrePages(pageCourante, totalPages);
    }

    /* --- Vue « Agenda grille » (cartes) ----------------------------- */

    function afficherGrille(liste) {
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

        rendrePages(pageCourante, totalPages);
    }

    /* --- Rendu ----------------------------------------------------- */

    function majCompteur(liste) {
        if (compteurNb) { compteurNb.textContent = String(liste.length); }
        if (!compteurMot) { return; }
        var mot = liste.length > 1 ? "événements" : "événement";
        if (periode === "avenir") { mot += " à venir"; }
        else if (periode === "passes") { mot += liste.length > 1 ? " passés" : " passé"; }
        compteurMot.textContent = mot;
    }

    function rendre() {
        if (!grille || !calendrier) { return; }
        var liste = visibles();

        viderDetail();
        majCompteur(liste);

        if (vide) {
            vide.hidden = liste.length !== 0;
            vide.textContent = periode === "passes"
                ? "Aucun événement passé dans cet agenda."
                : "Aucun événement à venir dans cet agenda.";
        }

        /* Trois vues vivent dans le conteneur calendrier (mois, semaine,
           liste), la quatrième est la grille de cartes d'origine. */
        var avecCalendrier = (vue !== "grille");
        calendrier.hidden = !avecCalendrier;
        grille.hidden = avecCalendrier;
        if (avecCalendrier) { grille.textContent = ""; }
        else { calendrier.textContent = ""; }

        /* La pagination du socle ne sert qu'aux vues qui découpent une liste
           en pages (liste et grille) : les deux barres sont vidées ailleurs,
           sinon elles resteraient affichées au-dessus et au-dessous du
           calendrier. On passe par la fonction de rendu pour que le haut et
           le bas restent toujours d'accord, même sans nav du bas. */
        if (vue === "mois" || vue === "semaine") {
            rendrePages(0, 1);
        }

        if (vue === "mois") { afficherMois(liste); }
        else if (vue === "semaine") { afficherSemaine(liste); }
        else if (vue === "liste") { afficherListe(liste); }
        else { afficherGrille(liste); }
    }

    function changerFiltre() {
        pageCourante = 0;
        ancresInitiales(visibles());
        rendre();
    }

    function erreur(message) {
        var zone = (calendrier && !calendrier.hidden) ? calendrier : grille;
        if (zone) {
            zone.textContent = "";
            zone.appendChild(el("p", "agendas-erreur", message));
        }
        if (grille && zone !== grille) { grille.textContent = ""; }
        if (compteurNb) { compteurNb.textContent = "0"; }
    }

    /* --- Branchements ---------------------------------------------- */

    /* La nav du haut est rangée dans la barre de filtres juste avant le
       compteur. Le socle déplace le nœud, sans copie, et ne fait rien s'il
       est déjà dans la barre ou si la nav manque. On le rappelle ici pour
       que l'ordre ne dépende pas du seul balisage markdown. */
    G.pagination.ranger(navHaut, app.querySelector(".actus-bar"),
        app.querySelector(".actus-bar .actus-compteur"));

    /* Une seule paire pour les deux barres : le clic est branché une fois par
       nav, les deux reçoivent le même HTML, et une nav absente est ignorée.
       La variable rendrePages est appelée par les vues et par le clic. */
    var rendrePages = G.pagination.barres([navHaut, pagination], {
        page: function () { return pageCourante; },
        aller: function (n) { pageCourante = n; rendre(); },
        remonter: function () { G.remonter(app.querySelector(".actus-bar") || app); }
    });

    var menus = G.menus([ddAgendas, ddPeriode, ddAffichage]);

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

    /* Menu « Affichage » : quatre vues, la liste par défaut. Le choix n'est
       pas mémorisé : chaque visite s'ouvre sur la liste. */
    if (ddAffichage) {
        var radiosVue = ddAffichage.querySelectorAll("input[type=radio]");
        Array.prototype.forEach.call(radiosVue, function (radio) {
            if (radio.checked) {
                vue = radio.value;
                var resumeVue = ddAffichage.querySelector(".actus-dd-resume");
                if (resumeVue) { resumeVue.textContent = LIBELLES_VUE[vue] || ""; }
                ddAffichage.querySelector(".actus-dd-toggle")
                    .classList.toggle("actif", vue !== VUE_DEFAUT);
            }
            radio.addEventListener("change", function () {
                if (!radio.checked) { return; }
                vue = radio.value;
                var resume = ddAffichage.querySelector(".actus-dd-resume");
                if (resume) { resume.textContent = LIBELLES_VUE[vue] || ""; }
                ddAffichage.querySelector(".actus-dd-toggle")
                    .classList.toggle("actif", vue !== VUE_DEFAUT);
                pageCourante = 0;
                rendre();
                menus.fermerTout();
            });
        });
    }

    /* Échap referme le panneau de détail, comme il referme un menu. */
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && detail && !detail.hidden) {
            fermerDetail();
        }
    });

    /* --- Démarrage -------------------------------------------------- */

    if (!urlDonnees) {
        erreur("Les agendas n'ont pas pu être chargés.");
        return;
    }

    if (calendrier) {
        calendrier.hidden = false;
        calendrier.appendChild(el("p", "agendas-attente", "Chargement des agendas…"));
    }
    if (grille) { grille.hidden = true; }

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
        ancresInitiales(visibles());
        rendre();
    }).catch(function () {
        erreur("Les agendas n'ont pas pu être chargés.");
    });
}());
