---
title: Bibliothèque Plus
description: "Bibliothèque Plus : consulter et modifier la bibliothèque Zotero du Parlement et votre bibliothèque personnelle, collections, items, recherche et journal d'activité."
hide:
    - navigation
    - toc
---

<div class="biblio-plus-marque">
  <img class="biblio-plus-logo" src="/media/zotero-logo.svg" alt="Zotero" width="108" height="32">
</div>

<div id="biblio-plus-app" class="actus biblio-plus">
  <div id="biblio-plus-erreur" class="biblio-plus-erreur" role="alert" hidden></div>
  <div id="biblio-plus-chargement" class="biblio-plus-chargement" role="status" aria-live="polite" hidden>Chargement...</div>

  <section id="biblio-plus-connexion" class="biblio-plus-connexion">
    <h3 class="biblio-plus-connexion-titre">Connexion</h3>
    <p>Connectez-vous avec votre compte du Parlement pour consulter la bibliothèque. Pour modifier les fiches, une connexion Zotero est ensuite demandée.</p>
    <button type="button" id="biblio-plus-login" class="biblio-plus-btn biblio-plus-btn--principal">Se connecter avec le compte du Parlement</button>
    <p id="biblio-plus-connexion-message" class="biblio-plus-message" hidden></p>
    <p id="biblio-plus-repli" class="biblio-plus-repli" hidden><a id="biblio-plus-repli-lien" target="_blank">Ouvrir la fenêtre de connexion</a></p>
  </section>

  <section id="biblio-plus-tableau-de-bord" hidden>
    <div class="actus-bar biblio-plus-barre">
      <div class="biblio-plus-barre-gauche">
        <label class="biblio-plus-lib-label" for="biblio-plus-lib">Bibliothèque</label>
        <select id="biblio-plus-lib" class="biblio-plus-select" aria-label="Bibliothèque"></select>
        <!-- Onglets Bibliothèque/Activité masqués pour le moment (demande CEO, 19/12/2026) : le HTML reste en place, seul l'affichage est coupé. -->
        <nav class="biblio-plus-onglets" aria-label="Onglets" hidden>
          <button type="button" id="biblio-plus-onglet-biblio" class="biblio-plus-onglet actif">Bibliothèque</button>
          <button type="button" id="biblio-plus-onglet-activite" class="biblio-plus-onglet">Activité</button>
        </nav>
      </div>
      <div class="biblio-plus-barre-droite">
        <span id="biblio-plus-utilisateur" class="biblio-plus-utilisateur"></span>
        <button type="button" id="biblio-plus-zotero" class="biblio-plus-btn biblio-plus-btn--principal" hidden>Se connecter avec Zotero pour modifier</button>
        <a class="biblio-plus-lien" href="https://www.zotero.org/settings/keys" target="_blank" rel="noopener">Gérer mes clés Zotero</a>
        <button type="button" id="biblio-plus-deconnexion" class="biblio-plus-btn">Se déconnecter</button>
      </div>
    </div>
    <p id="biblio-plus-lecture" class="biblio-plus-message" hidden>Consultation seule : connectez-vous une fois avec Zotero pour relier votre compte. Ensuite, votre connexion au Parlement ouvrira directement la modification.</p>

    <div id="biblio-plus-vue-biblio" class="biblio-plus-corps">
      <aside class="biblio-plus-cote">
        <div class="biblio-plus-cote-actions">
          <button type="button" id="biblio-plus-nouvelle-collection" class="biblio-plus-btn">Nouvelle collection</button>
          <button type="button" id="biblio-plus-renommer-collection" class="biblio-plus-btn" hidden>Renommer</button>
        </div>
        <div id="biblio-plus-collection-form" class="biblio-plus-collection-form" hidden></div>
        <p id="biblio-plus-collections-message" class="biblio-plus-message" hidden></p>
        <nav id="biblio-plus-collections" class="biblio-plus-collections" aria-label="Collections"></nav>
        <div class="biblio-plus-filtre-tags">
          <label class="biblio-plus-lib-label" for="biblio-plus-tag">Tag</label>
          <select id="biblio-plus-tag" class="biblio-plus-select" aria-label="Filtrer par tag"></select>
        </div>
      </aside>

      <main class="biblio-plus-principal">
        <div class="biblio-plus-barre-items">
          <button type="button" id="biblio-plus-ajouter-item" class="biblio-plus-btn biblio-plus-btn--principal">Ajouter un item</button>
          <div class="biblio-plus-champ">
            <input type="search" id="biblio-plus-recherche" class="biblio-plus-recherche" placeholder="Rechercher un titre, un auteur..." autocomplete="off" aria-label="Rechercher un item">
          </div>
          <p id="biblio-plus-compteur" class="actus-compteur">0 items</p>
        </div>
        <div id="biblio-plus-items" class="actus-grid biblio-plus-items" aria-live="polite"></div>
        <p id="biblio-plus-items-vide" class="actus-vide" hidden>Aucun item ne correspond à cette recherche.</p>
        <nav id="biblio-plus-pagination" class="actus-pagination" aria-label="Pagination des items"></nav>
      </main>
    </div>

    <section id="biblio-plus-detail" class="biblio-plus-detail ksln-popup" aria-live="polite" hidden></section>
    <section id="biblio-plus-creation" class="biblio-plus-creation" aria-live="polite" hidden></section>
    <section id="biblio-plus-activite" class="biblio-plus-activite" aria-live="polite" hidden></section>
  </section>
</div>
