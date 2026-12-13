/* Mode embarqué : l'URL porte ?embed=1 (iframe du site WordPress).
   On pose la classe sur <body> ; personnel.css masque alors l'en-tête,
   les onglets, la colonne de gauche et le pied de page pour ne laisser
   que le contenu de l'application. Sans le paramètre, rien ne change. */
(function () {
    try {
        if (new URLSearchParams(window.location.search).has("embed")) {
            document.body.classList.add("ksln-embed");
        }
    } catch (e) {
        /* navigateur sans URLSearchParams : on ne fait rien */
    }
})();
