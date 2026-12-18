---
title: Bibliothèque Plus
description: "Bibliothèque Plus : consulter et modifier la bibliothèque Zotero du Parlement et votre bibliothèque personnelle, collections, items, recherche et journal d'activité."
hide:
    - navigation
    - toc
---

<div id="biblio-plus-app" class="actus biblio-plus">
  <div class="biblio-plus-tete">
    <h2 class="biblio-plus-titre">Bibliothèque Plus</h2>
    <p class="biblio-plus-intro">Consultez et modifiez la bibliothèque Zotero du Parlement et votre bibliothèque personnelle. Classez les documents par collection, recherchez un item et suivez les dernières actions.</p>
  </div>

  <div id="biblio-plus-erreur" class="biblio-plus-erreur" role="alert" hidden></div>
  <div id="biblio-plus-chargement" class="biblio-plus-chargement" role="status" aria-live="polite" hidden>Chargement...</div>

  <section id="biblio-plus-connexion" class="biblio-plus-connexion">
    <h3 class="biblio-plus-connexion-titre">Connexion</h3>
    <p>Connectez-vous avec votre compte Zotero. Aucun mot de passe n'est demandé ici. L'accès est réservé aux membres du groupe du Parlement.</p>
    <button type="button" id="biblio-plus-login" class="biblio-plus-btn biblio-plus-btn--principal">Se connecter avec Zotero</button>
    <p id="biblio-plus-connexion-message" class="biblio-plus-message" hidden></p>
    <p id="biblio-plus-repli" class="biblio-plus-repli" hidden><a id="biblio-plus-repli-lien" target="_blank">Ouvrir la fenêtre de connexion</a></p>
  </section>

  <section id="biblio-plus-tableau-de-bord" hidden>
    <div class="actus-bar biblio-plus-barre">
      <label class="biblio-plus-lib-label" for="biblio-plus-lib">Bibliothèque</label>
      <select id="biblio-plus-lib" class="biblio-plus-select" aria-label="Bibliothèque"></select>
      <span id="biblio-plus-utilisateur" class="biblio-plus-utilisateur"></span>
      <nav class="biblio-plus-onglets" aria-label="Onglets">
        <button type="button" id="biblio-plus-onglet-biblio" class="biblio-plus-onglet actif">Bibliothèque</button>
        <button type="button" id="biblio-plus-onglet-activite" class="biblio-plus-onglet">Activité</button>
      </nav>
      <a class="biblio-plus-lien" href="https://www.zotero.org/settings/keys" target="_blank" rel="noopener">Gérer mes clés Zotero</a>
      <button type="button" id="biblio-plus-deconnexion" class="biblio-plus-btn">Se déconnecter</button>
    </div>

    <div id="biblio-plus-vue-biblio" class="biblio-plus-corps">
      <aside class="biblio-plus-cote">
        <div class="biblio-plus-cote-actions">
          <button type="button" id="biblio-plus-nouvelle-collection" class="biblio-plus-btn">Nouvelle collection</button>
          <button type="button" id="biblio-plus-renommer-collection" class="biblio-plus-btn" hidden>Renommer</button>
        </div>
        <div id="biblio-plus-collection-form" class="biblio-plus-collection-form" hidden></div>
        <p id="biblio-plus-collections-message" class="biblio-plus-message" hidden></p>
        <nav id="biblio-plus-collections" class="biblio-plus-collections" aria-label="Collections"></nav>
      </aside>

      <main class="biblio-plus-principal">
        <div class="biblio-plus-barre-items">
          <p id="biblio-plus-compteur" class="actus-compteur">0 items</p>
          <div class="biblio-plus-champ">
            <input type="search" id="biblio-plus-recherche" class="biblio-plus-recherche" placeholder="Rechercher un titre, un auteur..." autocomplete="off" aria-label="Rechercher un item">
          </div>
          <button type="button" id="biblio-plus-ajouter-item" class="biblio-plus-btn biblio-plus-btn--principal">Ajouter un item</button>
        </div>
        <div id="biblio-plus-items" class="actus-grid biblio-plus-items" aria-live="polite"></div>
        <p id="biblio-plus-items-vide" class="actus-vide" hidden>Aucun item ne correspond à cette recherche.</p>
        <nav id="biblio-plus-pagination" class="biblio-plus-pagination" aria-label="Pagination des items">
          <button type="button" id="biblio-plus-prec" class="biblio-plus-btn">Précédent</button>
          <span id="biblio-plus-page" class="biblio-plus-page">Page 1</span>
          <button type="button" id="biblio-plus-suiv" class="biblio-plus-btn">Suivant</button>
        </nav>
      </main>

      <section id="biblio-plus-detail" class="biblio-plus-detail" aria-live="polite" hidden></section>
    </div>

    <section id="biblio-plus-creation" class="biblio-plus-creation" aria-live="polite" hidden></section>
    <section id="biblio-plus-activite" class="biblio-plus-activite" aria-live="polite" hidden></section>
  </section>
</div>
