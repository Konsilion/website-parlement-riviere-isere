---
title: Bibliothèque
description: "Les documents réunis par le Parlement : études, rapports, données, comptes rendus et déclarations, classés par dossier."
hide:
    - navigation
    - toc
---

<div id="biblio-bascule" class="biblio-bascule" hidden>
  <span class="biblio-bascule-label" id="biblio-bascule-label">Afficher la vue :</span>
  <div class="biblio-bascule-groupe" role="group" aria-labelledby="biblio-bascule-label" data-vue="public">
    <span class="biblio-bascule-curseur" aria-hidden="true"></span>
    <button type="button" class="biblio-bascule-btn actif" data-vue="public" aria-pressed="true">Public</button>
    <button type="button" class="biblio-bascule-btn" data-vue="privee" aria-pressed="false">Privée</button>
  </div>
  <!-- Menu des collections de niveau 1 : vue privée seule, masqué ici et
       piloté par afficherVue() / afficherVuePublique(). -->
  <select id="biblio-plus-niveau1" class="biblio-select biblio-plus-bascule-select" aria-label="Collection" hidden></select>
</div>

<div id="biblio-app" class="actus biblio-app">
  <div class="biblio-corps">
    <aside class="biblio-cote" id="biblio-cote-publique">
      <nav id="biblio-dossiers" class="biblio-collections" aria-label="Dossiers"></nav>
      <div class="biblio-filtres">
        <div class="biblio-filtre">
          <label class="biblio-lib-label" for="biblio-annee">Année</label>
          <select id="biblio-annee" class="biblio-select" aria-label="Filtrer par année"></select>
        </div>
        <div class="biblio-filtre">
          <label class="biblio-lib-label" for="biblio-type">Type</label>
          <select id="biblio-type" class="biblio-select" aria-label="Filtrer par type"></select>
        </div>
        <div class="biblio-filtre">
          <label class="biblio-lib-label" for="biblio-tag">Tag</label>
          <select id="biblio-tag" class="biblio-select" aria-label="Filtrer par tag"></select>
        </div>
      </div>
    </aside>
    <main class="biblio-principal">
      <div class="actus-bar biblio-barre-items">
        <div class="biblio-champ">
          <input type="search" id="biblio-recherche" class="biblio-recherche" placeholder="Titre, auteur, mot-clé…" autocomplete="off" aria-label="Rechercher un document">
        </div>
        <nav id="biblio-pagination-haut" class="actus-pagination ksln-pagination--haut" aria-label="Pagination des documents, haut de page"></nav>
        <p class="actus-compteur"><span class="biblio-compteur-nb">—</span> <span class="biblio-compteur-mot">documents</span></p>
      </div>
      <div class="actus-grid biblio-items" id="biblio-grille" aria-live="polite"></div>
      <p class="biblio-vide" hidden>Aucun document ne correspond à ces filtres.</p>
      <nav id="biblio-pagination" class="actus-pagination" aria-label="Pagination des documents"></nav>
    </main>
  </div>
</div>

