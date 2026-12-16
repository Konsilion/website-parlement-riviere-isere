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
    <p class="actus-compteur"><span class="agendas-compteur-nb">—</span> <span class="agendas-compteur-mot">événements à venir</span></p>
  </div>

  <div class="actus-grid agendas-grid" id="agendas-grille" aria-live="polite"></div>
  <p class="actus-vide agendas-vide" hidden>Aucun événement ne correspond à ces filtres.</p>
  <nav id="agendas-pagination" class="actus-pagination" aria-label="Pagination des agendas"></nav>

  <details class="actus-info">
    <summary>D'où viennent ces agendas</summary>
    <p>Les deux agendas sont tenus par les membres du Parlement dans le nuage du collectif, dans l'application Agenda. Cette page les recopie telle quelle, <strong>une fois par quart d'heure</strong> : un événement ajouté dans le nuage paraît ici au bout de quelques minutes.</p>
    <p>Les événements récurrents (tous les mois, chaque mardi…) sont dépliés : chaque date apparaît séparément. Un événement annulé dans le nuage disparaît de cette page.</p>
    <p>Les agendas contiennent aussi des notes de travail. Seuls le titre, la date, le lieu, la description et le lien d'un événement sont publiés ici, et les messages recopiés par erreur (adresses, formules de politesse) sont retirés automatiquement.</p>
  </details>
</div>
