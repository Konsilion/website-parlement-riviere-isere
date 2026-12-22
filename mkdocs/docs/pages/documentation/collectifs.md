---
title: Annuaire
description: "L'annuaire du Parlement : les autres collectifs de rivières et de fleuves, et les membres du comité de pilotage, lus dans les carnets d'adresses du nuage."
hide:
    - navigation
    - toc
---

<div id="collectifs-app" class="actus collectifs">
  <div class="actus-bar">
    <div class="collectifs-champ">
      <input type="search" id="collectifs-recherche" class="collectifs-recherche" placeholder="Nom, rivière, mot-clé…" autocomplete="off" aria-label="Rechercher dans l'annuaire">
    </div>
    <div class="actus-dd collectifs-dd--carnets" id="collectifs-dd-carnets">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="collectifs-dd-carnets-menu">
        <span>Carnets d'adresse</span>
        <span class="actus-dd-resume">Tous</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="collectifs-dd-carnets-menu" hidden></div>
    </div>
    <nav id="collectifs-pagination-haut" class="actus-pagination ksln-pagination--haut" aria-label="Pagination de l'annuaire, haut de page"></nav>
    <p class="actus-compteur"><span class="collectifs-compteur-nb">—</span> <span class="collectifs-compteur-mot">fiches</span></p>
  </div>

  <div class="actus-grid collectifs-grid" id="collectifs-grille" aria-live="polite"></div>
  <p class="actus-vide collectifs-vide" hidden>Aucune fiche ne correspond à ces filtres.</p>
  <nav id="collectifs-pagination" class="actus-pagination" aria-label="Pagination de l'annuaire"></nav>
</div>