<div id="biblio-plus-app" class="actus biblio-app" hidden>
  <div id="biblio-plus-erreur" class="biblio-plus-erreur" role="alert" hidden></div>
  <div id="biblio-plus-chargement" class="biblio-plus-chargement" role="status" aria-live="polite" hidden>
    <div class="biblio-plus-chargement-boite ksln-popup">
      <span class="biblio-plus-rond" aria-hidden="true"></span>
      <span>Chargement...</span>
    </div>
  </div>

  <section id="biblio-plus-tableau-de-bord" hidden>
    <!-- Le choix de la bibliothèque (#biblio-plus-lib) vit dans #biblio-pied, en bas.
         Cette barre ne sert plus qu'au bouton Zotero de la consultation seule :
         elle reste masquée (attribut hidden, pilotée par appliquerMode) tant que
         ce bouton n'est pas affiché. Demande CEO 23/12/2026. -->
    <div class="actus-bar biblio-plus-barre" id="biblio-plus-barre" hidden>
      <div class="biblio-plus-barre-gauche">
        <!-- Onglets Bibliothèque/Activité masqués pour le moment (demande CEO, 19/12/2026) : le HTML reste en place, seul l'affichage est coupé. -->
        <nav class="biblio-plus-onglets" aria-label="Onglets" hidden>
          <button type="button" id="biblio-plus-onglet-biblio" class="biblio-plus-onglet actif">Bibliothèque</button>
          <button type="button" id="biblio-plus-onglet-activite" class="biblio-plus-onglet">Activité</button>
        </nav>
      </div>
      <div class="biblio-plus-barre-droite">
        <button type="button" id="biblio-plus-zotero" class="biblio-plus-btn biblio-plus-btn--principal" hidden>Se connecter avec Zotero pour modifier</button>
      </div>
    </div>
    <p id="biblio-plus-message-connexion" class="biblio-plus-message" role="status" hidden></p>
    <p id="biblio-plus-repli" class="biblio-plus-repli" hidden><a id="biblio-plus-repli-lien" target="_blank">Ouvrir la fenêtre de connexion</a></p>
    <p id="biblio-plus-lecture" class="biblio-plus-message" hidden>Consultation seule : connectez-vous une fois avec Zotero pour relier votre compte. Ensuite, votre connexion au Parlement ouvrira directement la modification.</p>
    <p id="biblio-plus-zotero-aide" class="biblio-plus-message" hidden>Sur la page Zotero, cochez uniquement le groupe Parlement de la rivière Isère en lecture et écriture, puis acceptez. Votre bibliothèque personnelle n'est pas demandée.</p>

    <div id="biblio-plus-vue-biblio" class="biblio-corps">
      <aside class="biblio-cote">
        <div class="biblio-cote-actions">
          <button type="button" id="biblio-plus-nouvelle-collection" class="biblio-plus-btn">Nouvelle collection</button>
          <button type="button" id="biblio-plus-renommer-collection" class="biblio-plus-btn" hidden>Renommer</button>
        </div>
        <div id="biblio-plus-collection-form" class="biblio-plus-collection-form" hidden></div>
        <p id="biblio-plus-collections-message" class="biblio-plus-message" hidden></p>
        <nav id="biblio-plus-collections" class="biblio-collections" aria-label="Collections"></nav>
        <div class="biblio-filtres">
          <div class="biblio-filtre">
            <label class="biblio-lib-label" for="biblio-plus-annee">Année</label>
            <select id="biblio-plus-annee" class="biblio-select" aria-label="Filtrer par année"></select>
          </div>
          <div class="biblio-filtre">
            <label class="biblio-lib-label" for="biblio-plus-type">Type</label>
            <select id="biblio-plus-type" class="biblio-select" aria-label="Filtrer par type"></select>
          </div>
          <div class="biblio-filtre">
            <label class="biblio-lib-label" for="biblio-plus-tag">Tag</label>
            <select id="biblio-plus-tag" class="biblio-select" aria-label="Filtrer par tag"></select>
          </div>
        </div>
      </aside>

      <main class="biblio-principal">
        <div class="biblio-barre-items">
          <button type="button" id="biblio-plus-ajouter-item" class="biblio-plus-btn biblio-plus-btn--principal">Ajouter un item</button>
          <div class="biblio-champ">
            <input type="search" id="biblio-plus-recherche" class="biblio-recherche" placeholder="Rechercher un titre, un auteur..." autocomplete="off" aria-label="Rechercher un item">
          </div>
          <nav id="biblio-plus-pagination-haut" class="actus-pagination ksln-pagination--haut" aria-label="Pagination des items, haut de page"></nav>
          <p id="biblio-plus-compteur" class="actus-compteur">0 items</p>
        </div>
        <div id="biblio-plus-items" class="actus-grid biblio-items" aria-live="polite"></div>
        <p id="biblio-plus-items-vide" class="actus-vide" hidden>Aucun item ne correspond à cette recherche.</p>
        <nav id="biblio-plus-pagination" class="actus-pagination" aria-label="Pagination des items"></nav>
      </main>
    </div>

    <section id="biblio-plus-detail" class="biblio-plus-detail ksln-popup" aria-live="polite" hidden></section>
    <section id="biblio-plus-creation" class="biblio-plus-creation" aria-live="polite" hidden></section>
    <section id="biblio-plus-activite" class="biblio-plus-activite" aria-live="polite" hidden></section>
  </section>
</div>

<div id="biblio-pied" class="biblio-pied" hidden>
  <select id="biblio-plus-lib" class="biblio-select biblio-pied-select" aria-label="Bibliothèque" hidden></select>
  <span class="biblio-pied-ident">Connecté : <span id="biblio-pied-nom" class="biblio-pied-nom"></span></span>
  <a class="biblio-pied-lien" href="https://www.zotero.org/settings/keys" target="_blank" rel="noopener">Gérer mes clés Zotero</a>
  <img class="biblio-pied-logo" src="/media/zotero-logo.svg" alt="Zotero" width="54" height="16">
</div>
