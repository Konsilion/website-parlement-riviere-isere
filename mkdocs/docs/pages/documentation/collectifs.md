---
title: Autres collectifs
description: "L'annuaire des autres collectifs de rivières et de fleuves : une fiche par collectif, avec sa présentation, son site, ses articles et son contact."
hide:
    - navigation
    - toc
---

<div id="collectifs-app" class="actus collectifs">
  <div class="actus-bar">
    <div class="collectifs-champ">
      <input type="search" id="collectifs-recherche" class="collectifs-recherche" placeholder="Nom, rivière, mot-clé…" autocomplete="off" aria-label="Rechercher un collectif">
    </div>
    <div class="actus-dd collectifs-dd--lettre">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="collectifs-dd-lettres">
        <span>Lettre</span>
        <span class="actus-dd-resume">Toutes</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="collectifs-dd-lettres" hidden></div>
    </div>
    <p class="actus-compteur"><span class="collectifs-compteur-nb">—</span> <span class="collectifs-compteur-mot">collectifs</span></p>
  </div>

  <div class="actus-grid collectifs-grid" id="collectifs-grille" aria-live="polite"></div>
  <p class="actus-vide collectifs-vide" hidden>Aucun collectif ne correspond à ces filtres.</p>
  <nav id="collectifs-pagination" class="actus-pagination" aria-label="Pagination des collectifs"></nav>

  <details class="actus-info">
    <summary>D'où vient cette liste ?</summary>
    <p>Elle est reprise du carnet de contacts partagé du Parlement, sur son nuage : chaque fiche y est tenue à jour par les personnes et les collectifs qui y figurent.</p>
    <p>Chacun peut donc compléter sa fiche dans le nuage — présentation, site, article, adresse de contact — et la page suit à la mise à jour suivante.</p>
  </details>
</div>
