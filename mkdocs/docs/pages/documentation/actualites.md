---
title: Actualités
description: Les actualités de l'eau, des rivières et du territoire, rassemblées depuis les flux suivis par le Parlement.
hide:
    - navigation
    - toc
---

<div id="actus-app" class="actus">
  <div class="actus-tete">
    <a class="actus-rss" href="https://parlement-isere.org/flux/parlement.xml" target="_blank" rel="noopener" aria-label="S'abonner au flux RSS des actualités du Parlement" title="S'abonner au flux RSS des actualités du Parlement">
      <svg class="actus-rss-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="5.5" cy="18.5" r="2" fill="currentColor"/></svg>
      <span>Flux RSS</span>
    </a>
  </div>

  <div class="actus-bar">
    <div class="actus-dd actus-dd--sources">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="actus-dd-menu">
        <span>Sources</span>
        <span class="actus-dd-resume">Toutes</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="actus-dd-menu" hidden>
        <button type="button" class="actus-dd-all">Tout afficher</button>
        <p class="actus-dd-groupe">Parlement de la rivière Isère</p>
        <label class="actus-dd-opt"><input type="checkbox" value="Parlement de la rivière Isère" checked><span>Parlement de la rivière Isère</span></label>
        <p class="actus-dd-groupe">Établissements publics</p>
        <label class="actus-dd-opt"><input type="checkbox" value="Agence de l&#x27;eau Rhône Méditerranée Corse" checked><span>Agence de l'eau Rhône Méditerranée Corse</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="EPTB Isère" checked><span>EPTB Isère</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Parc naturel régional du Vercors" checked><span>Parc naturel régional du Vercors</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="SYMBHI (Isère et Drac)" checked><span>SYMBHI (Isère et Drac)</span></label>
        <p class="actus-dd-groupe">Collectivités</p>
        <label class="actus-dd-opt"><input type="checkbox" value="Arlysère" checked><span>Arlysère</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC Bièvre Est" checked><span>CC Bièvre Est</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC de l&#x27;Oisans" checked><span>CC de l'Oisans</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC de la Matheysine" checked><span>CC de la Matheysine</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC du Massif du Vercors" checked><span>CC du Massif du Vercors</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Communauté du Pays Voironnais" checked><span>Communauté du Pays Voironnais</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Département de l&#x27;Isère" checked><span>Département de l'Isère</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Grenoble-Alpes Métropole" checked><span>Grenoble-Alpes Métropole</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Saint-Marcellin Vercors Isère Communauté" checked><span>Saint-Marcellin Vercors Isère Communauté</span></label>
        <p class="actus-dd-groupe">Médias</p>
        <label class="actus-dd-opt"><input type="checkbox" value="Le Dauphiné Libéré" checked><span>Le Dauphiné Libéré</span></label>
        <p class="actus-dd-groupe">Associations</p>
        <label class="actus-dd-opt"><input type="checkbox" value="FNE Isère" checked><span>FNE Isère</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="FNE Savoie" checked><span>FNE Savoie</span></label>
      </div>
    </div>
    <div class="actus-dd actus-dd--date">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="actus-dd-date">
        <span>Date</span>
        <span class="actus-dd-resume">Toutes</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="actus-dd-date" hidden>
        <div class="actus-dd-dates"></div>
      </div>
    </div>
    <div class="actus-dd actus-dd--affichage">
      <button type="button" class="actus-dd-toggle" aria-expanded="false" aria-haspopup="true" aria-controls="actus-dd-affichage">
        <span>Affichage</span>
        <span class="actus-dd-resume">Tout</span>
        <svg class="actus-dd-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 3.5 6 8.5l5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="actus-dd-menu" id="actus-dd-affichage" hidden>
        <p class="actus-dd-groupe">Afficher les actualités :</p>
        <label class="actus-dd-opt"><input type="checkbox" class="actus-filtre-enregistrees" checked><span>Enregistrées</span></label>
        <label class="actus-dd-opt"><input type="checkbox" class="actus-filtre-non-enregistrees" checked><span>Non-enregistrées</span></label>
        <label class="actus-dd-opt actus-filtre--ecartees"><input type="checkbox" class="actus-filtre-ecartees"><span>Écartées</span></label>
      </div>
    </div>
    <p class="actus-compteur"><span class="actus-compteur-nb">248</span> <span class="actus-compteur-mot">articles</span><span class="actus-compteur-non-lus" hidden> · <span class="actus-non-lus-nb">0</span> <span class="actus-non-lus-mot">non enregistrées</span></span></p>
  </div>

  <nav id="actus-pagination-top" class="actus-pagination" aria-label="Pagination, haut de page"></nav>
  <div class="actus-grid">
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/17/isere-grenoble-fusillade-a-la-villeneuve-en-juin-2023-deux-hommes-condamnes-pour-avoir-facilite-la-commission-du-crime" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/B7FE5609-5D7C-4BDE-88D0-57DFB941C57A/NW_listB/fusillade-a-la-villeneuve-en-juin-2023-deux-hommes-condamnes-pour-avoir-facilite-la-commission-du-crime-1797447849.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Grenoble. Fusillade à La Villeneuve en juin 2023 : deux hommes condamnés pour « avoir facilité la commission du crime »</span>
      <span class="actus-texte">Dans la nuit du 5 au 6 juin 2023, deux personnes équipées d’armes longues avaient tiré en rafale sur un groupe de 10 personnes, en blessant six, en bas du 140 galerie de l’Arlequin. 58 ogives de calibre…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://symbhi.fr/comite-de-rivieres-du-voironnais-des-actions-concretes-pour-preserver-leau-et-les-milieux-aquatiques/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/12/IMG_20261215_133946-1024x768.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Comité de rivières du Voironnais : des actions concrètes pour préserver l’eau et les milieux aquatiques</span>
      <span class="actus-texte">Le Comité de rivières Paladru-Fure-Morge-Olon s’est réuni ce mardi 15 décembre 2026 à Saint-Cassien. À cette occasion, Laurent Ailloud, vice-président du SYMBHI pour le Pays Voironnais, a été élu président…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/16/chabowski-le-defenseur-de-la-melee" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/F7B348DC-60CB-408A-8523-3EC8407A062A/NW_listB/ancien-pilier-du-xv-de-france-il-s-inquiete-pour-l-avenir-de-la-melee-il-faut-garder-cette-notion-de-combat-1797453217.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby. Ancien pilier du XV de France, Hervé Chabowski s'inquiète pour l'avenir de la mêlée : « Il faut garder cette notion de combat »</span>
      <span class="actus-texte">Hervé Chabowski, ancien pilier international de 67 ans, apporte son expertise aux clubs de la région depuis des années. Il est actuellement un intervenant privilégié à l’Avignon/Le Pontet.</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/17/je-reste-moi-meme-et-je-joue-a-l-instinct-mathis-baret-un-jeu-atypique-et-un-troisieme-ligne-tres-precieux-pour-le-fcg" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/58EE9427-F477-4F7B-B54C-416522CB7716/NW_listB/je-reste-moi-meme-et-je-joue-a-l-instinct-mathis-baret-un-jeu-atypique-et-un-troisieme-ligne-tres-precieux-pour-le-fcg-1797453059.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby - Pro D2. « Je reste moi-même et je joue à l’instinct » : Mathis Baret, un jeu atypique et un troisième ligne très précieux pour le FCG</span>
      <span class="actus-texte">Blessé en début de saison mais vite revenu à son niveau, depuis novembre, Mathis Baret sera encore au centre de la 3e ligne du FC Grenoble, ce jeudi soir à Dax (21h). Un atout toujours jeune, mais de plus…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/17/cizeron-et-fournier-beaudry-absents-des-places-a-prendre-des-championnats-de-france-indecis-a-vaujany" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/80C4CB75-9D27-4B93-A63F-BC952B95E357/NW_listB/cizeron-et-fournier-beaudry-absents-des-places-a-prendre-des-championnats-de-france-indecis-a-vaujany-1797448677.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Patinage artistique. Cizeron et Fournier Beaudry absents, des places à prendre : des championnats de France indécis à Vaujany ?</span>
      <span class="actus-texte">Les championnats de France de patinage artistique débutent ce jeudi à Vaujany (Isère). Dans cette saison post-olympique, cette compétition est un nouveau point d’étape après la première partie, soldée par…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/economie/2026/12/17/quand-la-crise-creuse-le-fosse-entre-patrons-et-salaries" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/19B7281B-F6A3-4FB1-9430-9EFE412F2F26/NW_listB/le-smic-a-augmente-mais-pas-mon-salaire-quand-la-crise-creuse-le-fosse-entre-patrons-et-salaries-1797447405.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. « Le Smic a augmenté mais pas mon salaire » : quand la crise creuse le fossé entre patrons et salariés</span>
      <span class="actus-texte">L’année 2026 n’aura pas été florissante et se termine sur l’entrée en récession du pays. En cette période de difficultés économiques, les mouvements sociaux se multiplient, les psychologues du travail…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/economie/2026/12/17/isere-metropole-de-grenoble-on-sait-que-les-clients-sont-impatients-quand-l-entrepot-de-dhl-a-sassenage-prend-des-airs-d-atelier-du-pere-noel" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/C9EAA511-0A92-4A36-972D-12E519BAEDFA/NW_listB/on-sait-que-les-clients-sont-impatients-quand-l-entrepot-de-dhl-a-sassenage-prend-des-airs-d-atelier-du-pere-noel-1797457284.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Métropole de Grenoble. « On sait que les clients sont impatients » : quand l’entrepôt de DHL à Sassenage prend des airs d’atelier du père Noël</span>
      <span class="actus-texte">Le mois de décembre n’est pas de tout repos pour les livreurs qui ont la responsabilité d’amener à bon port les cadeaux et attentions de chacun. L’entreprise DHL de Sassenage est en première ligne pour…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-17">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/17/elle-a-escroque-des-personnes-agees-j-etais-en-galere-je-cherchais-un-plan-pour-me-faire-de-l-argent-rapidement" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/1740E51F-EEFC-4A73-A19E-196A73B07650/NW_listB/elle-a-escroque-des-personnes-agees-j-etais-en-galere-je-cherchais-un-plan-pour-me-faire-de-l-argent-rapidement-1797446039.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Justice. Elle a escroqué des personnes âgées : « J’étais en galère, je cherchais un plan pour me faire de l’argent rapidement »</span>
      <span class="actus-texte">Une jeune femme comparaissait pour escroquerie devant le tribunal judiciaire d’Annecy. Au prétexte d’une fraude sur leurs comptes, les victimes, des personnes âgées, étaient « invitées » à remettre leurs…</span>
      <span class="actus-pied"><span class="actus-date">17 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/16/pvbc-l-exploit-etait-possible" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/8C84AC93-08BE-4827-ADCB-7D37F28B8BE2/NW_listB/le-pays-voironnais-passe-tout-proche-de-l-exploit-face-a-landerneau-1797461654.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Basket-ball - Coupe de France. Le Pays Voironnais passe tout proche de l'exploit face à Landerneau</span>
      <span class="actus-texte">Lors des deux dernières saisons, les Voironnaises n’étaient pas parvenues à franchir ce huitième de finale de Coupe de France. L’adage « jamais deux sans trois » s’est malheureusement une nouvelle fois…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/economie/2026/12/16/pour-ses-80-ans-l-entreprise-bonneau-multiplie-les-projets-de-developpement" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/ACD345B4-A4E0-491F-AFC2-F34CD28640EC/NW_listB/pour-ses-80-ans-l-entreprise-bonneau-multiplie-les-projets-de-developpement-1797456807.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Pont-Évêque | Vienne. Pour ses 80 ans, l’entreprise Bonneau multiplie les projets de développement</span>
      <span class="actus-texte">L’entreprise, qui emploie une trentaine de salariés, devrait déménager dans ses futurs locaux à Pont-Évêque l’été prochain.</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/economie/2026/12/16/maprimerenov-concurrence-la-capeb-remet-sa-propre-proposition-de-loi-aux-parlementaires" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/2E9FD9D3-09D2-40FC-A358-7438737A939D/NW_listB/maprimerenov-concurrence-la-capeb-remet-sa-propre-proposition-de-loi-aux-parlementaires-1797456807.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. MaPrimeRénov’, concurrence… La Capeb remet sa propre proposition de loi aux parlementaires</span>
      <span class="actus-texte">Alors que le budget de loi de finances pourrait être adopté par l’Assemblée nationale ce vendredi 18 décembre, la Confédération de l’artisanat et des petites entreprises du bâtiment (Capeb) a donné…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/politique/2026/12/16/isere-voiron-debats-a-fleurets-mouchetes-autour-des-fetes-de-la-chartreuse" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/39DB4F3F-7CD6-4921-921A-9A5A2A561522/NW_listB/debats-a-fleurets-mouchetes-autour-des-fetes-de-la-chartreuse-1797457073.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Voiron. Débats à fleurets mouchetés autour des Fêtes de la Chartreuse</span>
      <span class="actus-texte">Alors que le conseil municipal avait à se prononcer, ce mercredi soir, sur un cadre pluriannuel de coopération pour l’organisation des Fêtes de la Chartreuse, majorité de droite et opposition de gauche…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/16/le-gf38-ii-entre-formation-et-ambition" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/43401959-E496-4B2C-9D6D-D073E00360EE/NW_listB/on-prend-de-plus-en-plus-de-plaisir-deuxieme-au-classement-quel-bilan-de-la-premiere-partie-de-saison-de-la-reserve-du-gf38-1797461654.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Football - Régional 1. « On prend de plus en plus de plaisir » : deuxième au classement, quel bilan de la première partie de saison de la réserve du GF38 ?</span>
      <span class="actus-texte">La réserve du GF38 a terminé sa première partie de saison en fanfare, avec un net succès contre Craponne (3-0). C’est aussi un quatrième succès consécutif pour le groupe. Les Grenoblois restent déterminés…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/societe/2026/12/16/societe-animaux-empoisonne-puis-soigne-un-loup-va-etre-relache-en-nord-isere-la-decision-fait-polemique" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/9D962224-FA13-4EF4-9B15-E5D1DAB2910D/NW_listB/empoisonne-puis-soigne-un-loup-va-etre-relache-en-nord-isere-la-decision-fait-polemique-1797462278.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Société. Empoisonné puis soigné, un loup va être relâché en Nord-Isère : la décision fait polémique</span>
      <span class="actus-texte">Mercredi 16 décembre, Le Dauphiné Libéré a appris qu’un loup doit être relâché dans le Nord-Isère, là où il a été prélevé. Alors que l’animal a passé trois semaines en captivité, le centre de soins où il a…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/16/isere-ardeche-cannabis-et-cocaine-une-ds3-controlee-sur-l-a7-truffee-de-caches-et-presentant-un-impact-de-balle" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/CB3D35DD-6E28-4FC7-B718-C578AFBF8781/NW_listB/cannabis-et-cocaine-une-ds3-controlee-sur-l-a7-truffee-de-caches-et-presentant-un-impact-de-balle-1797462283.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère - Ardèche. Cannabis et cocaïne : une DS3 contrôlée sur l’A7, truffée de caches et présentant un impact de balle</span>
      <span class="actus-texte">Deux jeunes gens ont été interceptés, mercredi 9 décembre de retour d’une livraison à Annonay, au péage de Reventin-Vaugris sur l’A7. Originaires de la région lyonnaise, ils ont été jugés mercredi 16…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/16/chamrousse-terre-de-(future)-elite" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/6D5D9B36-1F26-4435-807C-7E6471629BE6/NW_listB/un-parcours-nerveux-des-talents-a-observer-ce-qu-il-faut-savoir-sur-les-championnats-de-france-jeunes-a-chamrousse-1797461654.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Ski-alpinisme. Un parcours nerveux, des talents à observer... ce qu'il faut savoir sur les championnats de France jeunes à Chamrousse</span>
      <span class="actus-texte">Chamrousse accueille ce samedi le championnat de France individuel jeunes de ski-alpinisme (catégories U16, U18, U20, hommes et femmes), au départ de Recoin. Une Coupe de France Open (ouverte à tous) sera…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://parlement-isere.org/pages/documentation/agendas/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Agora Strasbourg 2027 : Assemblée des rivières</span>
      <span class="actus-texte">Rendez-vous le samedi 20 mars 2027 toute la journée, Strasbourg. Assemblée des rivières du festival du Rhin, à Strasbourg, du 20 mars au 15 avril 2027. Participation du Parlement de la rivière Isère.</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/environnement/2026/12/16/isere-y-en-avait-au-moins-sur-10-cm-d-epaisseur-200-kg-de-poissons-morts-a-l-etang-de-fallavier-qui-a-ouvert-la-vanne" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/32606765-8368-4F95-8166-11BFE4FDF2F4/NW_listB/y-en-avait-au-moins-sur-10-cm-d-epaisseur-200-kg-de-poissons-morts-a-l-etang-de-fallavier-qui-a-ouvert-la-vanne-1797448825.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. « Y en avait au moins sur 10 cm d’épaisseur ! » : 200 kg de poissons morts à l’étang de Fallavier, qui a ouvert la vanne ?</span>
      <span class="actus-texte">Environ « 200 kg de poissons » ont été retrouvés hors de l’eau, après une « vidange non maîtrisée » du plan d’eau de Fallavier. La Communauté d’agglomération Porte de l’Isère (Capi), gestionnaire de cet…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/16/isere-grenoble-l-ailier-du-fcg-nadir-megdoud-suspecte-d-avoir-eu-recours-a-une-prostituee-mineure" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/20034F57-DC62-485B-B6D0-862B838CA22C/NW_listB/l-ailier-du-fc-grenoble-nadir-megdoud-suspecte-d-avoir-eu-recours-a-une-prostituee-mineure-1797448076.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby. L’ailier du FC Grenoble Nadir Megdoud, suspecté d’avoir eu recours à une prostituée mineure</span>
      <span class="actus-texte">Trois hommes parmi lesquels Nadir Megdoud, rugbyman du FCG, ont été placés en garde à vue mardi et présentés au tribunal correctionnel de Grenoble en comparution immédiate ce mercredi. Ils ont demandé un…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.coursdeau.fr/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Webinaire Mapd'O : cartographie des corridors fluviaux (OFB)</span>
      <span class="actus-texte">Rendez-vous le mardi 26 janvier 2027 de 14h00 à 15h00, En ligne. Webinaire de présentation de Mapd'O, application cartographique en ligne pour connaître et caractériser les corridors fluviaux à partir de…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://formation.ofb.fr/offre-formation/sessions-ouvertes/m-genie-vegetal" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation génie végétal : Grenoble (OFB)</span>
      <span class="actus-texte">Rendez-vous le mardi 9 mars 2027 de 09h00 à 17h00, Grenoble. Formation de trois jours de l'Office français de la biodiversité, organisée par le Centre de ressources Cours d'eau et le Centre de ressources…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/economie/2026/12/16/isere-le-gresivaudan-subventions-emprunt-excedent-de-230-000-comment-le-gresivaudan-compte-financer-le-chantier-a-11-millions-du-funiculaire" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/FCE061F0-09F1-485F-B920-964264DD5052/NW_listB/subventions-emprunt-excedent-de-230-000-comment-le-gresivaudan-compte-financer-le-chantier-a-11-millions-du-funiculaire-1797440430.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Le Grésivaudan. Subventions, emprunt, excédent de 230 000 € : comment le Grésivaudan compte financer le chantier à 11 millions du funiculaire</span>
      <span class="actus-texte">Les élus du Grésivaudan ont validé, lundi 14 décembre, le doublement de la facture du chantier de remise en service du funiculaire. Mais au terme d’un débat nourri où les doutes ont souvent dominé…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/16/une-collision-frontale-fait-trois-blesses-dont-un-grave-sur-la-rd-1092" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/DC73E221-EBFD-4408-820E-F665CFD30CF4/NW_listB/une-collision-frontale-fait-trois-blesses-dont-un-grave-sur-la-rd-1092-1774211240.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. Une collision frontale fait trois blessés dont un grave sur la RD 1092</span>
      <span class="actus-texte">Une collision frontale impliquant deux voitures s’est produite ce mercredi vers 16 heures sur la RD 1092 à la hauteur de la commune de Saint-lattier.</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/16/isere-grenoble-apres-le-deces-de-morgane-mise-en-attente-par-le-samu-pendant-1-h-15-une-petition-lancee-pour-reformer-le-15" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/EB4FBABC-0BF6-410E-8739-4CE6C5B894AE/NW_listB/apres-le-deces-de-morgane-mise-en-attente-par-le-samu-pendant-1-h-15-une-petition-lancee-pour-reformer-le-15-1797462279.jpg" alt="" data-defaut="/media/sources/le-dauphine-libere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Grenoble. Après le décès de Morgane, mise en attente par le Samu pendant 1 h 15, une pétition lancée pour réformer le 15</span>
      <span class="actus-texte">Les parents de Morgane, cette Grenobloise de 28 ans décédée le 2 avril dernier d’une embolie pulmonaire pendant sa mise en attente par le Samu 38, lancent une pétition nationale pour que soit engagée une…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Saint-Marcellin Vercors Isère Communauté" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://saintmarcellin-vercors-isere.fr/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Saint-Marcellin Vercors Isère Communauté</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/saint-marcellin-vercors-isere-communaute.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Séjour intergé 2027</span>
      <span class="actus-texte">Pour les prochaines vacances d'hiver, les accueils de loisirs de Saint-Marcellin Vercors Isère communauté propose un séjour à la montagne "intergé". Un séjour "intergé" mêle plusieurs générations, de 7 à…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-16">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/trafic-de-chardonnerets-elegants-trois-affaires-jugees-au-tribunal-judiciaire-de-grenoble/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/theotherkev-goldfinch-4624905-1200x911.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Trafic de chardonnerets élégants : 3 affaires jugées au tribunal judiciaire de Grenoble</span>
      <span class="actus-texte">Fin 2026, les associations de défense de l’environnement FNE Isère, Le Tichodrome et la LPO AURA se sont constituées parties civiles devant le tribunal judiciaire de Grenoble dans 3 affaires portant sur la…</span>
      <span class="actus-pied"><span class="actus-date">16 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-15">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/87/45-conseil-metropolitain-suivez-les-debats-en-direct-ce-vendredi.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/05/87_158_5Conseil-Metropolitain-30-avril-Neo-BZEZNIK-Grenoble-Alpes-Metropole.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Conseil métropolitain : suivez les débats en direct ce vendredi</span>
      <span class="actus-texte">Vendredi 18 décembre à partir de 10h, suivez les échanges au sein du conseil métropolitain.</span>
      <span class="actus-pied"><span class="actus-date">15 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-15">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/appel-a-benevoles-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/spppy-29.7-x-21-cm-1200x848.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Appel à bénévoles</span>
      <span class="actus-texte">Le Secrétariat Permanent pour la Prévention des Pollutions et des risques dans la région grenobloise (SPPPY) définit des politiques qui ont un impact dans notre vie quotidienne. Ce sont des lieux où les…</span>
      <span class="actus-pied"><span class="actus-date">15 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-15">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/des-idees-pour-un-noel-zero-dechet/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Des idées pour un Noël zéro déchet</span>
      <span class="actus-texte">À l’approche des fêtes de fin d’année, une nouvelle manière de célébrer Noël séduit de plus en plus de consommateurs : le Noël zéro déchet. L’objectif ? Profiter pleinement des moments de partage et de…</span>
      <span class="actus-pied"><span class="actus-date">15 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-15">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/et-si-vous-achetiez-local-pour-les-fetes/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Et si vous achetiez local pour les fêtes ?</span>
      <span class="actus-texte">Et si vous alliez plaisir et soutien au commerce local pour les fêtes de fin d’année ? Rien de plus simple avec la carte Voiron Commerces mise en place par l’Union Commerciale Voiron Commerces en…</span>
      <span class="actus-pied"><span class="actus-date">15 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/740/45-la-nouvelle-decheterie-de-fontaine-a-ouvert-ses-portes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/f0/740_299_DecheterieJacquard-ClaraGoubaultGrenobleAlpesMetropole-7recadre.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">La nouvelle déchèterie de Fontaine a ouvert ses portes</span>
      <span class="actus-texte">Plus spacieuse, plus pratique et plus sûre, la nouvelle déchèterie métropolitaine de Fontaine a accueilli ses premiers usagers.</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://visio.numerique.gouv.fr/uwf-jhop-sqd" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Présentation simulation Parlementaire</span>
      <span class="actus-texte">Rendez-vous le vendredi 22 janvier 2027 de 19h00 à 20h00, https://visio.numerique.gouv.fr/uwf-jhop-sqd. Présentation des résultats intermédiaires de la simulation parlementaire. Vendredi 22 janvier 2027…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/cet-hiver-montez-en-station-sans-prendre-le-volant/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Cet hiver, montez en station sans prendre le volant !</span>
      <span class="actus-texte">Se rendre en station l’esprit léger, sans se soucier de l’état des routes ni des problèmes de stationnement à l’arrivée, c’est possible du 19 décembre au 11 avril avec les lignes Destinations Neige à…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/grande-region-grenobloise-les-acteurs-de-lalimentation-font-reseau" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Grande région grenobloise : les acteurs de l’alimentation font réseau</span>
      <span class="actus-texte">Grande région grenobloise : les acteurs de l’alimentation font réseau r_bruyere lun, 14/12/2026 - 12:04 Texte Conseil inter-territorial de l’alimentation : l’élevage et les initiatives locales au cœur des…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/phenoclim-observer-le-rythme-des-arbres-face-au-changement-climatique" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Phénoclim : observer le rythme des arbres face au changement climatique</span>
      <span class="actus-texte">Phénoclim : observer le rythme des arbres face au changement climatique r_bruyere lun, 14/12/2026 - 11:13 Texte En montagne, il n’est pas rare de croiser des arbres âgés de plusieurs centaines d’années…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/cloture-ABC2-20261119" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La réunion de clôture de l’Atlas de la biodiversité communale n°2</span>
      <span class="actus-texte">La réunion de clôture de l’Atlas de la biodiversité communale n°2 r_bruyere lun, 14/12/2026 - 10:12 Texte Le 19 novembre 2026 s’est tenue la réunion de clôture du projet ABC n°2 qui concerne 25 communes du…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.arlysere.fr/osez-la-cohabitation-intergenerationnelle-solidaire/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">OSEZ, la cohabitation intergénérationnelle solidaire</span>
      <span class="actus-texte">C’est l’hébergement d’un jeune entre 18 et 30 ans chez une personne de plus de 60 ans contre un loyer modéré, des temps de partage et une présence rassurante. Soutenez la cohabitation entre générations !…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://symbhi.fr/a-tullins-la-digue-de-lisere-va-faire-lobjet-de-travaux-de-confortement/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/12/plan_aerien_tullins.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">À Tullins, la digue de l’Isère va faire l’objet de travaux de confortement</span>
      <span class="actus-texte">Un diagnostic réalisé sur la digue rive droite de l’Isère, à Tullins, a mis en évidence une fragilisation du talus à la suite de travaux réalisés sur une parcelle privée riveraine. Des travaux de remise en…</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-14">
    <a class="actus-card-lien" href="https://www.consultations-publiques.developpement-durable.gouv.fr/projet-de-decret-relatif-a-la-gestion-quantitative-a3501.html" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Consultation publique gestion quantitative de l’eau</span>
      <span class="actus-texte">Une consultation publique est en cours sur le site du ministère concernant un projet de décret sur la gestion quantitative de l'eau, héritage de la regrettable "Loi d'Urgence Agricole".</span>
      <span class="actus-pied"><span class="actus-date">14 décembre 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-13">
    <a class="actus-card-lien" href="https://vitrine.parlement-isere.org/comment-utiliser-le-blog-du-parlement-de-la-riviere-isere/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Comment utiliser le blog du Parlement de la rivière Isère ?</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">13 décembre 2026</span><span class="actus-sous-tag">Blog</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-13">
    <a class="actus-card-lien" href="https://vitrine.parlement-isere.org/billet-dexemple-pour-voir-la-mise-en-page/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Billet d’exemple pour voir la mise en page</span>
      <span class="actus-texte">Ceci est un billet d’exemple, publié pour montrer le rendu de la page Blog. Il sera supprimé. Un billet commence par un paragraphe d’introduction, puis se structure avec des intertitres. La largeur de…</span>
      <span class="actus-pied"><span class="actus-date">13 décembre 2026</span><span class="actus-sous-tag">Blog</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-13">
    <a class="actus-card-lien" href="https://vitrine.parlement-isere.org/deuxieme-billet-dexemple-plus-court/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Deuxième billet d’exemple, plus court</span>
      <span class="actus-texte">Deuxième billet d’exemple, plus court, pour voir comment la page Blog présente plusieurs articles à la suite. Chaque billet affiche son titre, la catégorie Billets, le nom de l’auteur et la date de…</span>
      <span class="actus-pied"><span class="actus-date">13 décembre 2026</span><span class="actus-sous-tag">Blog</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-11">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/la-banque-alimentaire-lisere-souffle-ses-40-bougies" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La Banque alimentaire de l’Isère souffle ses 40 bougies</span>
      <span class="actus-texte">40 ans de lutte contre la précarité alimentaire et le gaspillage alimentaire, ça se fête ! La Banque alimentaire de l’Isère (BAI) a organisé une cérémonie dans son entrepôt à Fontaine pour célébrer son 40e…</span>
      <span class="actus-pied"><span class="actus-date">11 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-11">
    <a class="actus-card-lien" href="https://parlement-isere.org/pages/documentation/agendas/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conférence et échange Hydrologie Régénérative</span>
      <span class="actus-texte">Rendez-vous le mercredi 17 février 2027 de 18h00 à 22h00, Bar radis à Grenoble 38100.</span>
      <span class="actus-pied"><span class="actus-date">11 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-11">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/nouveaute-la-boutique-parc-arrive-chez-vous" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Nouveauté : la Boutique du Parc arrive chez vous !</span>
      <span class="actus-texte">Nouveauté : la Boutique du Parc arrive chez vous ! s_collavet ven, 11/12/2026 - 11:34 Texte Bonne nouvelle pour les amoureux du massif : plus besoin d'attendre votre prochaine escapade dans le Vercors pour…</span>
      <span class="actus-pied"><span class="actus-date">11 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-12-10">
    <a class="actus-card-lien" href="https://www.arlysere.fr/conseil-communautaire/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil communautaire | Jeudi 17 décembre 2026, 18h</span>
      <span class="actus-texte">Prenez connaissance de l'ordre du jour de ce Conseil Communautaire</span>
      <span class="actus-pied"><span class="actus-date">10 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-12-10">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/12/10/fermetures-des-decheteries-les-deux-alpes-et-livet/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Fermetures des déchèteries Les Deux Alpes et Livet</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">10 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-10">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/fermeture-equipements-fin-dannee-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Fermeture équipements fin d’année 2026</span>
      <span class="actus-texte">La médiathèque La Fée Verte sera exceptionnellement fermée les 25 et 26 décembre 2026 et les 1er et 2 janvier 2027. Les déchèteries de Châbons, Apprieu et Beaucroissant seront également fermées les 25, 26…</span>
      <span class="actus-pied"><span class="actus-date">10 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/radio-murmures-la-radio-qui-chuchote-loreille-des-arbres" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Radio Murmures, la radio qui chuchote à l'oreille des arbres</span>
      <span class="actus-texte">Radio Murmures, la radio qui chuchote à l'oreille des arbres r_bruyere mer, 09/12/2026 - 17:10 Texte Durant les vacances de la Toussaint 2026, les jeunes d’ Activ’Ados ont exploré le patrimoine végétal et…</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152520/fr/parution-de-la-plaquette-mon-mandat-pour-l-eau-faire-de-l-eau-un-atout-pour-l-avenir-de-ma-commune?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Parution de la plaquette "Mon mandat pour l’eau - Faire de l’eau un atout pour l’avenir de ma commune"</span>
      <span class="actus-texte">Réalisée par les agences de l’eau, la plaquette « Mon mandat pour l’eau » accompagne les élus locaux dans leurs décisions tout au long du mandat. Conçue comme un mémo pratique et synthétique, elle met en…</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.fne-aura.org/publications/savoie/le-herisspoil-n10/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/sasun-bughdaryan-krncaqkk8te-unsplashoran-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Le HERISS’POIL N°10</span>
      <span class="actus-texte">caresse la nature en SAVOIE</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/24-heures-au-rythme-du-vivant/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/06/img_20260606_123336425_hdr-890x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">24 heures au rythme du vivant</span>
      <span class="actus-texte">Découvrez un événement phare de FNE Isère : les 24h Naturalistes !</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/bilan-du-40e-festival-du-film-nature-environnement/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/img_4485-1200x675.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Bilan du 40e festival du Film Nature &amp; Environnement</span>
      <span class="actus-texte">Un 50e anniversaire sous le signe de la réussite avec plus de 1500 spectatrices et spectateurs sur 8 séances thématiques !</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/737/45-reconversion-de-friche-industrielle-la-metropole-lance-un-appel-aux-entreprises-pour-fabricalpe.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/2d/737_833_060470VisiteGrandAlpe-ClaraGoubaultAlpesMetropole-13.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Reconversion de friche industrielle : la Métropole lance un appel aux entreprises pour FabricAlpe</span>
      <span class="actus-texte">Sur le site de l'ancienne usine Allibert, au sud de Grenoble, la Métropole pilote FabricAlpe, un projet de reconversion industrielle de 10 hectares. Un appel à manifestation d'intérêt vient d'être lancé…</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/creys-mepieu-choisi-pour-accueillir-une-nouvelle-paire-depr2" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Creys-Mépieu choisi pour accueillir une nouvelle paire d’EPR2</span>
      <span class="actus-texte">À l’issue du conseil de politique nucléaire de ce 8 décembre, le site de Creys-Mépieu, en Isère, fait partie des quatre sites retenus pour accueillir des réacteurs EPR2.</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/vente-calendriers/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Vente de calendriers</span>
      <span class="actus-texte">A l’approche de la fin de l’année, certains agents de collecte du Pays Voironnais ont pour habitude de démarcher les habitants du Pays Voironnais à leur domicile afin de vendre des calendriers. Cette…</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/nouveau-pont-brignoud-ouverture-en-janvier" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Nouveau pont de Brignoud : ouverture en janvier</span>
      <span class="actus-texte">En raison des mauvaises conditions climatiques, le nouveau pont ouvrira en janvier 2027, sauf aléa majeur.</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/735/45-destinations-neige-des-bus-pour-monter-en-station.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/de/735_501_056105Chamechaude-LaraBalaisGrenobleAlpesMetropole-21.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">"Destinations neige" : des bus pour monter en station</span>
      <span class="actus-texte">À partir du 19 décembre*, le SMMAG renouvelle son dispositif Destinations neige. Rejoignez une des cinq stations de ski concernées en bus, au départ de Grenoble ou du Grésivaudan.</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/725/45-marches-de-noel-des-communes-de-la-metropole-quand-et-ou.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/bf/725_932_056019MarchedenoelClaix-LaraBalaisGrenobleAlpesMetropole-11.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Marchés de Noël des communes de la métropole : quand et où ?</span>
      <span class="actus-texte">Ho Ho Ho ! Retrouvez ici tous les jours et horaires des marchés de Noël des communes de Grenoble Alpes Métropole.</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.arlysere.fr/postes-a-pourvoir/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Postes à pourvoir !</span>
      <span class="actus-texte">Arlysère et son CIAS recrutent ! Technicien mise en place des points d’apports volontaire – 26CA026 Infos &amp; candidatures…</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/cest-bientot-noel-sur-les-lignes-m-reso/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">C’est déjà Noël sur les lignes M réso !</span>
      <span class="actus-texte">Avec les lignes M réso en décembre c’est Noël avant l’heure. Pour faciliter vos déplacements dans le Pays Voironnais, l’aire grenobloise et le Grésivaudan à l’occasion des courses de fin d’année, les…</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-05">
    <a class="actus-card-lien" href="https://mb.mail-isere.fr/form/47706/1519/form.aspx" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Rando étoilée : randonnée à skis nocturne à Pipay (Département de l'Isère)</span>
      <span class="actus-texte">Rendez-vous le samedi 30 janvier 2027 de 17h30 à 21h00, Pipay, Les Sept-Laux. Randonnée à skis nocturne sur deux parcours balisés et sécurisés (3 km et 7 km), organisée par le Département, le Grésivaudan…</span>
      <span class="actus-pied"><span class="actus-date">5 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/une-exposition-sur-la-riviere-isere-souvre-a-grenoble/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/12/expo_isere.webp" alt="" data-defaut="/media/sources/eptb-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Une exposition sur la rivière Isère s’ouvre à Grenoble</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/changement-de-tarifs-des-adhesions-dans-les-bibliotheques-et-mediatheques-du-reseau/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Changement de tarifs des adhésions dans les bibliothèques et médiathèques du réseau</span>
      <span class="actus-texte">À partir du 1er janvier 2027, l’accès aux bibliothèques et médiathèques du réseau de lecture publique de Bièvre Est devient gratuit pour tous les enfants jusqu’à 17 ans révolus. Une évolution qui s’inscrit…</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/le-departement-vote-son-budget-2027" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le Département a voté son budget 2027</span>
      <span class="actus-texte">Le Conseil départemental de l’Isère a voté son budget primitif 2027 à l'issue de la séance publique le 4 décembre 2026. Avec 1,7 milliard pour les Iséroises et les Isérois, le Département restera présent…</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://symbhi.fr/lac-de-paladru-une-operation-de-curage-achevee-le-canal-damenee-remis-en-eau/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/12/20261030_105050_Curage-canal-amenee-1024x498.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Lac de Paladru : une opération de curage achevée, le canal d’amenée remis en eau</span>
      <span class="actus-texte">Engagée le 26 octobre 2026, l'opération de curage du canal d'amenée du lac de Paladru est désormais achevée. Après plusieurs semaines d'intervention, les deux buses situées sous le pont de la RD50 ont…</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152399/fr/mieux-integrer-l-eau-dans-la-planification-et-les-amenagements-urbains?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Mieux intégrer l’eau dans la planification et les aménagements urbains</span>
      <span class="actus-texte">L’eau est essentielle à la vie et à l’attractivité des territoires. Pourtant, les tensions sur l’approvisionnement en eau potable étaient encore d’actualité en France cet automne, tandis que 6 millions de…</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/randonner-skis-sous-les-etoiles" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Randonner à skis sous les étoiles</span>
      <span class="actus-texte">En marge de La Belle Étoile, prestigieuse compétition de ski-alpinisme dans Belledonne, La Rando étoilée revient cet hiver, le samedi 30 janvier, aux Sept-Laux. Une soirée de ski de randonnée sur deux…</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/redevande-ordures-m%C3%A9nag%C3%A8res-comment-payer-ma-facture/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Redevance ordures ménagères : comment payer ma facture ?</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-sortie-les-petites-chouettes-de-montagne-2" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Les petites chouettes de montagne » (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le samedi 27 mars 2027 de 15h00 à 21h00, Corrençon-en-Vercors. Formation FNE Isère : après-midi théorique puis sortie crépusculaire à la découverte de la Chevêchette d'Europe et de la Chouette…</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/736/45-prix-icapital-la-metropole-de-grenoble-passe-le-relais-a-valence.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/39/736_972_IMG_1774.jpeg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Prix iCapital : la Métropole de Grenoble passe le relais à Valence</span>
      <span class="actus-texte">Le Conseil européen de l'innovation a désigné la ville espagnole Capitale européenne de l'innovation 2027. Elle succède à la Métropole de Grenoble.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/8-000-m2-dombrieres-solaires-sur-le-parking-laeroport" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">8 000 m2 d’ombrières solaires sur le parking de l’aéroport</span>
      <span class="actus-texte">Le Département de l’Isère et Elegia Energies ont lancé la construction de l’équivalent d’un terrain de football d’ombrières photovoltaïques sur le parking de l’aéroport Grenoble Alpes Isère. L'inauguration…</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/inauguration-du-pont-bregnier-cordon" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Inauguration du Pont de Brégnier-Cordon</span>
      <span class="actus-texte">Rouvert à la circulation depuis le 30 octobre dernier après 7 mois de travaux, le pont rénové de Brégnier-Cordon a été inauguré le vendredi 27 novembre.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://forms.gle/7bp56Jd3JW7q5cPD7" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation au protocole CIMaE – mares d'altitude (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le jeudi 4 février 2027 de 18h30 à 21h00, Maison de la nature, Grenoble. Formation gratuite de FNE Isère au protocole CIMaE des mares d'altitude : amphibiens, odonates et macrophytes…</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/le-departement-recompense-pour-son-reseau-dobjets-connectes" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le Département récompensé pour son réseau d’objets connectés</span>
      <span class="actus-texte">Le Département de l’Isère a reçu, le mardi 24 novembre 2026, le trophée « Espaces publics et services urbains connectés », décerné dans le cadre de l’IoT Business Hub à Paris La Défense.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/troisieme-edition-de-la-semaine-europeenne-de-la-reduction-des-dechets-pour-bievre-est/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Troisième édition de la Semaine Européenne de la Réduction des Déchets pour Bièvre Est</span>
      <span class="actus-texte">La communauté de communes Bièvre Est participe pour la 3ᵉ année consécutive à la Semaine Européenne de la Réduction des Déchets (SERD) ! Cette semaine, organisée à l’échelle européenne, a pour objectif de…</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/procedure-frelons-asiatiques-bievre-est/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Procédure frelons asiatiques Bièvre Est</span>
      <span class="actus-texte">Arrivé en Isère en 2015 le frelon asiatique est un redoutable prédateur de tous les insectes. En moyenne, près de 85 % de son alimentation est composée d’abeilles, de guêpes et de mouches, dont environ 40…</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-01">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/sortie-nature-le-monde-des-petites-chouettes-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/banniere-site-sortie-pcm1.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation « Les petites chouettes de montagne »</span>
      <span class="actus-texte">samedi 27 mars 2027 - 15h à 21h Corrençon-en-Vercors - A l'occasion d'une après-midi théorique et d'une sortie crépusculaire, nous découvrirons la Chevechette d'Europe et la Chouette de Tengmalm, ces deux…</span>
      <span class="actus-pied"><span class="actus-date">1 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-01">
    <a class="actus-card-lien" href="https://www.fne-aura.org/notre-offre/isere/formations-naturalistes-2027/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/banniere-formations-nature-2027-1.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formations naturalistes 2027 !</span>
      <span class="actus-texte">Envie d’aiguiser votre regard sur la nature ? Envie de mieux connaître des espèces fascinantes et parfois méconnues ? Que vous souhaitiez débuter en naturalisme, approfondir vos connaissances ou vous…</span>
      <span class="actus-pied"><span class="actus-date">1 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-12-01">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/campagne-de-subventions-2027/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Campagne de subventions 2027</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">1 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-01">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/parole-ecoute-jeunes-un-lieu-a-votre-ecoute/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Parol’Écoute Jeunes, un lieu à votre écoute</span>
      <span class="actus-texte">Vous avez entre 13 et 21 ans et vous rencontrez des difficultés relationnelles ou personnelles ? Vous êtes parents d’un jeune dont le comportement vous préoccupe ou avez besoin de soutien ? Vous êtes un…</span>
      <span class="actus-pied"><span class="actus-date">1 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-12-01">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/retour-sur-la-premiere-journee-de-chantier-en-faveur-des-bourdons-menaces/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/img_20261110_104430618_hdr-1200x900.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Retour sur la première journée de chantier en faveur des bourdons menacés !</span>
      <span class="actus-texte">Le mardi 10 novembre 2026, 3 chantiers organisés par FNE Isère ont eu lieu sur 3 fermes du Sappey-en-Chartreuse. L’objectif ? Planter des haies et des plantes aromatiques pour favoriser les pollinisateurs…</span>
      <span class="actus-pied"><span class="actus-date">1 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/733/45-heures-creuses-heures-pleines-ce-qui-change-au-1er-decembre-2026.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/3a/733_700_facture-eco-info-energie-Isere.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Heures creuses, heures pleines : ce qui change au 1er décembre 2026</span>
      <span class="actus-texte">Depuis un an, le dispositif heures pleines / heures creuses évolue pour s’adapter au changement des modes de vie et à l’essor des énergies renouvelables. La nouvelle phase du déploiement intègre une…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://festival-autrans.com/fr" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Spectacle « Prélude de Pan » (Giono) au Festival International d'Autrans</span>
      <span class="actus-texte">Rendez-vous le vendredi 4 décembre 2026 de 20h00 à 21h00, Salle Choranche, L'Escandille, Autrans-Méaudre-en-Vercors. Spectacle « Prélude de Pan », adaptation de Giono par la cie Scène nationale 7, au…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://framaforms.org/inscription-a-la-reunion-dinformation-pour-devenir-referente-metropolitaine-dispositif-sentinelles" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Réunion d'information : devenir référent·e Sentinelles de la nature (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le mardi 8 décembre 2026 de 18h00 à 19h30, MNEI, Grenoble. Réunion d'information pour rejoindre le groupe des référent·e·s Sentinelles de la nature de la métropole grenobloise : présentation du…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-au-protocole-cimae/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/banniere-formation-cimae.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation au protocole CIMaE</span>
      <span class="actus-texte">jeudi 04 février 2027 - 18h30 - 21h - Maison de la nature Grenoble - Les formations concoctées par FNE Isère vous proposent d’aller plus loin qu’une sortie classique. Le petit plus « Nature culture »…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/maison-du-departement-la-bievre-les-travaux-avancent" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Maison du Département de la Bièvre : les travaux avancent</span>
      <span class="actus-texte">Les travaux de construction de la future Maison du Département de la Bièvre située à La Côte Saint-André avancent. Le Département a organisé une visite de chantier le 27 novembre 2026 pour voir les…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/icope-prevenir-la-perte-dautonomie-en-isere" target="_blank" rel="noopener">
      <span class="actus-tag src-0">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/departement-de-l-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Is-Icope : prévenir la perte d’autonomie en Isère</span>
      <span class="actus-texte">Repérer les premières fragilités pour mieux prévenir la perte d’autonomie : c’est l’objectif du programme Is-Icope, porté par le Département de l’Isère et ses partenaires.</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/mure-enquete-publique-projet-de-revision-plan-local-durbanisme/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La Mure – enquête publique – projet de révision du Plan local d’urbanisme</span>
      <span class="actus-texte">Une enquête publique concernant le projet de révision du Plan local d’urbanisme (PLU) de La Mure se déroulera du 15 décembre 2026 au 16 janvier 2027. Retrouvez toutes les informations sur le site de…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.arlysere.fr/thermokit/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Prêt du Thermo’Kit | du 16/11 au 31/03</span>
      <span class="actus-texte">Arlysère vous aide à repérer les déperditions de chaleur de votre logement Du 16 novembre 2026 au 31 mars 2027, Arlysère prête gratuitement aux habitants un Thermo’Kit pour identifier les pertes de chaleur…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.arlysere.fr/velo-station-arlysere-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Pédalez malin avec la Vélo Station Arlysère !</span>
      <span class="actus-texte">Cet automne, pédalez malin avec la Vélo Station Arlysère ! Dès le 1er novembre, la Vélo Station Arlysère propose la location de vélos à assistance électrique (VAE) pour une durée pouvant aller jusqu’à 3…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-29">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-les-carnivores-des-alpes" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Les carnivores des Alpes » – Sortie terrain (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le samedi 22 mai 2027 de 09h00 à 16h00, Belledonne. Sortie terrain de la formation « Les carnivores des Alpes » de FNE Isère et de l'Observatoire des carnivores alpins, en Belledonne…</span>
      <span class="actus-pied"><span class="actus-date">29 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-29">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-les-carnivores-des-alpes" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Les carnivores des Alpes » – Soirée théorie (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le mardi 18 mai 2027 de 18h00 à 21h00, MNEI, Grenoble. Soirée théorique de la formation « Les carnivores des Alpes » de FNE Isère et de l'Observatoire des carnivores alpins : écologie et…</span>
      <span class="actus-pied"><span class="actus-date">29 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-27">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/une-soiree-pour-comprendre-les-enjeux-de-leau-et-de-lassainissement-de-votre-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée d'information : eau et assainissement sur votre territoire (Bièvre Est)</span>
      <span class="actus-texte">Rendez-vous le mardi 1 décembre 2026 de 19h00 à 20h00, Salle de l'Ovalie, Izeaux. Soirée d'information et d'échanges sur le service de l'eau et de l'assainissement : fonctionnement du service…</span>
      <span class="actus-pied"><span class="actus-date">27 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-27">
    <a class="actus-card-lien" href="https://symbhi.fr/des-rivieres-en-mouvement-partez-a-la-decouverte-du-voyage-des-sediments/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conférence-débat : des rivières en mouvement, le voyage des sédiments (SYMBHI)</span>
      <span class="actus-texte">Rendez-vous le vendredi 4 décembre 2026 de 18h30 à 19h30, Cinéma Les Écrins, Le Bourg-d'Oisans. Conférence-débat du SYMBHI sur le voyage des sédiments et le fonctionnement des rivières. Au cinéma Les…</span>
      <span class="actus-pied"><span class="actus-date">27 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-27">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-les-carnivores-des-alpes-3/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Les carnivores des Alpes » – Sortie terrain</span>
      <span class="actus-texte">samedi 22 mai 2027 - 9h - 16h Belledonne - Les carnivores des Alpes nous fascinent autant qu'ils sont méconnus du grand public. FNE Isère, en collaboration avec l'Observatoire des Carnivores Alpins (OCA)…</span>
      <span class="actus-pied"><span class="actus-date">27 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-27">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-les-carnivores-des-alpes-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Les carnivores des Alpes » – Soirée théorie</span>
      <span class="actus-texte">mardi 18 mai 2027 - 18h à 21h - Maison de la Nature et de l'Environnement Grenoble - Les carnivores des Alpes nous fascinent autant qu'ils sont méconnus du grand public. FNE Isère, en collaboration avec…</span>
      <span class="actus-pied"><span class="actus-date">27 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-11-27">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/11/27/navette-oisans-hiver-2026-2027/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Navette OISANS hiver 2026-2027</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">27 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-26">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/ripisylves-de-la-vareze-un-milieu-de-vie-aux-habitants-emblematiques/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/20260227_104747-1200x900.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Ripisylves de la Varèze, un milieu de vie aux habitants emblématiques</span>
      <span class="actus-texte">FNE Isère a arpenté les berges de la Varèze pour découvrir leurs richesses. L’intérêt écologique de ces milieux mobilise la fédération pour une protection forte. Afin de mieux les connaître, nous avons…</span>
      <span class="actus-pied"><span class="actus-date">26 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/728/45-transports-et-parkings-gratuits-animations-pour-les-fetes-priorite-au-commerce-de-proximite.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/ed/728_792_Marche-de-noel-Neo-BZEZNIK-Grenoble-Alpes-Metropole-9-1-.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Transports et parkings gratuits, animations : pour les fêtes, priorité au commerce de proximité</span>
      <span class="actus-texte">À l'approche des fêtes, la Métropole, la Ville de Grenoble et le Smmag se mobilisent pour soutenir les commerces de proximité : stationnement gratuit, transports en accès libre, animations pour toute la…</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/724/45-poubelles-les-jours-et-horaires-de-collecte-changent-dans-plusieurs-communes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/4c/724_565_018637_collecte_rurale_dechets-1-.JPG" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Poubelles : les jours et horaires de collecte changent dans plusieurs communes</span>
      <span class="actus-texte">À partir du lundi 30 novembre, afin d’optimiser les tournées de collecte des déchets, les jours et horaires de ramassage des poubelles sont modifiés dans 21 communes.</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/pucage-des-bacs-ce-quil-faut-savoir/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Puçage des bacs : ce qu’il faut savoir</span>
      <span class="actus-texte">Le Pays Voironnais fait évoluer progressivement son dispositif de suivi de la collecte des déchets. Objectifs : améliorer la qualité du tri, favoriser le recyclage et renforcer la sécurité des agents de…</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/11/25/truc-pousser-ensemble-la-chansonnette/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">TRUC : pousser ensemble la chansonnette</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-24">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/730/45-transition-ecologique-la-metropole-realise-un-double-inedit-en-france.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/d7/730_222_042818PoleR-GrenobleAlpesMetropoleLucasFrangella7.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Transition écologique : la Métropole réalise un doublé inédit en France</span>
      <span class="actus-texte">Déjà labellisée par l'Ademe 5 étoiles climat-air-énergie, la Métropole de Grenoble a obtenu le label 5 étoiles économie circulaire. Elle devient la première en France à cumuler les deux distinctions.</span>
      <span class="actus-pied"><span class="actus-date">24 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-24">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/723/45-combattre-le-masculinisme-pour-faire-reculer-les-violences-faites-aux-femmes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/cc/723_073_1200x800-actu-siteGAM.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Combattre le masculinisme pour faire reculer les violences faites aux femmes</span>
      <span class="actus-texte">La lutte contre le masculinisme est mise en lumière à l'occasion de la journée internationale de lutte contre les violences faites aux femmes.</span>
      <span class="actus-pied"><span class="actus-date">24 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-24">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/le-12-decembre-decouvrez-les-metiers-du-sport/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">le 12 décembre, découvrez les métiers du sport !</span>
      <span class="actus-texte">Que vous soyez un actif, un jeune en réflexion sur votre orientation ou tout simplement curieux d’en savoir plus sur les métiers du sport, c’est la date à ne pas manquer ! Avec le soutien du Pays…</span>
      <span class="actus-pied"><span class="actus-date">24 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-23">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/727/45-semaine-de-l-industrie-quand-des-collegiens-decouvrent-le-monde-de-l-entreprise.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/0d/727_536_Visite-CERG-Neo-BZEZNIK-Grenoble-Alpes-Metropole.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Semaine de l'industrie : quand des collégiens découvrent le monde de l'entreprise</span>
      <span class="actus-texte">À Pont-de-Claix, une trentaine d'élèves ont découvert les coulisses de l'entreprise CERG, un centre d'études spécialisé en mécanique des fluides, dans le cadre de la Semaine de l'industrie.</span>
      <span class="actus-pied"><span class="actus-date">23 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-23">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/avec-quel-appareil-a-bois-vous-chauffez-vous/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Avec quel appareil à bois vous chauffez-vous ?</span>
      <span class="actus-texte">Le Pays Voironnais organise une enquète téléphonique et en ligne à destination des habitants du territoire pour connaître le parc de chauffage au bois. Dans le but de dimensionner l’aide au remplacement…</span>
      <span class="actus-pied"><span class="actus-date">23 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-22">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/journee-neige-artificielle-2026/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Journée interassociative eau, montagne et aménagement (FNE AURA)</span>
      <span class="actus-texte">Rendez-vous le lundi 30 novembre 2026 de 09h15 à 17h00, Maison de la nature et de l'environnement, Grenoble. Journée de travail des réseaux eau, montagne et aménagement du territoire de FNE…</span>
      <span class="actus-pied"><span class="actus-date">22 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-21">
    <a class="actus-card-lien" href="https://www.festivalfilmfneisere.org/montagne-alpes-29-nov-16h30" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée de clôture du 40e Festival du Film Nature &amp; Environnement</span>
      <span class="actus-texte">Rendez-vous le dimanche 29 novembre 2026 de 16h30 à 18h30, Cinéma-Théâtre Le Jeu de Paume, Vizille. Soirée de clôture du 40e Festival du Film Nature &amp; Environnement, thème Montagne Alpes : projection de «…</span>
      <span class="actus-pied"><span class="actus-date">21 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-21">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-initiation-a-l-ornithologie-oiseaux-forestiers-2-2" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Les oiseaux forestiers » – Initiation à l'ornithologie (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le lundi 8 mars 2027 de 18h30 à 21h30, MNEI, Grenoble. Séance théorique de la formation FNE Isère « Les oiseaux forestiers » (salle Orchidée de la MNEI) ; séance de terrain le samedi 20 mars de…</span>
      <span class="actus-pied"><span class="actus-date">21 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-21">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-initiation-aux-libellules" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation « Reconnaissance des libellules » (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le lundi 31 mai 2027 de 18h30 à 21h30, Maison de la Nature et de l'Environnement, Grenoble. Formation FNE Isère de reconnaissance des libellules et demoiselles (odonates) en trois séances…</span>
      <span class="actus-pied"><span class="actus-date">21 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-21">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-initiation-a-l-herpetologie-amphibiens-reptiles" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation herpéto – Séance théorique reptiles (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le mardi 11 mai 2027 de 18h30 à 21h30, MNEI, Grenoble. Séance théorique consacrée aux reptiles dans le cadre de la formation d'initiation à l'herpétologie de FNE Isère. L'inscription engage à…</span>
      <span class="actus-pied"><span class="actus-date">21 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-21">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/formation-initiation-a-l-herpetologie-amphibiens-reptiles" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Formation herpéto – Séance théorique amphibiens (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le mardi 2 mars 2027 de 18h30 à 21h30, MNEI, Grenoble. Séance théorique consacrée aux amphibiens dans le cadre de la formation d'initiation à l'herpétologie de FNE Isère. L'inscription engage à…</span>
      <span class="actus-pied"><span class="actus-date">21 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.festivalfilmfneisere.org/fragilit%C3%A9-28-nov-20h30" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">40e Festival du Film Nature &amp; Environnement : soirée du 28 novembre</span>
      <span class="actus-texte">Rendez-vous le samedi 28 novembre 2026 de 20h30 à 23h15, Cinéma Le Club, Grenoble. Sixième soirée du 40e Festival du Film Nature &amp; Environnement, thème Fragilité : projections sur le Pic noir, le Castor…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/faune-sauvage/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conférence : que serait la nature sans les loups ? (FNE Savoie)</span>
      <span class="actus-texte">Rendez-vous le mardi 24 novembre 2026 de 19h00 à 21h00, AQCV, Chambéry. Conférence de Gilles Rayé, écologue spécialiste de la faune sauvage, dans le cadre de l'université populaire. Entrée libre. Lien…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/pucage-de-bacs-les-communes-en-cours/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/communaute-du-pays-voironnais.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Puçage de bacs : les communes en cours</span>
      <span class="actus-texte">De novembre 2026 à février 2028, les bacs de collecte à roulettes vont être équipés d’une puce électronique. Les camions de collecte seront également dotés d’un système permettant de reconnaître ces puces…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/actu-ram/tabula-spectacle-de-fin-dannee/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">TABULA Spectacle de fin d’année</span>
      <span class="actus-texte">Chaque année, le Relais Petite Enfance de la Communauté de Communes de la Matheysine propose un spectacle de fin d’année destiné aux familles et aux assistantes maternelles, pour partager un moment…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/le-musee-de-la-prehistoire-vercors-inaugure-son-nouveau-parcours-de-visite" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le musée de la Préhistoire du Vercors inaugure son nouveau parcours de visite</span>
      <span class="actus-texte">Le musée de la Préhistoire du Vercors inaugure son nouveau parcours de visite r_bruyere ven, 20/11/2026 - 10:43 Texte Samedi 14 novembre 2026, de nombreux élus et partenaires se sont réunis pour inaugurer…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/devenez_referent_sentinelles/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/ba894b00980c8ae5c4925098df8f7b2edb3095b395c84271ad-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Devenez référent.e Sentinelles de la nature de la métropole grenobloise !</span>
      <span class="actus-texte">mardi 08 décembre 2026 - 18h à 19h30 - Maison de la Nature et de l'Environnement Grenoble - Vous vous intéressez aux actions de FNE Isère ? Vous souhaitez aller plus loin en nous aidant à traiter les…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/france-nature-environnement-isere/evenements/randonnee-en-montagne-sur-les-traces-de-la-faune-des-alpes" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Sur les traces de la faune des Alpes (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le dimanche 29 novembre 2026 de 10h00 à 15h00, Secteur de Chamrousse. Sortie nature du 40e Festival du Film Nature &amp; Environnement, encadrée par l'Observatoire des carnivores alpins, sur les…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/experienciel-astronomes-Vercors" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Experien'Ciel, des astronomes dans le Vercors</span>
      <span class="actus-texte">Experien'Ciel, des astronomes dans le Vercors r_bruyere ven, 20/11/2026 - 09:18 Texte Dans le cadre de sa Réserve internationale de ciel étoilé , le Parc du Vercors souhaite sensibiliser le plus grand…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/troisieme-edition-de-la-semaine-europeenne-de-la-reduction-des-dechets-pour-bievre-est/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Journée des 3 R : réparer, réutiliser, réemployer (Renage)</span>
      <span class="actus-texte">Rendez-vous le samedi 28 novembre 2026 de 09h00 à 17h00, Salle J. Aluigi, Renage. Journée des 3 R organisée par la commune de Renage et Bièvre Est : ressourcerie itinérante et expositions de 9h à 17h…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/sencabaner-giono-FIFMA-20261204" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">S’encabaner avec Giono au Festival International d’Autrans | 4 décembre</span>
      <span class="actus-texte">S’encabaner avec Giono au Festival International d’Autrans | 4 décembre r_bruyere jeu, 19/11/2026 - 18:47 Texte S’encabaner avec Giono , suite et fin de la saison 2026 au Festival International d’Autrans !…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/tetentaires-cabanes-et-abris" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les têtentaires ont retrouvé le chemin de leurs cabanes et abris !</span>
      <span class="actus-texte">Les têtentaires ont retrouvé le chemin de leurs cabanes et abris ! r_bruyere jeu, 19/11/2026 - 18:32 Texte En 2025, le Parc et la compagnie Tête en terre , accompagnés par la Direction régionale des…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/la-reproduction-des-grands-rapaces-ca-commence" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="/media/sources/parc-naturel-regional-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La reproduction des grands rapaces, ça commence !</span>
      <span class="actus-texte">La reproduction des grands rapaces, ça commence ! r_bruyere jeu, 19/11/2026 - 18:19 Texte Avec ses nombreuses parois rocheuses, le Vercors accueille plusieurs espèces dites « rupestres », dont le cycle de…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-initiation-a-lornithologie-oiseaux-forestiers-3-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/banniere-formation-ornitho.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation « Les oiseaux forestiers – Initiation à l’ornithologie »</span>
      <span class="actus-texte">lundi 08 mars 2027 - 18h30 à 21h30 - MNEI Grenoble - Les formations concoctées par FNE Isère vous proposent d’aller plus loin qu’une sortie classique. Le petit plus « Nature culture » : donner des clés…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-reconnaissance-odonates-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/banniere-formation-odonates.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation « Reconnaissance des libellules »</span>
      <span class="actus-texte">lundi 31 mai 2027 - 18h30 à 21h30 - Maison de la Nature et de l'Environnement Grenoble - Les formations concoctées par FNE Isère vous proposent d’aller plus loin qu’une sortie classique. Le petit plus «…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-herpeto-seance-theorique-reptiles/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/banniere-site-web-formation-herpeto.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation herpéto – Séance théorique reptiles</span>
      <span class="actus-texte">mardi 11 mai 2027 - 18h30-21h30 - MNEI Grenoble - Le département de l’Isère, du fait de la diversité de ses habitats et de ses climats, abrite un grand nombre d’espèces de reptiles et d’amphibiens. Souvent…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/formation-herpeto-seance-theorique-amphibien/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/banniere-site-web-formation-herpeto.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation herpéto – Séance théorique amphibiens</span>
      <span class="actus-texte">mardi 02 mars 2027 - 18h30-21h30 - MNEI Grenoble - Le département de l’Isère, du fait de la diversité de ses habitats et de ses climats, abrite un grand nombre d’espèces de reptiles et d’amphibiens…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/bienvenue-aux-nouvelles-recrues-5/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/copie-de-nouvelles-recrues-20241.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Bienvenue aux nouvelles recrues !</span>
      <span class="actus-texte">Découvrez les portraits de Lucas Teillot, Philia Jost et Sébastien Vales, volontaires en service civique pour nous aider sur la diffusion d'une culture nature, l'animation des Sentinelles de la Nature et…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://symbhi.fr/torrent-de-laiguille-a-biviers-des-travaux-pour-renforcer-la-protection-contre-les-crues/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/UTG_20200513_DR_MAS_CHARTREUSE_002-1024x511.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Torrent de l’Aiguille à Biviers : des travaux pour renforcer la protection contre les crues</span>
      <span class="actus-texte">Sur les contreforts du Saint-Eynard, le torrent de l’Aiguille fait l’objet d’un programme d’aménagement destiné à stabiliser son lit, préserver les ouvrages existants et limiter les risques d’érosion…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-18">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/atelier-danse-parentenfant/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Atelier danse parent/enfant</span>
      <span class="actus-texte">Des activités à partager entre parents et enfants, pour vivre des moments privilégiés et ludiques : c’est l’idée de ces ateliers danse, animés par un danseur professionnel. Mercredi 9 décembre : de 9h à…</span>
      <span class="actus-pied"><span class="actus-date">18 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-11-18">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/technolac-chautagne-maurienne-qui-veut-un-data-center/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/images.jpeg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Technolac, Chautagne, Maurienne : qui veut un Data Center ?</span>
      <span class="actus-texte">Président de CGLE (Chambéry Grand Lac Economie), Luc Berthoud confirme les informations recueillies par FNE Savoie. Oui il y a bien eu des contacts entre deux porteurs de projets juste avant l’été 2026…</span>
      <span class="actus-pied"><span class="actus-date">18 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-17">
    <a class="actus-card-lien" href="https://symbhi.fr/des-rivieres-en-mouvement-partez-a-la-decouverte-du-voyage-des-sediments/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/A5_conf_debat_fred_laval_WEB_page-0001-722x1024.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Des rivières en mouvement : partez à la découverte du voyage des sédiments !</span>
      <span class="actus-texte">Pourquoi trouve-t-on des galets dans le lit des rivières ? D'où viennent-ils ? Comment se déplacent-ils et pourquoi sont-ils indispensables au bon fonctionnement des cours d'eau ? Rendez-vous le 4 décembre…</span>
      <span class="actus-pied"><span class="actus-date">17 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-16">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/une-soiree-pour-comprendre-les-enjeux-de-leau-et-de-lassainissement-de-votre-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée d'information : eau et assainissement sur votre territoire (Bièvre Est)</span>
      <span class="actus-texte">Rendez-vous le mercredi 25 novembre 2026 de 19h00 à 20h00, Salle des mariages, Bizonnes. Soirée d'information et d'échanges sur le service de l'eau et de l'assainissement : fonctionnement du service…</span>
      <span class="actus-pied"><span class="actus-date">16 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-16">
    <a class="actus-card-lien" href="https://symbhi.fr/le-symbhi-inaugure-son-nouveau-siege/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/DJI_0692-1024x576.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Le SYMBHI inaugure son nouveau siège : un lieu pour travailler ensemble et préparer l’avenir</span>
      <span class="actus-texte">Mardi 10 novembre 2026, le SYMBHI a inauguré son nouveau siège à Saint-Martin-d’Hères, en présence de nombreux élus, partenaires institutionnels et agents du syndicat. Un moment clef dans le développement…</span>
      <span class="actus-pied"><span class="actus-date">16 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-15">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/715/45-ici-le-parking-est-presque-gratuit.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/69/715_764_12P-R-Seyssins-Neo-BZEZNIK-Grenoble-Alpes-Metropole.jpg" alt="" data-defaut="/media/sources/grenoble-alpes-metropole.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Ici, le parking est (presque) gratuit !</span>
      <span class="actus-texte">Garer sa voiture en ville sans se ruiner, ça existe... à condition de finir le trajet en tram ou en bus. L'option la plus économique, c'est de stationner dans les P+R. Mode d’emploi.</span>
      <span class="actus-pied"><span class="actus-date">15 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-15">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/sous-les-lampadaires-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Sortie : sous les lampadaires ! (FNE Savoie)</span>
      <span class="actus-texte">Rendez-vous le mardi 24 novembre 2026 de 18h00 à 19h00, Quai Verdun, Chambéry. Sortie de terrain sur la pollution lumineuse dans les rues de Chambéry, animée par FNE Savoie et le service…</span>
      <span class="actus-pied"><span class="actus-date">15 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-14">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/une-soiree-pour-comprendre-les-enjeux-de-leau-et-de-lassainissement-de-votre-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée d'information : eau et assainissement sur votre territoire (Bièvre Est)</span>
      <span class="actus-texte">Rendez-vous le lundi 23 novembre 2026 de 19h00 à 20h00, Salle polyvalente, Colombe. Soirée d'information et d'échanges sur le service de l'eau et de l'assainissement : fonctionnement du service…</span>
      <span class="actus-pied"><span class="actus-date">14 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-13">
    <a class="actus-card-lien" href="https://symbhi.fr/pierre-chatel-reunion-publique-pour-projet-damenagement-de-la-jonche/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Réunion publique : aménagement de la Jonche à Pierre-Châtel (SYMBHI)</span>
      <span class="actus-texte">Rendez-vous le vendredi 20 novembre 2026 de 17h30 à 18h30, Salle des fêtes, Pierre-Châtel. Réunion publique du SYMBHI et de la commune de Pierre-Châtel pour présenter le projet d'aménagement de la Jonche…</span>
      <span class="actus-pied"><span class="actus-date">13 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-13">
    <a class="actus-card-lien" href="https://www.arlysere.fr/information-facturation-de-leau/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Information sur votre facture d’eau</span>
      <span class="actus-texte">Information sur votre facture d'eau.</span>
      <span class="actus-pied"><span class="actus-date">13 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-12">
    <a class="actus-card-lien" href="https://forms.gle/4TdqBRbztPY2UBZs9" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée jeux de FNE Isère</span>
      <span class="actus-texte">Rendez-vous le mercredi 6 janvier 2027 de 18h30 à 20h30, Maison de la Nature, Grenoble. Soirée jeux de FNE Isère : Coexistence (sports de montagne et biodiversité), Au fil de l'eau (truite fario) et…</span>
      <span class="actus-pied"><span class="actus-date">12 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-11-10">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/une-soiree-pour-comprendre-les-enjeux-de-leau-et-de-lassainissement-de-votre-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une soirée pour comprendre les enjeux de l’eau et de l’assainissement de votre territoire</span>
      <span class="actus-texte">D’où vient l’eau que nous consommons ? Comment est-elle acheminée, traitée puis restituée au milieu naturel ? Quels sont les défis à relever pour préserver cette ressource et garantir un service de qualité…</span>
      <span class="actus-pied"><span class="actus-date">10 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-11-10">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/soiree-jeux/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/12/banniere-site.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Soirée jeux !</span>
      <span class="actus-texte">mercredi 06 janvier 2027 - 18h30 à 20h30 - Maison de la Nature GRENOBLE - 🎲 Une soirée pour passer un moment convivial en jouant ! Découvrez un aperçu des jeux qui vous seront proposés pour cette soirée…</span>
      <span class="actus-pied"><span class="actus-date">10 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-11-09">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152284/fr/documentation-technique-sur-l-eau-votre-avis-compte?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Documentation technique sur l'eau : votre avis compte !</span>
      <span class="actus-texte">Afin d'accompagner au mieux les acteurs des territoires face aux défis de l'eau et du changement climatique, l’agence de l’eau produit et diffuse régulièrement des guides méthodologiques, fiches de retour…</span>
      <span class="actus-pied"><span class="actus-date">9 novembre 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-08">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/recherche-lynx/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Projection-conférence : à la recherche du lynx boréal (FNE Savoie)</span>
      <span class="actus-texte">Rendez-vous le samedi 14 novembre 2026 de 20h00 à 22h00, Salle des fêtes, Saint-Jean-d'Arvey. Projection-conférence du collectif Lynx/Loup de Savoie, animée par le naturaliste Yves Jorand, avec le…</span>
      <span class="actus-pied"><span class="actus-date">8 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-08">
    <a class="actus-card-lien" href="https://www.helloasso.com/associations/blairoudeurs-chambery/evenements/loup-biologie-ecologie-les-bases-pour-comprendre-la-bestiole" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conférence : le loup, biologie et écologie (FNE Savoie)</span>
      <span class="actus-texte">Rendez-vous le vendredi 13 novembre 2026 de 19h00 à 21h00, Salle polyvalente, Vérel-Pragondran. Conférence du collectif Lynx/Loup animée par le naturaliste Philippe Poiré, sur la biologie et l'écologie du…</span>
      <span class="actus-pied"><span class="actus-date">8 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-06">
    <a class="actus-card-lien" href="https://symbhi.fr/pierre-chatel-reunion-publique-pour-projet-damenagement-de-la-jonche/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/dji_fly_20261030_104248_233_1793353558076_photo_optimized-1024x576.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Pierre-Châtel : réunion publique pour projet d’aménagement de la jonche</span>
      <span class="actus-texte">Une réunion publique est organisée le vendredi 20 novembre 2026 à 17h30, à la salle des fêtes de Pierre-Châtel, pour présenter aux habitants le projet d’aménagement de la Jonche porté par le SYMBHI et la…</span>
      <span class="actus-pied"><span class="actus-date">6 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-06">
    <a class="actus-card-lien" href="https://symbhi.fr/malentraz-la-digue-confortee-pour-mieux-proteger-le-hameau-des-faures/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/dji_fly_20261030_093856_212_1793349615417_photo_optimized-1024x576.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Malentraz : la digue confortée pour mieux protéger le hameau des Faures</span>
      <span class="actus-texte">À Valjouffrey, au hameau des Faures, le SYMBHI a engagé des travaux de confortement de la digue en rive gauche du Malentraz. L'objectif : consolider deux secteurs fragilisés par l'érosion et préserver le…</span>
      <span class="actus-pied"><span class="actus-date">6 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-05">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/dechets/procedure-inscription-dechetteries/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Procédure inscription déchetteries</span>
      <span class="actus-texte">À partir du 1er janvier 2027, l’accès aux déchetteries de la Communauté de Communes de la Matheysine sera conditionné à une inscription obligatoire sur le site internet dédié. Vous pouvez des à présent…</span>
      <span class="actus-pied"><span class="actus-date">5 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-05">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/appel-a-projet-residence-actions/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Appel à Projet résidence-actions 2027-2029</span>
      <span class="actus-texte">La Communauté de Communes de la Matheysine lance un nouvel appel à candidature pour la nouvelle résidence-actions d’éducation artistique et culturelle 2027-2029 (Culture scientifique Technique et…</span>
      <span class="actus-pied"><span class="actus-date">5 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-04">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/inscription-vehicule-dechetteries-nouvelles-permanences/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Inscription véhicule déchetteries : nouvelles permanences</span>
      <span class="actus-texte">Sans internet, ni smartphone, ni ordinateur… … ou juste besoin d’aide pour inscrire votre véhicule, venez rencontrer l’ambassadrice. En 2026, des permanences sont organisées dans les déchetteries pendant…</span>
      <span class="actus-pied"><span class="actus-date">4 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-04">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/dechets/nouveaute/faq-modernisation-dechetteries/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">FAQ — Modernisation des déchetteries</span>
      <span class="actus-texte">Les déchetteries du territoire se modernisent. À partir de 2027, l’accès se fera via un système de lecture de plaque d’immatriculation. Pour utiliser les déchetteries, vous pourrez inscrire votre véhicule…</span>
      <span class="actus-pied"><span class="actus-date">4 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-11-04">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/revision-allegee-n3-du-plui-de-grand-lac-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/hugo-coulbouee-rea4ygogyke-unsplash-900x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Révision allégée n°3 du PLUi de Grand Lac</span>
      <span class="actus-texte">Contribution de FNE Savoie</span>
      <span class="actus-pied"><span class="actus-date">4 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-11-04">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/changement-climatique-confusion-du-local-a-linternational/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/11/hannah-domsic-2_gjeve_cby-unsplash-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Changement climatique : confusion du local à l’international</span>
      <span class="actus-texte">Relayées et parfois « revisitées » par la plate-forme holidu, spécialiste de la location, les données fournies par une autre plate-forme, world weather online, ont été largement reprises et extrapolées par…</span>
      <span class="actus-pied"><span class="actus-date">4 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-11-03">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/soir%C3%A9e-jeux-le-2011/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée jeux le 20/11</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">3 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-03">
    <a class="actus-card-lien" href="https://www.arlysere.fr/podcasts-pastoralisme/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">À pas de troupeau | Podcasts sur le pastoralisme</span>
      <span class="actus-texte">À l’occasion de l’Année internationale du pastoralisme, la Société d’économie alpestre de la Savoie (SEA73) propose « À pas de troupeau », une série de podcasts à la rencontre de celles et ceux qui font…</span>
      <span class="actus-pied"><span class="actus-date">3 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-11-03">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/chantier-participatif-en-chartreuse-des-plantations-pour-les-bourdons/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Chantier participatif : plantations pour les pollinisateurs en Chartreuse (FNE Isère)</span>
      <span class="actus-texte">Rendez-vous le mardi 10 novembre 2026 de 09h00 à 17h00, Le Sappey-en-Chartreuse. Chantier participatif de plantations sur des parcelles agricoles du Sappey-en-Chartreuse, pour favoriser les pollinisateurs…</span>
      <span class="actus-pied"><span class="actus-date">3 novembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-11-02">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/vercors-terre-de-pastoralisme/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Vercors, Terre de pastoralisme</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">2 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-10-30">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/sortie_nature_ffne26/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/banniere-festival-gp-2026-1.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Sur les traces de la faune des Alpes</span>
      <span class="actus-texte">dimanche 29 novembre 2026 - 10h - 15h Secteur Chamrousse - Et si la montagne vous racontait les secrets de ses habitants les plus discrets ? Dans le cadre du Festival du Film Nature &amp; Environnement, FNE…</span>
      <span class="actus-pied"><span class="actus-date">30 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-10-30">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/journee-neige-artificielle-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/c-helene-taunay-1200x800-1.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">EVENEMENT COMPLET – Journée interassociative – Gestion quantitative de l’eau et aménagement en montagne</span>
      <span class="actus-texte">lundi 30 novembre 2026 - 9h15 à 17h - Maison de la nature et de l'environnement GRENOBLE - Notre fédération souhaite rassembler les réseaux eau, montagne et aménagement du territoire, de FNE AURA, de ses…</span>
      <span class="actus-pied"><span class="actus-date">30 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-10-29">
    <a class="actus-card-lien" href="https://symbhi.fr/isere-amont-curage-de-la-plage-de-depots-n-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/10/20241017_110824-Banc-2-1024x768.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère Amont : curage de la plage de dépôts n° 2</span>
      <span class="actus-texte">En novembre et décembre 2026, l’entreprise NGE interviendra sur la plage de dépôts n° 2, située sur la rive droite de l’Isère, côté Crolles</span>
      <span class="actus-pied"><span class="actus-date">29 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-10-28">
    <a class="actus-card-lien" href="https://symbhi.fr/lac-de-paladru-des-travaux-de-curage-pour-preserver-lalimentation-en-eau-de-la-fure/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/10/dji_fly_20260930_115400_186_1790762070399_photo_optimized-1024x576.jpg" alt="" data-defaut="/media/sources/symbhi-isere-et-drac.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Lac de Paladru : des travaux de curage pour préserver l’alimentation en eau de la Fure</span>
      <span class="actus-texte">À Charavines, le SYMBHI engage, à compter du 26 octobre 2026, des travaux de curage à l’exutoire du lac de Paladru afin de maintenir l’écoulement des eaux vers la Fure. Cette intervention, rendue…</span>
      <span class="actus-pied"><span class="actus-date">28 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-28">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/saint-sorlin-darves-alerte-sur-des-betons-fibres-pas-du-tout-inertes/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/photo-beton-fibre-1.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Saint-Sorlin d’Arves : alerte sur des bétons fibrés pas du tout inertes</span>
      <span class="actus-texte">Durant le mois d’août 2026, des citoyens habitants de St Sorlin d’Arves en Savoie signalent à l’association Vivre et Agir en Maurienne -association adhérente à FNE Savoie- et à Jean-François Coulomme…</span>
      <span class="actus-pied"><span class="actus-date">28 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-28">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/les-enquetes-publiques-et-consultations-en-cours/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/03/debby-hudson-vir-kkzl2eg-unsplash-1200x900.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Les enquêtes publiques et consultations en cours</span>
      <span class="actus-texte">Aidez-nous à faire entendre la voix de la nature dans les enquêtes publiques et consultations proches de chez vous.</span>
      <span class="actus-pied"><span class="actus-date">28 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-10-27">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/isere/sous-les-etoiles/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/pollution-lumineuse.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Sous les étoiles</span>
      <span class="actus-texte">Le 10 octobre dernier s’est tenu l’événement national « Le Jour De La Nuit ». Cet événement, porté par l’association Agir pour l’environnement, rassemble des centaines d’acteurs sur tout le territoire…</span>
      <span class="actus-pied"><span class="actus-date">27 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-10-27">
    <a class="actus-card-lien" href="https://www.arlysere.fr/animations-seniors-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Animations Seniors | Nov. – Déc. 2026</span>
      <span class="actus-texte">Découvrez le programme de novembre et décembre 2026 ! Le CIAS d’Arlysère dévoile son nouveau programme d’animations destiné aux personnes de 60 ans et plus, pour les mois de novembre et décembre 2026. Au…</span>
      <span class="actus-pied"><span class="actus-date">27 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-27">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/gorges-du-sierroz-2-2-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Sortie nature : les gorges du Sierroz (FNE Savoie)</span>
      <span class="actus-texte">Rendez-vous le dimanche 1 novembre 2026 de 14h00 à 16h00, Grésy-sur-Aix. Balade d'observation le long du Sierroz, à la découverte du patrimoine culturel et naturel du site classé. Dès 10 ans ; 4 € adultes…</span>
      <span class="actus-pied"><span class="actus-date">27 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-27">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/faune-sauvage/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/pexels-nicky-8451212_edited-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Que serait la nature sans les loups ?</span>
      <span class="actus-texte">mardi 24 novembre 2026 - De 19h à 21h - AQCV CHAMBÉRY - Conférence</span>
      <span class="actus-pied"><span class="actus-date">27 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-27">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/recherche-lynx/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/04/european-lynx-snowy-forest-winter-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">A LA RECHERCHE DU LYNX BOREAL</span>
      <span class="actus-texte">samedi 14 novembre 2026 - De 20h à 22h - Salle des fêtes ST JEAN D'ARVEY - Projection-conférence</span>
      <span class="actus-pied"><span class="actus-date">27 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/projet-de-veloroute-via-maurienne/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/snap-wander-q06s28o8uu0-unsplash-1200x676.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Projet de véloroute « Via Maurienne »</span>
      <span class="actus-texte">Enquête publique</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/chantier-participatif-en-chartreuse-des-plantations-pour-les-bourdons/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/img_20260603_093512026_hdr-1200x900.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Chantier participatif en Chartreuse : des plantations pour les bourdons !</span>
      <span class="actus-texte">mardi 10 novembre 2026 - 9h-17h Le Sappey en Chartreuse - Envie de participer de façon concrète pour préserver les pollinisateurs en Chartreuse ? Rejoignez-nous pour une journée de chantier participatif au…</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/a-partir-du-26-octobre-2026-les-decheteries-passent-a-lheure-dhiver/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette" src="https://www.bievre-est.fr/wp-content/uploads/2026/10/horaires-decheteries-hiver_Page_1-1024x500.jpg" alt="" data-defaut="/media/sources/cc-bievre-est.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">A partir du 26 octobre 2026, les déchèteries passent à l’heure d’hiver</span>
      <span class="actus-texte">Du 26 octobre 2026 au 26 mars 2027, les trois déchèteries de Bièvre Est passent en horaires d’hiver. lundi 13h30 à 16h30 mardi 9h à 12h30 mercredi 9h à 12h30 et 13h30 à 16h30 jeudi fermé vendredi 9h à…</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/le-mag-n105-octobre-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le Mag n°105 | Octobre 2026</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-21">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/inauguration-du-transport-%C3%A0-la-demande-1/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Inauguration du transport à la demande solidaire</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">21 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-21">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/soiree-loup/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2024/11/jannik-selz-d_4emweesxu-unsplash-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">LOUP : biologie, écologie, les bases pour comprendre…. la bestiole !</span>
      <span class="actus-texte">vendredi 13 novembre 2026 - De 19h à 21h - Salle polyvalente Vérel-Pragondran - Conférence</span>
      <span class="actus-pied"><span class="actus-date">21 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-10-20">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/soiree-douverture-du-40e-festival-du-film-nature-environnement-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/banniere-festival-gp-2026.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Soirée de clôture du 40e Festival du Film Nature &amp; Environnement</span>
      <span class="actus-texte">dimanche 29 novembre 2026 - 16h30 - 18h30 - Cinéma-Théâtre Le Jeu de Paume Vizille - Septième et dernière soirée de ce festival sur le thème MONTAGNE ALPES, avec la projection de "2000 jours au paradis"…</span>
      <span class="actus-pied"><span class="actus-date">20 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Isère" data-jour="2026-10-20">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/festival-film-nature-environnement-soiree-28-novembre/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">FNE Isère</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/10/banniere-festival-gp-2026.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">40e Festival du Film Nature &amp; Environnement : Soirée du 28 novembre</span>
      <span class="actus-texte">samedi 28 novembre 2026 - 20h30 - 23h15 - Cinéma Le Club Grenoble - Sixième soirée de ce festival sur le thème de la "FRAGILITÉ". Ce soir, le naturalisme est à l'honneur avec trois projections traitant…</span>
      <span class="actus-pied"><span class="actus-date">20 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-20">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/o%C3%B9-vont-nos-ordures-m%C3%A9nag%C3%A8res/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Où vont nos ordures ménagères ?</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">20 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-19">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/la-pollution-lumineuse-et-le-lac-du-bourget/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Sortie nocturne : pollution lumineuse et lac du Bourget (FNE Savoie)</span>
      <span class="actus-texte">Rendez-vous le mardi 27 octobre 2026 de 18h00 à 19h00, Port de Charpignat, Le Bourget-du-Lac. Sortie nocturne sur le port de Charpignat pour découvrir le compromis trouvé entre éclairage et préservation de…</span>
      <span class="actus-pied"><span class="actus-date">19 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-19">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/bievre-est-et-le-festival-les-forestivites/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les Forestivités : atelier IBP Kids en forêt</span>
      <span class="actus-texte">Rendez-vous le mercredi 28 octobre 2026 de 14h30 à 16h30, Châbons. Atelier IBP Kids (indice de biodiversité potentielle) en forêt de Châbons, dans le cadre du festival Les Forestivités. Lien…</span>
      <span class="actus-pied"><span class="actus-date">19 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-10-19">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/controle-dechetterie/creation-de-compte-acces-dechetterie/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-la-matheysine.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Création de compte accès déchetterie</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">19 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-16">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/cet-hiver-habillez-votre-compteur-deau/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Cet hiver, habillez votre compteur d'eau !</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">16 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-16">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/rapport-annuel-sur-le-prix-et-la-qualit%C3%A9-des-services-publics-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Rapport annuel sur le prix et la qualité des services publics 2025</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">16 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-14">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/gorges-du-sierroz-2-2-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2024/04/gorgessierroz-14-900x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Gorges du Sierroz</span>
      <span class="actus-texte">dimanche 01 novembre 2026 - De 14h à 16h Grésy-sur-Aix - sortie nature</span>
      <span class="actus-pied"><span class="actus-date">14 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-14">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/bievre-est-et-le-festival-les-forestivites/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les Forestivités : balade commentée des milieux humides en forêt</span>
      <span class="actus-texte">Rendez-vous le vendredi 23 octobre 2026 de 10h00 à 12h00, ENS du Mas des Béroudières, Saint-Didier-de-Bizonnes. Balade commentée « À la découverte des milieux humides en forêt » à l'Espace naturel sensible…</span>
      <span class="actus-pied"><span class="actus-date">14 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-13">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/bievre-est-et-le-festival-les-forestivites/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les Forestivités : lecture Cultipouce « Promenons-nous dans les bois »</span>
      <span class="actus-texte">Rendez-vous le mercredi 21 octobre 2026 de 10h00 à 10h20, Médiathèque de la Fée Verte, Le Grand-Lemps. Lecture Cultipouce « Promenons-nous dans les bois » à la médiathèque de la Fée Verte, dans le cadre du…</span>
      <span class="actus-pied"><span class="actus-date">13 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-12">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/les-d%C3%A9ch%C3%A8teries-changent-dhoraires-douverture/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-du-massif-du-vercors.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les déchèteries changent d'horaires d'ouverture</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">12 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-11">
    <a class="actus-card-lien" href="https://framaforms.org/15-octobre-webinaire-livret-eau-et-neige-artificielle-1789633804" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Webinaire : présentation du livret « Eau et Neige artificielle » (FNE)</span>
      <span class="actus-texte">Rendez-vous le jeudi 15 octobre 2026 de 18h00 à 19h30, En ligne. Webinaire de présentation du livret « Eau et Neige artificielle » sur la gestion quantitative de l'eau et la neige artificielle, par les…</span>
      <span class="actus-pied"><span class="actus-date">11 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-09">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/bievre-est-et-le-festival-les-forestivites/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les Forestivités : projection du film « Le Chêne » (Bièvre Est)</span>
      <span class="actus-texte">Rendez-vous le samedi 17 octobre 2026 de 14h30 à 15h30, Médiathèque de la Fée Verte, Le Grand-Lemps. Projection du film documentaire « Le Chêne » à la médiathèque de la Fée Verte, dans le cadre du festival…</span>
      <span class="actus-pied"><span class="actus-date">9 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/solideo-alpes-2030/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/01/douglas-schneiders-xnsmql-kyk-unsplash-673x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Solideo Alpes 2030</span>
      <span class="actus-texte">Ouvrages olympiques</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/enquete-publique-installations-classees-modane/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2023/04/jonny-caspari-carriere-unsplash-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Enquête publique installations classées MODANE</span>
      <span class="actus-texte">ARRÊTÉ PRÉFECTORAL DU 05 AOUT 2026 ICPE 2026.065</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/collectif-lynx-loup-2-2-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2024/11/jannik-selz-d_4emweesxu-unsplash-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">COLLECTIF LYNX / LOUP</span>
      <span class="actus-texte">mardi 17 novembre 2026 - De 18h à 20h - Salle Raoul Villot LA MOTTE SERVOLEX - Réunion</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152035/fr/le-comite-de-bassin-rhone-mediterranee-se-reunit-dans-un-contexte-hydrologique-degrade?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le comité de bassin Rhône-Méditerranée se réunit dans un contexte hydrologique dégradé</span>
      <span class="actus-texte">Le comité de bassin Rhône-Méditerranée s’est réuni, ce jeudi 8 octobre 2026, sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence d’Étienne GUYOT…</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152031/fr/reunion-du-comite-de-bassin-rhone-mediterranee-dans-un-contexte-hydrologique-degrade?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Réunion du comité de bassin Rhône-Méditerranée dans un contexte hydrologique dégradé</span>
      <span class="actus-texte">Le comité de bassin Rhône-Méditerranée s’est réuni, ce jeudi 8 octobre 2026, sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence d’Étienne GUYOT…</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/delais-paiement-factures-eau/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Délais paiement factures eau</span>
      <span class="actus-texte">Pour les factures d’eau reçues en boîtes aux lettres après le 12 octobre, la date d’échéance pour le règlement est exceptionnellement fixée au 15 novembre, contrairement à la date du 23 octobre indiquée…</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://docs.google.com/forms/d/e/1FAIpQLSelcoQKLRk_v9ikC7tbx5w9GS_3QXH_R-qwbCSIC1UBpIpRxg/viewform" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Animation « Prevento » : comprendre les risques naturels (CC de l'Oisans)</span>
      <span class="actus-texte">Rendez-vous le mardi 13 octobre 2026 de 09h00 à 17h00, Maison de l'Oisans et du PNE, salle des Uissans. Animation ludique gratuite sur inscription autour du jeu « Prevento » pour comprendre les risques…</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-06">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/bievre-est-et-le-festival-les-forestivites/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette" src="https://www.bievre-est.fr/wp-content/uploads/2026/10/26_10_FORESTIVITES-AFFICHE-724x1024.png" alt="" data-defaut="/media/sources/cc-bievre-est.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Bièvre Est et le festival “Les Forestivités”</span>
      <span class="actus-texte">Les Forestivités est un festival qui propose un programme riche en animations, visites, rencontres et ateliers pour plonger dans l’univers de la forêt et du bois local dans tout l’Isère. Le fil conducteur…</span>
      <span class="actus-pied"><span class="actus-date">6 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-05">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/vigilance-secheresse/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Izeaux : vigilance sécheresse</span>
      <span class="actus-texte">Izeaux : sécheresse ! Appel aux usagers de l’eau potable La commune d’Izeaux est placée en restriction sécheresse niveau CRISE (niveau le plus haut) depuis le 13/07/2026. Du fait de l’absence de pluies…</span>
      <span class="actus-pied"><span class="actus-date">5 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-30">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/sous-les-lampadaires-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/09/affiche20261124-849x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Sous les lampadaires !</span>
      <span class="actus-texte">mardi 24 novembre 2026 - 18h - Quai Verdun CHAMBERY - Sortie sur le terrain</span>
      <span class="actus-pied"><span class="actus-date">30 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-30">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/la-pollution-lumineuse-et-le-lac-du-bourget/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2024/09/portcharpignat_lbdl_n-2-1200x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">La pollution lumineuse et le lac du Bourget : un bon exemple</span>
      <span class="actus-texte">mardi 27 octobre 2026 - De 18h à 19h - Port de Charpignat Le Bourget du Lac - Sortie nocturne</span>
      <span class="actus-pied"><span class="actus-date">30 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-30">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/eaux-traitees-des-stations-depuration-la-renovation-de-la-galerie-devacuation-pas-neutre-pour-la-sante-du-lac-du-bourget/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/09/35df13e6-a38d-4e58-aa8d-d367e7210b43-1200x540.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Eaux traitées des stations d’épuration : la rénovation de la galerie d’évacuation pas neutre pour la santé du lac du Bourget</span>
      <span class="actus-texte">Le camping du Bourget-du-Lac, en bord de la Leysse et du lac a été fermé depuis dimanche soir 27 septembre. Le lendemain lundi, 200 mètres en amont, la Leysse commençait à mousser. La grande lessive…</span>
      <span class="actus-pied"><span class="actus-date">30 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-09-29">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/09/29/journee-nationale-de-la-resilience-actions-en-oisans/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Journée nationale de la résilience : actions en Oisans</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">29 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-09-25">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/07/29/rencontres-de-leconomie-territoriale-en-oisans/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">6es Rencontres de l'Économie Territoriale en Oisans</span>
      <span class="actus-texte">Rendez-vous le mardi 29 septembre 2026 de 09h00 à 14h00, Foyer municipal, Le Bourg-d'Oisans. 6es Rencontres de l'Économie Territoriale en Oisans : tables rondes sur vivre et travailler en montagne et sur…</span>
      <span class="actus-pied"><span class="actus-date">25 septembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-23">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/fne-savoie-appelle-a-rejoindre-la-marche-du-26-septembre-pour-le-climat-le-vivant-la-paix-et-la-justice-sociale/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/09/markus-spiske-izyjzbwxfya-unsplash-1200x800.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">FNE Savoie appelle à rejoindre la marche du 26 septembre pour le climat, le vivant, la paix et la justice sociale</span>
      <span class="actus-texte">Après l’été que nous venons de vivre, il est plus que jamais temps d’agir. FNE Savoie sera présente à Chambéry : venez toutes et tous nous rejoindre, seuls ou en famille !</span>
      <span class="actus-pied"><span class="actus-date">23 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-09-23">
    <a class="actus-card-lien" href="https://www.arlysere.fr/ateliers-numeriques-septembre-et-decembre-2026-sur-le-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Ateliers numériques | Septembre- décembre sur le territoire</span>
      <span class="actus-texte">Venez participer à nos ateliers numériques ! Ils sont ouverts à l'ensemble des habitants de notre territoire. Inscrivez-vous !</span>
      <span class="actus-pied"><span class="actus-date">23 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-09-22">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/fne-savoie-appelle-a-rejoindre-la-marche-du-26-septembre-pour-le-climat-le-vivant-la-paix-et-la-justice-sociale/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Albertville : marche du 26 septembre pour le climat, le vivant et la justice sociale</span>
      <span class="actus-texte">Rendez-vous le samedi 26 septembre 2026 de 14h00 à 15h00, Hôtel de ville, Albertville. Rassemblement à 14h devant l'hôtel de ville. FNE Savoie appelle à rejoindre la marche. Lien…</span>
      <span class="actus-pied"><span class="actus-date">22 septembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-22">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/microcentrale-hydroelectrique-sur-le-reclard-aval/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2024/03/img20230707135939-675x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Microcentrale hydroélectrique sur le Reclard aval</span>
      <span class="actus-texte">CHAMPAGNY EN VANOISE et LE PLANAY</span>
      <span class="actus-pied"><span class="actus-date">22 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-09-21">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/fne-savoie-appelle-a-rejoindre-la-marche-du-26-septembre-pour-le-climat-le-vivant-la-paix-et-la-justice-sociale/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Saint-Jean-de-Maurienne : marche du 26 septembre pour le climat, le vivant et la justice sociale</span>
      <span class="actus-texte">Rendez-vous le samedi 26 septembre 2026 de 10h30 à 11h30, Champ de foire, Saint-Jean-de-Maurienne. Rassemblement à 10h30 au champ de foire. FNE Savoie appelle à rejoindre la marche. Lien…</span>
      <span class="actus-pied"><span class="actus-date">21 septembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-17">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/bonne-nouvelle-a-aix-les-bains/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/07/photo1.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Bonne nouvelle à Aix-les-Bains !</span>
      <span class="actus-texte">Est-ce la pétition (qui a obtenu autour de 5500 signatures) ? La canicule ? La présence des oiseaux ? L’action de certains élus réticents au projet d’agrandissement du parking compromettant la vie de 6…</span>
      <span class="actus-pied"><span class="actus-date">17 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-09-17">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/apero-benevoles-4-2-2-2-2-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Apéro bénévoles de FNE Savoie</span>
      <span class="actus-texte">Rendez-vous le lundi 21 septembre 2026 de 18h30 à 19h30, Local FNE Savoie, Chambéry. Apéro de présentation des actions de FNE Savoie et des missions bénévoles possibles (Sentinelles, mares, appui…</span>
      <span class="actus-pied"><span class="actus-date">17 septembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-09-17">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/fne-savoie-appelle-a-rejoindre-la-marche-du-26-septembre-pour-le-climat-le-vivant-la-paix-et-la-justice-sociale/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Chambéry : marche du 26 septembre pour le climat, le vivant et la justice sociale</span>
      <span class="actus-texte">Rendez-vous le samedi 26 septembre 2026 de 14h00 à 18h00, Parc du Verney, Chambéry. Rassemblement à 14h au parc du Verney avec animations, suivi à 16h d'une assemblée citoyenne et de 16h30 à 18h d'ateliers…</span>
      <span class="actus-pied"><span class="actus-date">17 septembre 2026</span><span class="actus-sous-tag">Événement</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-16">
    <a class="actus-card-lien" href="https://www.fne-aura.org/actualites/savoie/projet-dune-unite-de-pompage-turbinage-du-mont-du-chat-un-dossier-tres-electrique/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/09/20250625_105522-1200x540.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Projet d’une unité de pompage-turbinage du Mont-du-Chat : un dossier très électrique !</span>
      <span class="actus-texte">Une Station de Transfert d’Energie par Pompage (STEP), au doux nom de BatChaO, est en projet sur la montagne du Mont-du-Chat au-dessus du Bourget-du-Lac.</span>
      <span class="actus-pied"><span class="actus-date">16 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-16">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/apero-benevoles-4-2-2-2-2-2-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2023/10/shane-rounce-dnkonxqti3c-unsplash-795x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Apéro bénévoles</span>
      <span class="actus-texte">lundi 21 septembre 2026 - A 18h30 - Local FNE Savoie CHAMBERY - Venez découvrir les actions de FNE Savoie et échangez avec nous sur vos motivations, vous trouverez sûrement une mission qui vous plaît pour…</span>
      <span class="actus-pied"><span class="actus-date">16 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-14">
    <a class="actus-card-lien" href="https://www.fne-aura.org/evenement/webinaire-presentation-du-livret-eau-et-neige-artificielle-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2026/09/plaquette-neige-artificielle-.png" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Webinaire – Présentation du livret « Eau et Neige artificielle »</span>
      <span class="actus-texte">jeudi 15 octobre 2026 - 18h à 19H30 En ligne - Découvrez notre nouveau livret sur la gestion quantitative de l'eau et la neige artificielle et échangeons sur les enjeux environnementaux que soulève la…</span>
      <span class="actus-pied"><span class="actus-date">14 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="FNE Savoie" data-jour="2026-09-14">
    <a class="actus-card-lien" href="https://www.fne-aura.org/nos-avis/savoie/projet-de-microcentrale-electrique-sur-le-torrent-du-bugeon-portee-par-la-sem-des-demoiselles/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">FNE Savoie</span>
      <img class="actus-vignette" src="https://www.fne-aura.org/uploads/2025/01/img20230707135852-675x1200.jpg" alt="" data-defaut="https://www.fne-aura.org/uploads/2019/08/logo-header-savoie.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Projet de microcentrale électrique sur le torrent du Bugeon portée par la SEM des Demoiselles</span>
      <span class="actus-texte">Commune de St François Longchamp</span>
      <span class="actus-pied"><span class="actus-date">14 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-09-09">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/09/09/atelier-facturation-electronique/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Atelier facturation électronique</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">9 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-09-07">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/ticket-culture-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-bievre-est.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Ticket Culture 2026</span>
      <span class="actus-texte">Le festival Ticket culture approche à grands pas ! La billetterie du Ticket culture ouvrira le samedi 3 octobre en ligne et sur place à partir de 14h à la médiathèque La Fée verte. Pour bien débuter ce…</span>
      <span class="actus-pied"><span class="actus-date">7 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-09-03">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/09/03/grandir-en-oisans-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Grandir en Oisans</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">3 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-08-31">
    <a class="actus-card-lien" href="https://www.arlysere.fr/complementaire-sante/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une complémentaire santé accessible à tous !</span>
      <span class="actus-texte">Afin de faciliter l’accès à une complémentaire santé adaptée et à des tarifs maîtrisés, Arlysère, en partenariat avec la mutuelle savoyarde Entre Nous, propose deux dispositifs : « Mutuelle intercommunale…</span>
      <span class="actus-pied"><span class="actus-date">31 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-08-26">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/08/26/conference-logement-a-livet-et-gavet/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conférence logement à Livet-et-Gavet</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">26 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-08-24">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151694/fr/emmanuel-donnaint-nouveau-directeur-en-rhone-alpes-de-l-agence-de-l-eau?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Emmanuel Donnaint, nouveau directeur en Rhône-Alpes de l’agence de l’eau</span>
      <span class="actus-texte">Emmanuel Donnaint, ingénieur divisionnaire de l’Industrie et des Mines, est le nouveau directeur de la délégation de l’agence de l’eau Rhône Méditerranée Corse à Lyon depuis le 1er juillet dernier. Il…</span>
      <span class="actus-pied"><span class="actus-date">24 août 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-08-06">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/08/06/ateliers-lego/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Ateliers LEGO</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">6 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-07-29">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/07/29/rencontres-de-leconomie-territoriale-en-oisans/" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/cc-de-l-oisans.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Rencontres de l’Économie Territoriale en Oisans</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">29 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-07-23">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/signature-dune-convention-de-partenariat-entre-leptb-isere-et-edf-hydro-alpes/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/07/convention_EDF_EPTB_isere_1-scaled.jpg" alt="" data-defaut="/media/sources/eptb-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Signature d’une convention de partenariat entre l’EPTB Isère et EDF HYDRO Alpes</span>
      <span class="actus-texte">Le mercredi 22 juillet 2026, Christophe REVIL, Président de l’EPTB Isère et Vincent RIVIERE, Directeur de l’unité EDF Hydro Alpes ont signé une convention cadre de partenariat entre HYDRO Alpes et l’EPTB…</span>
      <span class="actus-pied"><span class="actus-date">23 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-07-23">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/christophe-revil-elu-president-de-leptb-isere/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/07/comite_syndical_EPTB_isere_juil_26-scaled.jpg" alt="" data-defaut="/media/sources/eptb-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Christophe Revil, élu Président de l’EPTB Isère</span>
      <span class="actus-texte">Réuni pour la première fois dans sa nouvelle composition, le comité syndical de l'EPTB Isère s'est tenu ce lundi 16 juillet 2026</span>
      <span class="actus-pied"><span class="actus-date">23 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151504/fr/le-brgm-et-l-agence-de-l-eau-rhone-mediterranee-corse-renforcent-leur-partenariat-pour-preserver-les-ressources-en-eau-face-au-changement-climatique?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le BRGM et l’agence de l’eau Rhône Méditerranée Corse renforcent leur partenariat pour préserver les ressources en eau face au changement climatique</span>
      <span class="actus-texte">Catherine Lagneau, Présidente-Directrice générale du BRGM (Bureau de Recherches Géologiques et Minières) et Nicolas Mourlon, Directeur général de l’Agence de l’eau Rhône Méditerranée Corse ont signé le 9…</span>
      <span class="actus-pied"><span class="actus-date">16 juillet 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151502/fr/le-brgm-et-l-agence-de-l-eau-rhone-mediterranee-corse-renforcent-leur-partenariat-pour-la-preservation-des-ressources-en-eau-face-au-changement-climatique?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le BRGM et l’agence de l’eau Rhône Méditerranée Corse renforcent leur partenariat pour la préservation des ressources en eau face au changement climatique</span>
      <span class="actus-texte">Catherine Lagneau, Présidente-Directrice générale du BRGM (Bureau de Recherches Géologiques et Minières) et Nicolas Mourlon, Directeur général de l’Agence de l’eau Rhône Méditerranée Corse ont signé le 9…</span>
      <span class="actus-pied"><span class="actus-date">16 juillet 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-03">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151377/fr/conseil-d-administration-de-l-agence-de-l-eau-bilan-2025-et-vote-du-budget-rectificatif-2026-pour-la-gestion-de-l-eau?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil d’administration de l’agence de l'eau : bilan 2025 et vote du budget rectificatif 2026 pour la gestion de l’eau</span>
      <span class="actus-texte">Ce vendredi 3 juillet, le conseil d’administration de l’agence de l’eau Rhône Méditerranée Corse s’est réuni pour la première fois sous la présidence du préfet Etienne Guyot, préfet de la région…</span>
      <span class="actus-pied"><span class="actus-date">3 juillet 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-02">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151367/fr/le-comite-de-bassin-rhone-mediterranee-s-engage-pour-l-avenir-de-l-eau-dans-les-territoires?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le comité de bassin Rhône-Méditerranée s’engage pour l’avenir de l’eau dans les territoires</span>
      <span class="actus-texte">Réuni ce jour sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence de Etienne GUYOT, préfet de la région Auvergne-Rhône-Alpes, préfet coordonnateur du…</span>
      <span class="actus-pied"><span class="actus-date">2 juillet 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-02">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151364/fr/le-comite-de-bassin-rhone-mediterranee-s-engage-pour-l-avenir-de-l-eau-et-l-habitabilite-des-territoires?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le comité de bassin Rhône-Méditerranée s’engage pour l’avenir de l’eau et l'habitabilité des territoires</span>
      <span class="actus-texte">Réuni ce jour sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence de Etienne GUYOT, préfet de la région Auvergne-Rhône-Alpes, préfet coordonnateur du…</span>
      <span class="actus-pied"><span class="actus-date">2 juillet 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-06-29">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/situation-de-secheresse-sur-le-bassin-versant-de-lisere/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/06/fiche_vigilance.png" alt="" data-defaut="/media/sources/eptb-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Situation de sécheresse sur le bassin versant de l’Isère</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">29 juin 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-26">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151248/fr/l-agence-de-l-eau-devoile-le-palmares-2026-de-la-distinction-ecologique-riviere-en-bon-etat?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">L’agence de l’eau dévoile le palmarès 2026 de la distinction écologique "Rivière en bon état"</span>
      <span class="actus-texte">L’agence de l’eau récompense tous les 2 ans les acteurs des territoires engagés dans la préservation de leurs milieux aquatiques en décernant la distinction "Rivière en bon état" aux cours d’eau des…</span>
      <span class="actus-pied"><span class="actus-date">26 juin 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-26">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151243/fr/l-agence-de-l-eau-rhone-mediterranee-corse-devoile-le-palmares-2026-de-la-distinction-ecologique-riviere-en-bon-etat?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">L’agence de l’eau Rhône Méditerranée Corse dévoile le palmarès 2026 de la distinction écologique "Rivière en bon état"</span>
      <span class="actus-texte">L’agence de l’eau récompense tous les 2 ans les acteurs des territoires engagés dans la préservation de leurs milieux aquatiques en décernant la distinction "Rivière en bon état" aux cours d’eau des…</span>
      <span class="actus-pied"><span class="actus-date">26 juin 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151022/fr/plan-de-bassin-d-adaptation-au-changement-climatique-amplifier-massivement-l-action?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Plan de bassin d'adaptation au changement climatique : amplifier massivement l'action</span>
      <span class="actus-texte">Le changement climatique impacte fortement les ressources en eau et les milieux aquatiques, en particulier sur le bassin Rhône-Méditerranée qui couvre le quart sud-est de la France. Tous les territoires…</span>
      <span class="actus-pied"><span class="actus-date">16 juin 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151019/fr/bilan-a-2-ans-du-plan-de-bassin-d-adaptation-au-changement-climatique-en-rhone-mediterranee-changer-de-braquet-et-amplifier-massivement-l-action?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Bilan à 2 ans du plan de bassin d’adaptation au changement climatique en Rhône-Méditerranée : changer de braquet et amplifier massivement l'action</span>
      <span class="actus-texte">Le changement climatique impacte fortement les ressources en eau et les milieux aquatiques, en particulier sur le bassin Rhône-Méditerranée qui couvre le quart sud-est de la France. Tous les territoires…</span>
      <span class="actus-pied"><span class="actus-date">16 juin 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-05-05">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/une-premiere-etude-portee-par-leptb-isere-pour-une-vision-globale-et-partagee-de-la-ressource-en-eau/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/eptb-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une première étude portée par l’EPTB Isère, pour une vision globale et partagée de la ressource en eau</span>
      <span class="actus-texte">Le 27 janvier 2026 s’est tenue, à Barraux (38), la première réunion du comité de suivi de l’étude sur la ressource en eau à l’échelle du bassin versant de l’Isère, portée par l’EPTB</span>
      <span class="actus-pied"><span class="actus-date">5 mai 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-04-21">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_150740/fr/julie-colomb-est-la-nouvelle-directrice-de-l-agence-de-l-eau-a-montpellier?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Julie Colomb est la nouvelle directrice de l'agence de l'eau à Montpellier</span>
      <span class="actus-texte">Julie Colomb, ingénieure en chef des ponts, des eaux et des forêts, est la nouvelle directrice de la délégation de l’agence de l’eau Rhône Méditerranée Corse à Montpellier depuis le 16 mars dernier. Elle…</span>
      <span class="actus-pied"><span class="actus-date">21 avril 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-04-21">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_150733/fr/julie-colomb-nouvelle-directrice-de-l-agence-de-l-eau-a-montpellier?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Julie Colomb, nouvelle directrice de l’agence de l’eau à Montpellier</span>
      <span class="actus-texte">Julie Colomb, ingénieure en chef des ponts, des eaux et des forêts, est la nouvelle directrice de la délégation de l’agence de l’eau Rhône Méditerranée Corse à Montpellier depuis le 16 mars dernier. Elle…</span>
      <span class="actus-pied"><span class="actus-date">21 avril 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-04-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_150713/fr/l-agence-de-l-eau-soutient-27-projets-de-paiements-pour-services-environnementaux?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/agence-de-l-eau-rhone-mediterranee-corse.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">L'agence de l'eau soutient 27 projets de paiements pour services environnementaux</span>
      <span class="actus-texte">L’agence de l’eau a sélectionné 27 projets de Paiements pour Services Environnementaux (PSE), portés majoritairement par des collectivités. Ces dernières auront pour rôle d’accompagner les exploitations…</span>
      <span class="actus-pied"><span class="actus-date">16 avril 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-03-21">
    <a class="actus-card-lien" href="https://nuage.parlement-isere.org/index.php/s/J8rWSaQkPF3EeDe" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La déambulation au bord de l'Isère en vidéo</span>
      <span class="actus-texte">Le 21 mars 2026, le Parlement a déambulé le long de l'Isère, à la veille de sa troisième session consacrée aux usages de l'eau. La vidéo de la journée est en ligne. Elle montre l'approche du collectif…</span>
      <span class="actus-pied"><span class="actus-date">21 mars 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-11-18">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/premier-comite-de-concertation-reuni-par-letablissement-public-territorial-de-bassin-de-la-riviere-isere/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2025/11/IMG_4174-scaled.jpg" alt="" data-defaut="/media/sources/eptb-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Premier comité de concertation réuni par l’Etablissement Public Territorial du Bassin versant de l’Isère</span>
      <span class="actus-texte">Le 12 novembre 2025, le tout premier comité de concertation du bassin versant de l’Isère s’est réuni dans l’hémicycle du Département de l’Isère. Cette rencontre a rassemblé plus d’une trentaine de…</span>
      <span class="actus-pied"><span class="actus-date">18 novembre 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-07-21">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/signature-de-laccord-cadre-entre-leptb-isere-et-lagence-de-leau-rhone-mediterranee-corse/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2025/07/20250710_165343-1024x778.jpg" alt="" data-defaut="/media/sources/eptb-isere.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Signature de l’accord-cadre entre l’EPTB Isère et l’Agence de l’eau Rhône Méditerranée Corse</span>
      <span class="actus-texte">Le jeudi 10 juillet à Grand-Aigueblanche, l’EPTB Isère (Établissement Public Territorial du bassin versant de l’Isère) et l’Agence de l’eau Rhône Méditerranée Corse ont officialisé la signature d’un…</span>
      <span class="actus-pied"><span class="actus-date">21 juillet 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-07-21">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/conseil-syndical-du-2-juillet-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/eptb-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil Syndical du 2 juillet 2025</span>
      <span class="actus-texte">Présentation du comité syndical de l’EPTB Isère du 2 juillet 2025</span>
      <span class="actus-pied"><span class="actus-date">21 juillet 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-05-12">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/conseil-syndical-du-26-mars-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/eptb-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil Syndical du 26 mars 2025</span>
      <span class="actus-texte">Réuni le 26 mars 2025, le comité syndical de l’EPTB Isère a adopté une série de décisions structurantes pour l’année à venir</span>
      <span class="actus-pied"><span class="actus-date">12 mai 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2025-03-22">
    <a class="actus-card-lien" href="https://parlement-isere.org/pages/sessions/deuxieme_session/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La Déclaration des droits de la rivière Isère</span>
      <span class="actus-texte">Présentée et lue lors de la deuxième session, le 22 mars 2025, la Déclaration des droits de la rivière Isère reconnaît la rivière comme sujet de droit. Elle est le fruit de la commission juridique et reste…</span>
      <span class="actus-pied"><span class="actus-date">22 mars 2025</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-02-02">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/installation-de-leptb-isere-le-21-janvier-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/sources/eptb-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Installation de l’EPTB Isère le 21 janvier 2025</span>
      <span class="actus-texte actus-texte--vide"><em>(aucune description fournie)</em></span>
      <span class="actus-pied"><span class="actus-date">2 février 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme enregistrée">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non enregistrée</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Écarter cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">écarter</span>
      </button>
    </div>
  </div>
  </div>
  <nav id="actus-pagination" class="actus-pagination" aria-label="Pagination"></nav>
  <p class="actus-vide" hidden>Aucun article pour cette sélection.</p>

  <details class="actus-info">
    <summary>Gérer votre profil de lecture</summary>
    <p>Vos réglages (actualités enregistrées, actualités écartées, sources affichées, période affichée) sont enregistrés dans votre navigateur, sur cet appareil. Rien n'est envoyé au Parlement.</p>
    <p>Ils ne suivent pas d'un appareil à l'autre : un autre navigateur, un autre ordinateur ou un autre téléphone a ses propres réglages. Et si vous effacez les données de votre navigateur, ils s'effacent aussi.</p>
  </details>
</div>
