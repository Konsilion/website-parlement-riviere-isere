---
title: Agendas
description: "Les agendas du Parlement : les rendez-vous du collectif et la veille territoriale de l'eau et des rivières, lus dans les calendriers partagés du nuage."
hide:
    - navigation
    - toc
---

<div id="agendas-app" class="actus agendas">
  <div class="actus-bar">
    <div class="actus-dd agendas-dd--agendas" id="agendas-dd-agendas">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="agendas-dd-agendas-menu">
        <span>Agendas</span>
        <span class="actus-dd-resume">Tous</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="agendas-dd-agendas-menu" hidden></div>
    </div>
    <div class="actus-dd agendas-dd--periode" id="agendas-dd-periode">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="agendas-dd-periode-menu">
        <span>Période</span>
        <span class="actus-dd-resume">À venir</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="agendas-dd-periode-menu" hidden>
        <label class="actus-dd-opt"><input type="radio" name="agendas-periode" value="avenir" checked><span>À venir</span></label>
        <label class="actus-dd-opt"><input type="radio" name="agendas-periode" value="passes"><span>Passés</span></label>
        <label class="actus-dd-opt"><input type="radio" name="agendas-periode" value="tout"><span>Tout</span></label>
      </div>
    </div>
    <div class="actus-dd actus-dd--affichage agendas-dd--affichage" id="agendas-dd-affichage">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="agendas-dd-affichage-menu">
        <span>Affichage</span>
        <span class="actus-dd-resume">Agenda liste</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="agendas-dd-affichage-menu" hidden>
        <label class="actus-dd-opt"><input type="radio" name="agendas-vue" value="mois"><span>Agenda mensuel</span></label>
        <label class="actus-dd-opt"><input type="radio" name="agendas-vue" value="semaine"><span>Agenda hebdomadaire</span></label>
        <label class="actus-dd-opt"><input type="radio" name="agendas-vue" value="liste" checked><span>Agenda liste</span></label>
        <label class="actus-dd-opt"><input type="radio" name="agendas-vue" value="grille"><span>Agenda grille</span></label>
      </div>
    </div>
    <nav id="agendas-pagination-haut" class="actus-pagination ksln-pagination--haut" aria-label="Pagination des agendas, haut de page"></nav>
    <p class="actus-compteur"><span class="agendas-compteur-nb">—</span> <span class="agendas-compteur-mot">événements à venir</span></p>
  </div>

  <div class="agendas-calendrier" id="agendas-calendrier"></div>
  <div class="actus-grid agendas-grid" id="agendas-grille" aria-live="polite"></div>
  <p class="actus-vide agendas-vide" hidden>Aucun événement ne correspond à ces filtres.</p>
  <nav id="agendas-pagination" class="actus-pagination" aria-label="Pagination des agendas"></nav>
  <section class="agendas-detail" id="agendas-detail" aria-live="polite" hidden></section>
</div>
