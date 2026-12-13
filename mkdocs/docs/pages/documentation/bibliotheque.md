---
title: Bibliothèque
description: "Les documents réunis par le Parlement : études, rapports, données, comptes rendus et déclarations, classés par dossier."
hide:
    - navigation
    - toc
---

<div id="biblio-app" class="actus biblio">
  <p class="actus-intro">Études, rapports, données, comptes rendus et déclarations : les documents que le comité de pilotage réunit dans son dossier partagé Zotero. Filtrez par dossier, par année ou par type, ou cherchez un titre.</p>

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
    <p class="actus-compteur"><span class="biblio-compteur-nb">—</span> <span class="biblio-compteur-mot">documents</span></p>
  </div>

  <div class="actus-grid" id="biblio-grille" aria-live="polite"></div>
  <p class="biblio-vide" hidden>Aucun document ne correspond à ces filtres.</p>
  <nav id="biblio-pagination" class="actus-pagination" aria-label="Pagination des documents"></nav>

  <details class="actus-info">
    <summary>D'où viennent ces documents ?</summary>
    <p>Cette bibliothèque reprend le dossier « Documentation partagée » de la bibliothèque Zotero du Parlement, tenue par le comité de pilotage. Chaque fiche garde son dossier d'origine, son type et son lien. Aucun fichier n'est copié sur ce site : les documents restent dans Zotero.</p>
  </details>
</div>
