---
title: Bibliothèque
description: "Les documents réunis par le Parlement : études, rapports, données, comptes rendus et déclarations, classés par dossier."
hide:
    - navigation
    - toc
---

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
