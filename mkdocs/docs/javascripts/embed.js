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

       On mesure le bas du bloc .md-content, qui PORTE l'article, et non plus
       celui de ses enfants. Une marge basse d'application (`.actus`,
       margin-bottom 40px) sort souvent de l'article par fusion des marges :
       elle n'apparaît plus sur lui mais sur ce bloc-là. Défaut mesuré le
       22/12/2026 : l'iframe de la Bibliothèque recevait 2 383 px pour un
       contenu de 2 423 px, soit une barre de défilement interne de 32 px.
       .md-content ne s'étire pas quand le cadre est plus grand que le contenu
       (mesuré dans un cadre forcé à 4 000 px : il reste à 2 423 px), ce qui
       n'est pas le cas de .md-main ni de body. */
    function hauteur() {
        var zone = document.querySelector(".md-content__inner");
        if (!zone) {
            return 0;
        }
        var bloc = zone.closest(".md-content") || zone;
        var bas = bloc.getBoundingClientRect().bottom;
        if (bas <= 0) {
            return 0;
        }
        return Math.ceil(bas + window.pageYOffset);
    }

    var derniere = 0;
    function annoncer() {
        var h = hauteur();
        if (h < 300) {
            return;
        }
        /* Deux raisons d'annoncer :
           - la hauteur du contenu a change ;
           - le cadre est plus COURT que son contenu (h > innerHeight), meme a
             contenu inchange. Ce cas arrive quand un tiers impose une hauteur
             trop petite a l'iframe : deux onglets qui se renvoient leurs
             messages (page Actualites, 22/12/2026) ou une page hote qui garde
             une ancienne valeur. Sans ce rattrapage, l'iframe restait bloque
             sur la mauvaise hauteur et affichait une barre de defilement
             interne. La page hote pose hauteur + 8 px, donc innerHeight vaut
             au moins h : pas de renvoi inutile quand tout est juste. */
        if (Math.abs(h - derniere) >= 4 || h > window.innerHeight + 1) {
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
