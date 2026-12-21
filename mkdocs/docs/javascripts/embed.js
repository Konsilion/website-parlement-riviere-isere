/* Mode embarqué : l'URL porte ?embed=1 (iframe du site WordPress).
   On pose la classe sur <html> ET sur <body> ; personnel.css masque alors
   l'en-tête, les onglets, la colonne de gauche et le pied de page pour ne
   laisser que le contenu de l'application. Sans le paramètre, rien ne change.

   ATTENTION : ce fichier est chargé en fin de <body>, donc APRÈS le premier
   affichage. La classe qui supprime l'en-tête doit être posée plus tôt, par
   le script en ligne du <head> (overrides/main.html) : sinon le visiteur voit
   les bandeaux du site apparaître puis disparaître au chargement du cadre.
   La pose ici n'est qu'un filet (page dont le <head> aurait été personnalisé).

   Le bouton « Flux RSS » vit sur la ligne du titre (h1) sur le site : dans
   l'iframe le titre est masqué, et le bouton tombait hors du cadre (mesuré à
   y = -39 px). On le range donc dans la barre de filtres, juste après le
   compteur des résultats (demande CEO 13/12/2026). C'est le même lien qui
   change de place : aucune copie, aucun doublon à l'écran.

   La page annonce aussi sa hauteur au site qui la cadre (postMessage) :
   la page hôte ajuste la hauteur de l'iframe, ce qui supprime le double
   défilement (page + iframe). Sans écouteur en face, rien ne se passe. */
(function () {
    var embarque = false;
    try {
        embarque = new URLSearchParams(window.location.search).has("embed");
        if (embarque) {
            document.documentElement.classList.add("ksln-embed");
            if (document.body) {
                document.body.classList.add("ksln-embed");
            }
        }
    } catch (e) {
        /* navigateur sans URLSearchParams : on ne fait rien */
    }

    /* Ranger le bouton « Flux RSS » à droite du compteur. Fait AVANT le test
       du cadre, pour qu'un ?embed=1 ouvert directement se voie aussi. */
    function rangerBoutonRss() {
        var bouton = document.querySelector(".actus-rss");
        var barre = document.querySelector(".actus-bar");
        if (!bouton || !barre || barre.contains(bouton)) {
            return;
        }
        var compteur = barre.querySelector(".actus-compteur");
        if (compteur) {
            compteur.parentNode.insertBefore(bouton, compteur.nextSibling);
        } else {
            barre.appendChild(bouton);
        }
    }

    if (embarque) {
        rangerBoutonRss();
    }

    if (!embarque || window.parent === window) {
        return;
    }

    /* Hauteur du CONTENU, jamais celle du document.
       Dans une iframe déjà plus haute que son contenu, documentElement
       .scrollHeight renvoie la hauteur de l'iframe elle-même : la valeur ne
       peut plus diminuer, et le cadre garde un grand blanc après le dernier
       élément (le visiteur défile dans du vide avant le pied de page).
       On mesure donc le bas du dernier élément affiché, plus les marges
       basses du conteneur. */
    function hauteur() {
        var zone = document.querySelector(".md-content__inner");
        if (!zone) {
            return 0;
        }
        var bas = 0;
        var enfants = zone.children;
        for (var i = 0; i < enfants.length; i++) {
            var enfant = enfants[i];
            if (!enfant.getClientRects().length) {
                continue;
            }
            var rect = enfant.getBoundingClientRect();
            if (rect.height > 0 && rect.bottom > bas) {
                bas = rect.bottom;
            }
        }
        if (!bas) {
            return 0;
        }
        var style = window.getComputedStyle(zone);
        bas += (parseFloat(style.paddingBottom) || 0) + (parseFloat(style.marginBottom) || 0);
        return Math.ceil(bas + window.pageYOffset);
    }

    var derniere = 0;
    function annoncer() {
        var h = hauteur();
        if (h >= 300 && Math.abs(h - derniere) >= 4) {
            derniere = h;
            window.parent.postMessage({ type: "ksln-embed-height", height: h }, "*");
        }
    }

    window.addEventListener("load", annoncer);
    window.addEventListener("resize", annoncer);
    document.addEventListener("DOMContentLoaded", annoncer);
    if (window.ResizeObserver && document.body) {
        new ResizeObserver(annoncer).observe(document.body);
        var zone = document.querySelector(".md-content__inner");
        if (zone) {
            new ResizeObserver(annoncer).observe(zone);
        }
    }
    /* filet : images et cartes qui arrivent après le chargement */
    var essais = 0;
    var minuteur = setInterval(function () {
        annoncer();
        if (++essais > 40) {
            clearInterval(minuteur);
        }
    }, 500);
})();
