/* Mode embarqué : l'URL porte ?embed=1 (iframe du site WordPress).
   On pose la classe sur <body> ; personnel.css masque alors l'en-tête,
   les onglets, la colonne de gauche et le pied de page pour ne laisser
   que le contenu de l'application. Sans le paramètre, rien ne change.

   La page annonce aussi sa hauteur au site qui la cadre (postMessage) :
   la page hôte ajuste la hauteur de l'iframe, ce qui supprime le double
   défilement (page + iframe). Sans écouteur en face, rien ne se passe. */
(function () {
    var embarque = false;
    try {
        embarque = new URLSearchParams(window.location.search).has("embed");
        if (embarque) {
            document.body.classList.add("ksln-embed");
        }
    } catch (e) {
        /* navigateur sans URLSearchParams : on ne fait rien */
    }
    if (!embarque || window.parent === window) {
        return;
    }

    var derniere = 0;
    function annoncer() {
        var h = Math.max(
            document.body ? document.body.scrollHeight : 0,
            document.documentElement ? document.documentElement.scrollHeight : 0
        );
        if (h > 0 && Math.abs(h - derniere) >= 8) {
            derniere = h;
            window.parent.postMessage({ type: "ksln-embed-height", height: h }, "*");
        }
    }

    window.addEventListener("load", annoncer);
    window.addEventListener("resize", annoncer);
    document.addEventListener("DOMContentLoaded", annoncer);
    if (window.ResizeObserver && document.body) {
        new ResizeObserver(annoncer).observe(document.body);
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
