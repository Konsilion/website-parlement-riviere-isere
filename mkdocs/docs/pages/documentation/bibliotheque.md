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
</div>

<div id="biblio-app" class="actus biblio">
  <div class="actus-bar">
    <div class="biblio-champ">
      <input type="search" id="biblio-recherche" class="biblio-recherche" placeholder="Titre, auteur, mot-clé…" autocomplete="off" aria-label="Rechercher un document">
    </div>
    <div class="actus-dd biblio-dd--dossiers">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="biblio-dd-dossiers">
        <span>Dossier</span>
        <span class="actus-dd-resume">Tous</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="biblio-dd-dossiers" hidden></div>
    </div>
    <div class="actus-dd biblio-dd--annee">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="biblio-dd-annees">
        <span>Année</span>
        <span class="actus-dd-resume">Toutes</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="biblio-dd-annees" hidden></div>
    </div>
    <div class="actus-dd biblio-dd--type">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="biblio-dd-types">
        <span>Type</span>
        <span class="actus-dd-resume">Tous</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="biblio-dd-types" hidden></div>
    </div>
    <div class="actus-dd biblio-dd--affichage">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="biblio-dd-affichage">
        <span>Affichage</span>
        <span class="actus-dd-resume">non lus</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="biblio-dd-affichage" hidden>
        <label class="actus-dd-opt"><input type="checkbox" class="actus-masque-lus" data-mode="seuls"><span>Afficher les lus</span></label>
        <label class="actus-dd-opt actus-masque--afficher" hidden><input type="checkbox" class="actus-afficher-masquees"><span>Afficher les masquées</span></label>
      </div>
    </div>
    <nav id="biblio-pagination-haut" class="actus-pagination ksln-pagination--haut" aria-label="Pagination des documents, haut de page"></nav>
    <p class="actus-compteur"><span class="biblio-compteur-nb">—</span> <span class="biblio-compteur-mot">documents</span><span class="actus-compteur-non-lus" hidden> · <span class="biblio-non-lus-nb">0</span> <span class="biblio-non-lus-mot">non lus</span></span></p>
  </div>

  <div class="actus-grid" id="biblio-grille" aria-live="polite"></div>
  <p class="biblio-vide" hidden>Aucun document ne correspond à ces filtres.</p>
  <nav id="biblio-pagination" class="actus-pagination" aria-label="Pagination des documents"></nav>

  <details class="actus-info">
    <summary>Gérer votre profil de lecture</summary>
    <p>Vos réglages (documents lus, cartes masquées, affichage choisi) sont enregistrés dans votre navigateur, sur cet appareil. Rien n'est envoyé au Parlement.</p>
    <p>Ils ne suivent pas d'un appareil à l'autre : un autre navigateur, un autre ordinateur ou un autre téléphone a ses propres réglages. Et si vous effacez les données de votre navigateur, ils s'effacent aussi.</p>
  </details>
</div>

<div id="biblio-plus-app" class="actus biblio-plus" hidden>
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
          <nav id="biblio-plus-pagination-haut" class="actus-pagination ksln-pagination--haut" aria-label="Pagination des items, haut de page"></nav>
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

<div id="biblio-pied" class="biblio-pied" hidden>
  <select id="biblio-plus-lib" class="biblio-plus-select biblio-pied-select" aria-label="Bibliothèque" hidden></select>
  <span class="biblio-pied-ident">Connecté : <span id="biblio-pied-nom" class="biblio-pied-nom"></span></span>
  <a class="biblio-pied-lien" href="https://www.zotero.org/settings/keys" target="_blank" rel="noopener">Gérer mes clés Zotero</a>
  <img class="biblio-pied-logo" src="/media/zotero-logo.svg" alt="Zotero" width="54" height="16">
</div>
