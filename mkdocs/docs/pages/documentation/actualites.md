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
        <label class="actus-dd-opt"><input type="checkbox" value="CC Cœur de Savoie" checked><span>CC Cœur de Savoie</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC de l&#x27;Oisans" checked><span>CC de l'Oisans</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC de la Matheysine" checked><span>CC de la Matheysine</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC du Massif du Vercors" checked><span>CC du Massif du Vercors</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="CC Haute Tarentaise" checked><span>CC Haute Tarentaise</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Communauté du Pays Voironnais" checked><span>Communauté du Pays Voironnais</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Département de l&#x27;Isère" checked><span>Département de l'Isère</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Grenoble-Alpes Métropole" checked><span>Grenoble-Alpes Métropole</span></label>
        <label class="actus-dd-opt"><input type="checkbox" value="Saint-Marcellin Vercors Isère Communauté" checked><span>Saint-Marcellin Vercors Isère Communauté</span></label>
        <p class="actus-dd-groupe">Médias</p>
        <label class="actus-dd-opt"><input type="checkbox" value="Le Dauphiné Libéré" checked><span>Le Dauphiné Libéré</span></label>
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
        <label class="actus-dd-opt"><input type="checkbox" class="actus-masque-lus" data-mode="seuls"><span>Afficher les lus</span></label>
        <label class="actus-dd-opt actus-masque--afficher" hidden><input type="checkbox" class="actus-afficher-masquees"><span>Afficher les masquées</span></label>
      </div>
    </div>
    <p class="actus-compteur"><span class="actus-compteur-nb">188</span> <span class="actus-compteur-mot">articles</span><span class="actus-compteur-non-lus" hidden> · <span class="actus-non-lus-nb">0</span> <span class="actus-non-lus-mot">non lus</span></span></p>
  </div>

  <nav id="actus-pagination-top" class="actus-pagination" aria-label="Pagination, haut de page"></nav>
  <div class="actus-grid">
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-12-13">
    <a class="actus-card-lien" href="https://parlement-isere.org/pages/documentation/actualites/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une veille de l'eau et de la rivière sur le site</span>
      <span class="actus-texte">La page Actualités rassemble les publications de seize sources du bassin de l'Isère, de l'Agence de l'eau aux collectivités, en passant par le SYMBHI et le Parc du Vercors. Chaque visiteur choisit ses sources et sa période. Le fil existe aussi en abonnement.</span>
      <span class="actus-pied"><span class="actus-date">13 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2026-03-21">
    <a class="actus-card-lien" href="https://nuage.parlement-isere.org/index.php/s/J8rWSaQkPF3EeDe" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La déambulation au bord de l'Isère en vidéo</span>
      <span class="actus-texte">Le 21 mars 2026, le Parlement a déambulé le long de l'Isère, à la veille de sa troisième session consacrée aux usages de l'eau. La vidéo de la journée est en ligne. Elle montre l'approche du collectif, entre enquête, écoute et attention au vivant.</span>
      <span class="actus-pied"><span class="actus-date">21 mars 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parlement de la rivière Isère" data-jour="2025-03-22">
    <a class="actus-card-lien" href="https://parlement-isere.org/pages/sessions/deuxieme_session/" target="_blank" rel="noopener">
      <span class="actus-tag actus-tag--parlement">Parlement de la rivière Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="/media/logo-parlement-isere.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La Déclaration des droits de la rivière Isère</span>
      <span class="actus-texte">Présentée et lue lors de la deuxième session, le 22 mars 2025, la Déclaration des droits de la rivière Isère reconnaît la rivière comme sujet de droit. Elle est le fruit de la commission juridique et reste le socle de la démarche. Ce même jour, les premiers Gardiens se sont engagés.</span>
      <span class="actus-pied"><span class="actus-date">22 mars 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/13/le-bctm-renverse-l-asvel" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/E0ED6549-0DF3-44E0-8079-3DC5AEF62DA0/NW_listB/ca-fait-plaisir-de-gagner-a-domicile-le-bctm-renverse-l-asvel-1796578097.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Basket-ball - Wonderligue. « Ça fait plaisir de gagner à domicile » : le BCTM renverse l’Asvel</span>
      <span class="actus-texte">Malgré un début de match qui laissait craindre le pire, le BCTM a renversé la vapeur face à l’Asvel ce samedi et s’adjuge la première victoire du club en Wonderligue au Charlaix (65-54).</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/11/un-derby-voiron-vinay-le-csbj-pour-enchainer-la-fete-a-la-maison-pour-le-so-chambery-les-affiches-du-week-end" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/ADADBCAB-4F70-4F2F-A48E-86B0062CFF58/NW_listB/le-so-chambery-confirme-un-derby-voiron-vinay-le-csbj-battu-dans-le-nord-les-affiches-du-week-end-1796383727.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby. Le SO Chambéry confirme, un derby Voiron - Vinay, le CSBJ battu dans le Nord... Les affiches du week-end</span>
      <span class="actus-texte">Les championnats de rugby se poursuivent ce week-end de l'Élite 1 féminine jusqu'à la Fédérale 3, avec des matches en retard. Retrouvez toutes les affiches de nos équipes régionales.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/trois-renforts-et-des-choses-a-se-faire-pardonner-les-amazones-du-fcg-vont-defier-blagnac" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/32D29B00-6603-403A-9866-943EC30C88E6/NW_listB/trois-renforts-et-des-choses-a-se-faire-pardonner-les-amazones-du-fcg-vont-defier-blagnac-1797117718.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby - Élite 1 féminine. Trois renforts et des choses à se faire pardonner : les Amazones du FCG vont défier Blagnac</span>
      <span class="actus-texte">Une semaine de pause de pause et ça repart. Les Amazones du FCG (7es, 10 pts) se rendent à Blagnac (6e, 13 pts) avec l’ambition de mieux faire contre un concurrent direct (à 13 heures).</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/quelques-frayeurs-mais-un-nouveau-succes-avant-la-treve-la-bievre-ne-s-arrete-plus" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/AB7652C6-0F47-4939-906D-8FA4B15E026E/NW_listB/quelques-frayeurs-mais-un-nouveau-succes-avant-la-treve-la-bievre-ne-s-arrete-plus-1797117701.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby - Fédérale 1. Quelques frayeurs, mais un nouveau succès avant la trêve : la Bièvre ne s’arrête plus</span>
      <span class="actus-texte">Pour refermer son année 2026, Bièvre Saint-Geoirs a maîtrisé les velléités de Saint-Malo (24-17), malgré quelques frayeurs inutiles. Les Mandrinois passeront la trêve à la 8e place.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/12/une-voiture-percute-un-poteau-electrique-un-blesse-et-des-centaines-de-foyers-prives-d-electricite" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/B80EE459-3F61-4B04-87C8-D7F8FE767452/NW_listB/une-voiture-percute-un-poteau-electrique-un-blesse-et-des-centaines-de-foyers-prives-d-electricite-1797113319.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. Une voiture percute un poteau électrique : un blessé et des centaines de foyers privés d'électricité</span>
      <span class="actus-texte">Une voiture s'est encastrée dans le poteau d'une ligne électrique de 20 000 volts, samedi 12 décembre peu après 19 heures, alors qu'elle circulait sur la RD1085 à la sortie de Champier, en direction de Bourgoin-Jallieu.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/malvoyants-ils-ont-couru-la-voironnaise-grace-a-deux-guides-benevoles" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/87291AEC-01C4-4D13-9773-D21882445896/NW_listB/malvoyants-ils-ont-couru-la-voironnaise-grace-a-deux-guides-benevoles-1797112749.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Voiron. Malvoyants, ils ont couru la Voironnaise grâce à deux guides bénévoles</span>
      <span class="actus-texte">Parmi les 3 000 sportifs inscrits à la Voironnaise, ce samedi, deux coureurs malvoyants, guidés par deux bénévoles, ont participé à l’épreuve relais de 4 x 2,5 km. À travers cette course, les deux binômes ont prouvé que le handicap visuel n’était pas un frein à la pratique sportive.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/la-reserve-du-gf38-finit-l-annee-en-beaute" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/B57CDD21-342B-443C-BE12-CBA32FC9F960/NW_listB/grace-a-une-excellente-derniere-demi-heure-la-reserve-du-gf38-finit-l-annee-en-beaute-1795706152.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Football - Régional 1. Grâce à une excellente dernière demi-heure, la réserve du GF38 finit l’année en beauté</span>
      <span class="actus-texte">Après avoir buté sur un bloc compact en première période, la réserve du GF38 a accéléré au retour des vestiaires pour s’imposer face à Craponne, ce samedi (3-0). Les Grenoblois reviennent à six longueurs de l’Olympique de Valence, leader du championnat.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/leader-le-fcbj-s-est-logiquement-impose-face-a-la-lanterne-rouge" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/8A36343A-67AC-4316-8C16-5E76072363C7/NW_listB/le-fc-bourgoin-jallieu-a-tremble-mais-s-est-impose-face-a-la-lanterne-rouge-1797116014.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Football - National 2. Le FC Bourgoin-Jallieu a tremblé, mais s'est imposé face à la lanterne rouge</span>
      <span class="actus-texte">Après deux matches sans victoire, Bourgoin-Jallieu a repris sa marche en avant samedi soir du côté de l’ASPTT Dijon. Un but inscrit avant la mi-temps par Ylan Étienne a suffi au bonheur des hommes de Fatsah Amghar (1-0). Les Berjalliens ont toutefois dû s’employer jusqu’au bout pour…</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/societe/2026/12/12/l-ardechois-mathis-dumas-guide-montagne-d-inoxtag-il-est-devenu-presque-un-frere" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/74767410-5A5B-49D8-9050-4ED188390424/NW_listB/l-ardechois-mathis-dumas-guide-montagne-d-inoxtag-il-est-devenu-presque-un-frere-1797114888.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Interview. L'Ardéchois Mathis Dumas, guide montagne d'Inoxtag : « Il est devenu presque un frère »</span>
      <span class="actus-texte">Présent à l'Alpe d'Huez pour le lancement de la marque de vêtements d'Inoxtag, l'Ardéchois Mathis Dumas, guide montagne du youtubeur, revient sur sa relation avec lui et son rapport aux sommets.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/battu-d-un-rien-par-mont-de-marsan-le-cs-vienne-peut-garder-la-tete-haute" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/B2043697-6C4D-4BD2-8DC8-6F9963DFBA4C/NW_listB/dans-le-jeu-on-a-ete-presents-battu-d-un-rien-par-mont-de-marsan-le-cs-vienne-peut-garder-la-tete-haute-1797115724.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby - Nationale. « Dans le jeu, on a été présents » : battu d’un rien par Mont-de-Marsan, le CS Vienne peut garder la tête haute</span>
      <span class="actus-texte">Si le CS Vienne s’est incliné contre Mont-de-Marsan ce samedi (20-24), il a néanmoins retrouvé des couleurs, du caractère et de l’envie. Son point de bonus défensif mérité lui permet de ne plus être avant-dernier, juste avant la trêve.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/bourgoin-s-est-reveille-trop-tard" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/6C0F5B66-5710-4DED-81F6-5A2191464B26/NW_listB/depasse-en-premiere-periode-le-csbj-s-est-reveille-trop-tard-a-marcq-en-baroeul-1797115847.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Rugby - Nationale. Dépassé en première période, le CSBJ s’est réveillé trop tard à Marcq-en-Baroeul</span>
      <span class="actus-texte">Malgré une seconde période plus consistante, le CSBJ n’a pas résisté à son manque de constance, perdant l’occasion de s’affirmer un peu plus dans la première partie de tableau après un revers logique contre Marcq (25-12).</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/culture-loisirs/2026/12/12/comment-cette-famille-transforme-son-exterieur-pour-noel-sans-se-ruiner" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/780E49A7-6B32-43A0-9E1B-350D52979FFE/NW_listB/comment-cette-famille-transforme-son-exterieur-pour-noel-sans-se-ruiner-1797099762.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. Comment cette famille transforme son extérieur pour Noël sans se ruiner</span>
      <span class="actus-texte">La famille Bailly-Laloui, à Éclose-Badinières, éclaire depuis quelques jours sa maison pour les fêtes de fin d’année. Elle traque chaque année les bonnes affaires pour s’offrir des décors à moindre coût et prolonger ainsi la féerie de Noël.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/societe/2026/12/12/la-montagne-c-est-mon-temple-inoxtag-a-lance-sa-marque-a-l-alpe-d-huez" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/3D639490-91BE-4BE8-8261-293C51EB9BD0/NW_listB/la-montagne-c-est-comme-un-temple-pour-moi-inoxtag-a-lance-sa-marque-a-l-alpe-d-huez-1797117240.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Réseaux sociaux. « La montagne, c’est comme un temple pour moi » : Inoxtag a lancé sa marque à l’Alpe d’Huez</span>
      <span class="actus-texte">Inès Benazzouz, alias Inoxtag, a lancé sa marque de vêtements ce samedi à l’Alpe d’Huez, à une heure de marche de la première télécabine. Pour apercevoir l’homme aux 20 millions de followers sur les réseaux sociaux, ils ont été nombreux à fournir un peu d’effort.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/sport/2026/12/12/grenoble-en-plein-cauchemar" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/DB972395-783D-40B9-A80F-9C6FB4E4C615/NW_listB/dernier-de-ligue-2-a-la-treve-le-gf38-en-plein-cauchemar-c-est-difficile-quand-on-est-dans-des-spirales-comme-ca-1797102857.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Football. Dernier de Ligue 2 à la trêve, le GF38 en plein cauchemar : « C’est difficile quand on est dans des spirales comme ça »</span>
      <span class="actus-texte">Comme souvent cette saison, les Grenoblois ont été battus au Red Star samedi en concédant un but tout au bout du temps additionnel selon un scénario cruel mais récurrent (0-1). Leur année civile s’arrête sur une défaite et ils passeront les fêtes de fin d’année à la dernière place du…</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/social/2026/12/12/gilets-jaunes-lyceens-et-etudiants-acte-ix-alerter-et-convaincre-avant-les-elections" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/3B27F81D-C8D8-489E-8608-EE57D0C30400/NW_listB/gilets-jaunes-lyceens-et-etudiants-acte-ix-alerter-et-convaincre-avant-les-elections-1797114693.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Grenoble. Gilets jaunes, lycéens et étudiants, acte IX : « Alerter et convaincre, avant les élections »</span>
      <span class="actus-texte">Ils ont failli « faire un break » avant la grande manif prévue le 19 décembre. Mais finalement, les gilets jaunes avaient bien déposé un préavis pour ce samedi. Et ils étaient quelques centaines de manifestants à se retrouver, entre gare et Anneau de vitesse, pour défendre « le droit…</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/education/2026/12/12/sortir-de-l-escalade-des-tensions-ouvrir-enfin-le-dialogue-les-parents-d-eleves-d-un-lycee-interpellent-l-education-nationale" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/B910CF5D-4867-4494-841F-0CCC12A36522/NW_listB/sortir-de-l-escalade-des-tensions-ouvrir-enfin-le-dialogue-les-parents-d-eleves-d-un-lycee-interpellent-l-education-nationale-1797090426.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Métropole de Grenoble. “Sortir de l’escalade des tensions, ouvrir enfin le dialogue” : les parents d’élèves d'un lycée interpellent l’Éducation nationale</span>
      <span class="actus-texte">Dans une lettre ouverte envoyée au Directeur académique des services de l’Éducation nationale en Isère, des parents d’élèves du lycée Pablo-Neruda à Saint-Martin-d’Hères s’inquiètent des violences qui touchent l’établissement et demandent des mesures pour rouvrir le dialogue et sortir…</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/culture-loisirs/2026/12/12/je-prefere-que-l-on-paye-un-artiste-encore-quelques-resistants-a-l-ia-pour-les-affiches-des-marches-de-noel" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/585589CC-2966-4685-BBFA-6648E88CFE66/NW_listB/je-prefere-que-l-on-paye-un-artiste-encore-quelques-resistants-a-l-ia-pour-les-affiches-des-marches-de-noel-1797114543.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère. « Je préfère que l’on paye un artiste » : encore quelques résistants à l’IA pour les affiches des marchés de Noël</span>
      <span class="actus-texte">Des paysages (trop) améliorés, des chalets qui semblent parfaits et une profusion de feu d’artifice ! Les affiches 2026 des marchés de Noël ne sont pas toujours de bon goût. En cause : l’utilisation abusive de l’intelligence artificielle. Mais quelques mairies ou associations…</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/social/2026/12/12/on-ne-veut-pas-casser-le-rythme-les-gilets-jaunes-toujours-mobilises" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/A61B05D1-EC47-4EA7-89FE-C61DC4DEAE21/NW_listB/on-ne-veut-pas-casser-le-rythme-les-gilets-jaunes-toujours-mobilises-1797084574.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Grenoble. « On ne veut pas casser le rythme » : les gilets jaunes toujours mobilisés</span>
      <span class="actus-texte">L'acte 9 de la mobilisation des gilets jaunes, renforcés de nombreux lycéens et étudiants, vient de débuter.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/environnement/2026/12/12/ce-mythique-village-francais-est-menace-de-disparaitre-sous-les-eboulements" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/57CB6774-7F4E-4C80-B412-3B134B254234/NW_listB/en-isere-ce-mythique-village-est-menace-de-disparaitre-sous-les-eboulements-1797075248.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">La vidéo du jour. En Isère, ce mythique village est menacé de disparaître sous les éboulements</span>
      <span class="actus-texte">En Isère, le village de Pont-en-Royans est menacé par l'érosion du Mont Baret qui entraîne régulièrement des chutes de pierres. Reportage.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Le Dauphiné Libéré" data-jour="2026-12-12">
    <a class="actus-card-lien" href="https://www.ledauphine.com/faits-divers-justice/2026/12/12/a-meylan-l-incroyable-combat-pour-fermer-une-etrange-epicerie-de-nuit" target="_blank" rel="noopener">
      <span class="actus-tag src-5">Le Dauphiné Libéré</span>
      <img class="actus-vignette" src="https://cdn-s-www.ledauphine.com/images/A633E626-0065-48A9-843D-AC6228FBC872/NW_listB/a-meylan-l-incroyable-combat-pour-fermer-une-etrange-epicerie-de-nuit-1797103019.jpg" alt="" data-defaut="https://cdn-files.prsmedia.fr/files/REDAC/images/logos/2022/LDL_bg.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Métropole de Grenoble. À Meylan, l’incroyable combat pour fermer une étrange « épicerie » de nuit</span>
      <span class="actus-texte">Pendant des mois, le commerçant du Midnight Meylan, épicerie de nuit, a fait tourner en bourrique les riverains et les autorités, avant d’être interpellé et placé en détention provisoire. On vous raconte cette histoire et tous ses rebondissements.</span>
      <span class="actus-pied"><span class="actus-date">12 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-11">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/la-banque-alimentaire-lisere-souffle-ses-40-bougies" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La Banque alimentaire de l’Isère souffle ses 40 bougies</span>
      <span class="actus-texte">40 ans de lutte contre la précarité alimentaire et le gaspillage alimentaire, ça se fête ! La Banque alimentaire de l’Isère (BAI) a organisé une cérémonie dans son entrepôt à Fontaine pour célébrer son 40e anniversaire le 11 décembre 2026.</span>
      <span class="actus-pied"><span class="actus-date">11 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Saint-Marcellin Vercors Isère Communauté" data-jour="2026-12-11">
    <a class="actus-card-lien" href="https://saintmarcellin-vercors-isere.fr/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">Saint-Marcellin Vercors Isère Communauté</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://saintmarcellin-vercors-isere.fr/csx/scripts/resizer.php?filename=CHARTEX%2Floglg%2F8f%2Fd8%2Fcii609pvv4tf&amp;mime=image%252Fsvg%252Bxml&amp;originalname=smvic-logo.svg&amp;geometry=200x200%3E" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les permanences habitat-logement</span>
      <span class="actus-texte">Saint-Marcellin Vercors Isère communauté finance des permanences (gratuites) relatives à l'habitat et au logement pour ses habitants. De l'information juridique en passant par la rénovation énergétique, l'adaptation de son logement, ou bien encore les projets de construction, les…</span>
      <span class="actus-pied"><span class="actus-date">11 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-11">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/nouveaute-la-boutique-parc-arrive-chez-vous" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Nouveauté : la Boutique du Parc arrive chez vous !</span>
      <span class="actus-texte">Nouveauté : la Boutique du Parc arrive chez vous ! s_collavet ven, 11/12/2026 - 11:34 Texte Bonne nouvelle pour les amoureux du massif : plus besoin d'attendre votre prochaine escapade dans le Vercors pour vous faire plaisir ! Notre toute nouvelle e-boutique vient d'ouvrir ses portes…</span>
      <span class="actus-pied"><span class="actus-date">11 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-12-10">
    <a class="actus-card-lien" href="https://www.arlysere.fr/conseil-communautaire/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil communautaire | Jeudi 17 décembre 2026, 18h</span>
      <span class="actus-texte">Prenez connaissance de l'ordre du jour de ce Conseil Communautaire</span>
      <span class="actus-pied"><span class="actus-date">10 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-12-10">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/12/10/fermetures-des-decheteries-les-deux-alpes-et-livet/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Fermetures des déchèteries Les Deux Alpes et Livet</span>
      <span class="actus-pied"><span class="actus-date">10 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-10">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/fermeture-equipements-fin-dannee-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Fermeture équipements fin d’année 2026</span>
      <span class="actus-texte">La médiathèque La Fée Verte sera exceptionnellement fermée les 25 et 26 décembre 2026 et les 1er et 2 janvier 2027. Les déchèteries de Châbons, Apprieu et Beaucroissant seront également fermées les 25, 26 décembre et les 1er et 2 janvier 2027.</span>
      <span class="actus-pied"><span class="actus-date">10 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/29597/3783-conseil-communautaire-le-17-decembre-2026.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/1a/29597_731_26574_839_IMG_9527.jpg" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Conseil communautaire le 17 décembre 2026</span>
      <span class="actus-texte">Le Conseil communautaire de Coeur de Savoie se réunira en séance publique le jeudi 17 décembre 2026 à 18h30 à Montmélian.</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/radio-murmures-la-radio-qui-chuchote-loreille-des-arbres" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Radio Murmures, la radio qui chuchote à l'oreille des arbres</span>
      <span class="actus-texte">Radio Murmures, la radio qui chuchote à l'oreille des arbres r_bruyere mer, 09/12/2026 - 17:10 Texte Durant les vacances de la Toussaint 2026, les jeunes d’ Activ’Ados ont exploré le patrimoine végétal et fruitier du Vercors. Au fil de la semaine, ils et elles sont parti·es à la…</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.arlysere.fr/balade-thermographique-le-12-decembre/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Balade thermographique | le 12 décembre</span>
      <span class="actus-texte">Balade thermographique à Albertville : découvrez par où s’échappe la chaleur de votre immeuble ! Comment repérer les déperditions de chaleur d’un immeuble ? Quels sont les effets concrets d’une rénovation énergétique ? Pour le découvrir, Arlysère et ses partenaires vous proposent de…</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-12-09">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152520/fr/parution-de-la-plaquette-mon-mandat-pour-l-eau-faire-de-l-eau-un-atout-pour-l-avenir-de-ma-commune?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Parution de la plaquette "Mon mandat pour l’eau - Faire de l’eau un atout pour l’avenir de ma commune"</span>
      <span class="actus-texte">Réalisée par les agences de l’eau, la plaquette « Mon mandat pour l’eau » accompagne les élus locaux dans leurs décisions tout au long du mandat. Conçue comme un mémo pratique et synthétique, elle met en lumière le rôle central de l’eau dans les politiques publiques locales et propose…</span>
      <span class="actus-pied"><span class="actus-date">9 décembre 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/737/45-reconversion-de-friche-industrielle-la-metropole-lance-un-appel-aux-entreprises-pour-fabricalpe.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/2d/737_833_060470VisiteGrandAlpe-ClaraGoubaultAlpesMetropole-13.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Reconversion de friche industrielle : la Métropole lance un appel aux entreprises pour FabricAlpe</span>
      <span class="actus-texte">Sur le site de l'ancienne usine Allibert, au sud de Grenoble, la Métropole pilote FabricAlpe, un projet de reconversion industrielle de 10 hectares. Un appel à manifestation d'intérêt vient d'être lancé pour y accueillir de nouvelles entreprises.</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/creys-mepieu-choisi-pour-accueillir-une-nouvelle-paire-depr2" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Creys-Mépieu choisi pour accueillir une nouvelle paire d’EPR2</span>
      <span class="actus-texte">À l’issue du conseil de politique nucléaire de ce 8 décembre, le site de Creys-Mépieu, en Isère, fait partie des quatre sites retenus pour accueillir des réacteurs EPR2.</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/et-si-vous-achetiez-local-pour-les-fetes/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Et si vous achetiez local pour les fêtes ?</span>
      <span class="actus-texte">Et si vous alliez plaisir et soutien au commerce local pour les fêtes de fin d’année ? Rien de plus simple avec la carte Voiron Commerces mise en place par l’Union Commerciale Voiron Commerces en partenariat avec la Ville de Voiron et le Pays Voironnais. Cette carte cadeau utilisable…</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/vente-calendriers/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Vente de calendriers</span>
      <span class="actus-texte">A l’approche de la fin de l’année, certains agents de collecte du Pays Voironnais ont pour habitude de démarcher les habitants du Pays Voironnais à leur domicile afin de vendre des calendriers. Cette vente, organisée de leur propre initiative, est tolérée par la Communauté…</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-08">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/nouveau-pont-brignoud-ouverture-en-janvier" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Nouveau pont de Brignoud : ouverture en janvier</span>
      <span class="actus-texte">En raison des mauvaises conditions climatiques, le nouveau pont ouvrira en janvier 2027, sauf aléa majeur.</span>
      <span class="actus-pied"><span class="actus-date">8 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/735/45-destinations-neige-des-bus-pour-monter-en-station.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/de/735_501_056105Chamechaude-LaraBalaisGrenobleAlpesMetropole-21.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">"Destinations neige" : des bus pour monter en station</span>
      <span class="actus-texte">À partir du 19 décembre*, le SMMAG renouvelle son dispositif Destinations neige. Rejoignez une des cinq stations de ski concernées en bus, au départ de Grenoble ou du Grésivaudan.</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/725/45-marches-de-noel-des-communes-de-la-metropole-quand-et-ou.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/bf/725_932_056019MarchedenoelClaix-LaraBalaisGrenobleAlpesMetropole-11.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Marchés de Noël des communes de la métropole : quand et où ?</span>
      <span class="actus-texte">Ho Ho Ho ! Retrouvez ici tous les jours et horaires des marchés de Noël des communes de Grenoble Alpes Métropole.</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.arlysere.fr/postes-a-pourvoir/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Postes à pourvoir !</span>
      <span class="actus-texte">Arlysère et son CIAS recrutent ! Technicien mise en place des points d’apports volontaire – 26CA026 Infos &amp; candidatures :https://ca-arlysere.layan.eu/fr/offer-technicien-mise-en-place-des-points-d-apport-volontaire-h-f-ref-26ca026 Technicien Réseau Assainissement Collectif – 26CA025…</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-12-07">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/cest-bientot-noel-sur-les-lignes-m-reso/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">C’est déjà Noël sur les lignes M réso !</span>
      <span class="actus-texte">Avec les lignes M réso en décembre c’est Noël avant l’heure. Pour faciliter vos déplacements dans le Pays Voironnais, l’aire grenobloise et le Grésivaudan à l’occasion des courses de fin d’année, les lignes seront en libre accès les : Dans le Pays Voironnais, les lignes 31, 32, 33 et…</span>
      <span class="actus-pied"><span class="actus-date">7 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2026-12-06">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/29551/3783-fetes-de-fin-d-annee-les-horaires-de-vos-decheteries-changent.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/bd/29551_637_visuel_web.png" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Fêtes de fin d'année : les horaires de vos déchèteries changent !</span>
      <span class="actus-texte">À l'occasion des fêtes de fin d'année, les horaires d'ouverture des déchèteries de Coeur de Savoie sont modifiés.</span>
      <span class="actus-pied"><span class="actus-date">6 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/une-exposition-sur-la-riviere-isere-souvre-a-grenoble/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/12/expo_isere.webp" alt="" data-defaut="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Une exposition sur la rivière Isère s’ouvre à Grenoble</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/changement-de-tarifs-des-adhesions-dans-les-bibliotheques-et-mediatheques-du-reseau/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Changement de tarifs des adhésions dans les bibliothèques et médiathèques du réseau</span>
      <span class="actus-texte">À partir du 1er janvier 2027, l’accès aux bibliothèques et médiathèques du réseau de lecture publique de Bièvre Est devient gratuit pour tous les enfants jusqu’à 17 ans révolus. Une évolution qui s’inscrit dans la volonté de faciliter l’accès à la lecture, à la culture et aux loisirs…</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/le-departement-vote-son-budget-2027" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le Département a voté son budget 2027</span>
      <span class="actus-texte">Le Conseil départemental de l’Isère a voté son budget primitif 2027 à l'issue de la séance publique le 4 décembre 2026. Avec 1,7 milliard pour les Iséroises et les Isérois, le Département restera présent. Il continuera à protéger les plus fragiles.</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-12-04">
    <a class="actus-card-lien" href="https://symbhi.fr/lac-de-paladru-une-operation-de-curage-achevee-le-canal-damenee-remis-en-eau/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/12/20261030_105050_Curage-canal-amenee-1024x498.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Lac de Paladru : une opération de curage achevée, le canal d’amenée remis en eau</span>
      <span class="actus-texte">Engagée le 26 octobre 2026, l'opération de curage du canal d'amenée du lac de Paladru est désormais achevée. Après plusieurs semaines d'intervention, les deux buses situées sous le pont de la RD50 ont également été nettoyées et le canal a été remis en eau le 26 novembre</span>
      <span class="actus-pied"><span class="actus-date">4 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/25571/2613-vacances-de-noel-les-programmes-d-activites-3-11-ans-et-11-17-ans-sont-disponibles.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/f2/25571_182_25571_152_christmas-snow-globes-illustration.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Vacances de Noël : les programmes d'activités 3-11 ans et 11-17 ans sont disponibles !</span>
      <span class="actus-texte">Découvrez les programmes concoctés par les Accueils de Loisirs du territoire pour les 3-11 ans ainsi que le programme de l'Espace Jeunes pour les 11-17 ans.</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152399/fr/mieux-integrer-l-eau-dans-la-planification-et-les-amenagements-urbains?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Mieux intégrer l’eau dans la planification et les aménagements urbains</span>
      <span class="actus-texte">L’eau est essentielle à la vie et à l’attractivité des territoires. Pourtant, les tensions sur l’approvisionnement en eau potable étaient encore d’actualité en France cet automne, tandis que 6 millions de personnes sont exposées au risque d’inondation dans le seul bassin…</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/randonner-skis-sous-les-etoiles" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Randonner à skis sous les étoiles</span>
      <span class="actus-texte">En marge de La Belle Étoile, prestigieuse compétition de ski-alpinisme dans Belledonne, La Rando étoilée revient cet hiver, le samedi 30 janvier, aux Sept-Laux. Une soirée de ski de randonnée sur deux parcours sécurisés et balisés pour tous.</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-12-03">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/redevande-ordures-m%C3%A9nag%C3%A8res-comment-payer-ma-facture/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Redevance ordures ménagères : comment payer ma facture ?</span>
      <span class="actus-pied"><span class="actus-date">3 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/736/45-prix-icapital-la-metropole-de-grenoble-passe-le-relais-a-valence.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/39/736_972_IMG_1774.jpeg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Prix iCapital : la Métropole de Grenoble passe le relais à Valence</span>
      <span class="actus-texte">Le Conseil européen de l'innovation a désigné la ville espagnole Capitale européenne de l'innovation 2027. Elle succède à la Métropole de Grenoble.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/8-000-m2-dombrieres-solaires-sur-le-parking-laeroport" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">8 000 m2 d’ombrières solaires sur le parking de l’aéroport</span>
      <span class="actus-texte">Le Département de l’Isère et Elegia Energies ont lancé la construction de l’équivalent d’un terrain de football d’ombrières photovoltaïques sur le parking de l’aéroport Grenoble Alpes Isère. L'inauguration a eu lieu le 20 novembre 2026.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/inauguration-du-pont-bregnier-cordon" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Inauguration du Pont de Brégnier-Cordon</span>
      <span class="actus-texte">Rouvert à la circulation depuis le 30 octobre dernier après 7 mois de travaux, le pont rénové de Brégnier-Cordon a été inauguré le vendredi 27 novembre.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/le-departement-recompense-pour-son-reseau-dobjets-connectes" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le Département récompensé pour son réseau d’objets connectés</span>
      <span class="actus-texte">Le Département de l’Isère a reçu, le mardi 24 novembre 2026, le trophée « Espaces publics et services urbains connectés », décerné dans le cadre de l’IoT Business Hub à Paris La Défense.</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/troisieme-edition-de-la-semaine-europeenne-de-la-reduction-des-dechets-pour-bievre-est/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Troisième édition de la Semaine Européenne de la Réduction des Déchets pour Bièvre Est</span>
      <span class="actus-texte">La communauté de communes Bièvre Est participe pour la 3ᵉ année consécutive à la Semaine Européenne de la Réduction des Déchets (SERD) ! Cette semaine, organisée à l’échelle européenne, a pour objectif de sensibiliser chacun à la réduction des déchets et à une consommation plus…</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-12-02">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/procedure-frelons-asiatiques-bievre-est/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Procédure frelons asiatiques Bièvre Est</span>
      <span class="actus-texte">Arrivé en Isère en 2015 le frelon asiatique est un redoutable prédateur de tous les insectes. En moyenne, près de 85 % de son alimentation est composée d’abeilles, de guêpes et de mouches, dont environ 40 % d’abeilles domestiques. Au printemps, entre février et avril, la fondatrice…</span>
      <span class="actus-pied"><span class="actus-date">2 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-12-01">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/campagne-de-subventions-2027/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Campagne de subventions 2027</span>
      <span class="actus-pied"><span class="actus-date">1 décembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/733/45-heures-creuses-heures-pleines-ce-qui-change-au-1er-decembre-2026.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/3a/733_700_facture-eco-info-energie-Isere.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Heures creuses, heures pleines : ce qui change au 1er décembre 2026</span>
      <span class="actus-texte">Depuis un an, le dispositif heures pleines / heures creuses évolue pour s’adapter au changement des modes de vie et à l’essor des énergies renouvelables. La nouvelle phase du déploiement intègre une saisonnalité des heures creuses, en fonction du pic de production solaire.</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/maison-du-departement-la-bievre-les-travaux-avancent" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Maison du Département de la Bièvre : les travaux avancent</span>
      <span class="actus-texte">Les travaux de construction de la future Maison du Département de la Bièvre située à La Côte Saint-André avancent. Le Département a organisé une visite de chantier le 27 novembre 2026 pour voir les réalisations à 8 mois de la livraison.</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Département de l&#x27;Isère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.isere.fr/actualites/icope-prevenir-la-perte-dautonomie-en-isere" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Département de l'Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.isere.fr/sites/default/files/2025-05/logo-isere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Is-Icope : prévenir la perte d’autonomie en Isère</span>
      <span class="actus-texte">Repérer les premières fragilités pour mieux prévenir la perte d’autonomie : c’est l’objectif du programme Is-Icope, porté par le Département de l’Isère et ses partenaires.</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/mure-enquete-publique-projet-de-revision-plan-local-durbanisme/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La Mure – enquête publique – projet de révision du Plan local d’urbanisme</span>
      <span class="actus-texte">Une enquête publique concernant le projet de révision du Plan local d’urbanisme (PLU) de La Mure se déroulera du 15 décembre 2026 au 16 janvier 2027. Retrouvez toutes les informations sur le site de…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/le-12-decembre-decouvrez-les-metiers-du-sport/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">le 12 décembre, découvrez les métiers du sport !</span>
      <span class="actus-texte">Que vous soyez un actif, un jeune en réflexion sur votre orientation ou tout simplement curieux d’en savoir plus sur les métiers du sport, c’est la date à ne pas manquer ! Avec le soutien du Pays Voironnais, de la Région Auvergne Rhône-Alpes, le Campus de La Brunerie organise un…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.arlysere.fr/thermokit/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Prêt du Thermo’Kit | du 16/11 au 31/03</span>
      <span class="actus-texte">Arlysère vous aide à repérer les déperditions de chaleur de votre logement Du 16 novembre 2026 au 31 mars 2027, Arlysère prête gratuitement aux habitants un Thermo’Kit pour identifier les pertes de chaleur dans leur logement et mieux maîtriser leur consommation d’énergie. Vous…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-30">
    <a class="actus-card-lien" href="https://www.arlysere.fr/velo-station-arlysere-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Pédalez malin avec la Vélo Station Arlysère !</span>
      <span class="actus-texte">Cet automne, pédalez malin avec la Vélo Station Arlysère ! Dès le 1er novembre, la Vélo Station Arlysère propose la location de vélos à assistance électrique (VAE) pour une durée pouvant aller jusqu’à 3 mois. Une solution pratique pour tester le vélo électrique, se rendre au travail…</span>
      <span class="actus-pied"><span class="actus-date">30 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-11-27">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/11/27/navette-oisans-hiver-2026-2027/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Navette OISANS hiver 2026-2027</span>
      <span class="actus-pied"><span class="actus-date">27 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/728/45-transports-et-parkings-gratuits-animations-pour-les-fetes-priorite-au-commerce-de-proximite.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/ed/728_792_Marche-de-noel-Neo-BZEZNIK-Grenoble-Alpes-Metropole-9-1-.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Transports et parkings gratuits, animations : pour les fêtes, priorité au commerce de proximité</span>
      <span class="actus-texte">À l'approche des fêtes, la Métropole, la Ville de Grenoble et le Smmag se mobilisent pour soutenir les commerces de proximité : stationnement gratuit, transports en accès libre, animations pour toute la famille et aides aux commerçants...</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/724/45-poubelles-les-jours-et-horaires-de-collecte-changent-dans-plusieurs-communes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/4c/724_565_018637_collecte_rurale_dechets-1-.JPG" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Poubelles : les jours et horaires de collecte changent dans plusieurs communes</span>
      <span class="actus-texte">À partir du lundi 30 novembre, afin d’optimiser les tournées de collecte des déchets, les jours et horaires de ramassage des poubelles sont modifiés dans 21 communes.</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/29422/2613-nouvel-equipement-deux-chalets-compost-a-tignes-val-claret.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/f9/29422_459_Chalets-compost-Tignes-CCHT.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Nouvel équipement ! Deux chalets compost à Tignes Val Claret</span>
      <span class="actus-texte">Financés par la communauté de communes de Haute Tarentaise (CCHT) et aménagés par la commune de Tignes, ces équipements viennent remplacer les anciens composteurs classiques en milieu ouvert.</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/pucage-des-bacs-ce-quil-faut-savoir/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Puçage des bacs : ce qu’il faut savoir</span>
      <span class="actus-texte">Le Pays Voironnais fait évoluer progressivement son dispositif de suivi de la collecte des déchets. Objectifs : améliorer la qualité du tri, favoriser le recyclage et renforcer la sécurité des agents de collecte. Pour cela, de nouveaux équipements sont installés sur les camions de…</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-11-25">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/11/25/truc-pousser-ensemble-la-chansonnette/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">TRUC : pousser ensemble la chansonnette</span>
      <span class="actus-pied"><span class="actus-date">25 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-24">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/730/45-transition-ecologique-la-metropole-realise-un-double-inedit-en-france.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/d7/730_222_042818PoleR-GrenobleAlpesMetropoleLucasFrangella7.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Transition écologique : la Métropole réalise un doublé inédit en France</span>
      <span class="actus-texte">Déjà labellisée par l'Ademe 5 étoiles climat-air-énergie, la Métropole de Grenoble a obtenu le label 5 étoiles économie circulaire. Elle devient la première en France à cumuler les deux distinctions.</span>
      <span class="actus-pied"><span class="actus-date">24 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-24">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/723/45-combattre-le-masculinisme-pour-faire-reculer-les-violences-faites-aux-femmes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/cc/723_073_1200x800-actu-siteGAM.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Combattre le masculinisme pour faire reculer les violences faites aux femmes</span>
      <span class="actus-texte">La lutte contre le masculinisme est mise en lumière à l'occasion de la journée internationale de lutte contre les violences faites aux femmes.</span>
      <span class="actus-pied"><span class="actus-date">24 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-23">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/727/45-semaine-de-l-industrie-quand-des-collegiens-decouvrent-le-monde-de-l-entreprise.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/0d/727_536_Visite-CERG-Neo-BZEZNIK-Grenoble-Alpes-Metropole.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Semaine de l'industrie : quand des collégiens découvrent le monde de l'entreprise</span>
      <span class="actus-texte">À Pont-de-Claix, une trentaine d'élèves ont découvert les coulisses de l'entreprise CERG, un centre d'études spécialisé en mécanique des fluides, dans le cadre de la Semaine de l'industrie.</span>
      <span class="actus-pied"><span class="actus-date">23 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-11-23">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/29388/2613-semaine-europeenne-de-la-reduction-des-dechets-serd.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/92/29388_834_SERD-spectacle-scolaires-V3-CCHT.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Semaine Européenne de la Réduction des Déchets (SERD)</span>
      <span class="actus-texte">La SERD est organisée chaque année partout en Europe, lors de la dernière semaine de novembre.</span>
      <span class="actus-pied"><span class="actus-date">23 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-23">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/avec-quel-appareil-a-bois-vous-chauffez-vous/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Avec quel appareil à bois vous chauffez-vous ?</span>
      <span class="actus-texte">Le Pays Voironnais organise une enquète téléphonique et en ligne à destination des habitants du territoire pour connaître le parc de chauffage au bois. Dans le but de dimensionner l’aide au remplacement des chauffages au bois non performant. Les appels seront passés par la société…</span>
      <span class="actus-pied"><span class="actus-date">23 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-11-22">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/29381/2613-les-quatre-saisons-de-l-academie-festival-de-musique-des-arcs-au-sein-de-l-ecole-de-musique.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/21/29381_355_29381_180_08.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Les quatre saisons de l'Académie Festival de Musique des Arcs au sein de l'école de musique</span>
      <span class="actus-texte">Lorsque les artistes de l’Académie Festival de Musique des Arcs viennent à l’école de musique de Haute Tarentaise, leur souhait est de partager des moments musicaux ou des séances de médiations culturelles avec le plus grand nombre. Chaque concert donne l’opportunité au public…</span>
      <span class="actus-pied"><span class="actus-date">22 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/pucage-de-bacs-les-communes-en-cours/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Puçage de bacs : les communes en cours</span>
      <span class="actus-texte">De novembre 2026 à février 2028, les bacs de collecte à roulettes vont être équipés d’une puce électronique. Les camions de collecte seront également dotés d’un système permettant de reconnaître ces puces et d’un dispositif d’intelligence artificielle destiné à détecter les erreurs de…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/actu-ram/tabula-spectacle-de-fin-dannee/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">TABULA Spectacle de fin d’année</span>
      <span class="actus-texte">Chaque année, le Relais Petite Enfance de la Communauté de Communes de la Matheysine propose un spectacle de fin d’année destiné aux familles et aux assistantes maternelles, pour partager un moment convivial autour de…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/le-musee-de-la-prehistoire-vercors-inaugure-son-nouveau-parcours-de-visite" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le musée de la Préhistoire du Vercors inaugure son nouveau parcours de visite</span>
      <span class="actus-texte">Le musée de la Préhistoire du Vercors inaugure son nouveau parcours de visite r_bruyere ven, 20/11/2026 - 10:43 Texte Samedi 14 novembre 2026, de nombreux élus et partenaires se sont réunis pour inaugurer officiellement le nouveau parcours du musée de la Préhistoire du Vercors , en…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-20">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/experienciel-astronomes-Vercors" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Experien'Ciel, des astronomes dans le Vercors</span>
      <span class="actus-texte">Experien'Ciel, des astronomes dans le Vercors r_bruyere ven, 20/11/2026 - 09:18 Texte Dans le cadre de sa Réserve internationale de ciel étoilé , le Parc du Vercors souhaite sensibiliser le plus grand nombre aux richesses du ciel et de l’environnement nocturne. C'est dans cet objectif…</span>
      <span class="actus-pied"><span class="actus-date">20 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/sencabaner-giono-FIFMA-20261204" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">S’encabaner avec Giono au Festival International d’Autrans | 4 décembre</span>
      <span class="actus-texte">S’encabaner avec Giono au Festival International d’Autrans | 4 décembre r_bruyere jeu, 19/11/2026 - 18:47 Texte S’encabaner avec Giono , suite et fin de la saison 2026 au Festival International d’Autrans ! Rendez-vous le vendredi 4 décembre à 20h , salle Choranche, à l’Escandille…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/tetentaires-cabanes-et-abris" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les têtentaires ont retrouvé le chemin de leurs cabanes et abris !</span>
      <span class="actus-texte">Les têtentaires ont retrouvé le chemin de leurs cabanes et abris ! r_bruyere jeu, 19/11/2026 - 18:32 Texte En 2025, le Parc et la compagnie Tête en terre , accompagnés par la Direction régionale des affaires culturelles (DRAC) Auvergne-Rhône-Alpes, débutaient un projet de création…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/la-reproduction-des-grands-rapaces-ca-commence" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">La reproduction des grands rapaces, ça commence !</span>
      <span class="actus-texte">La reproduction des grands rapaces, ça commence ! r_bruyere jeu, 19/11/2026 - 18:19 Texte Avec ses nombreuses parois rocheuses, le Vercors accueille plusieurs espèces dites « rupestres », dont le cycle de vie dépend étroitement des falaises . C’est notamment le cas du Gypaète barbu et…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/formation-collectivites-Lizmap" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Consultation du cadastre | Formation des collectivités</span>
      <span class="actus-texte">Consultation du cadastre | Formation des collectivités r_bruyere jeu, 19/11/2026 - 17:57 Texte Consultation du cadastre : place à l'outil libre Lizmap ! Durant les mois d'octobre et de novembre, le Parc a organisé six sessions de formation consacrées à son nouvel outil de consultation…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-19">
    <a class="actus-card-lien" href="https://symbhi.fr/torrent-de-laiguille-a-biviers-des-travaux-pour-renforcer-la-protection-contre-les-crues/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/UTG_20200513_DR_MAS_CHARTREUSE_002-1024x511.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Torrent de l’Aiguille à Biviers : des travaux pour renforcer la protection contre les crues</span>
      <span class="actus-texte">Sur les contreforts du Saint-Eynard, le torrent de l’Aiguille fait l’objet d’un programme d’aménagement destiné à stabiliser son lit, préserver les ouvrages existants et limiter les risques d’érosion. Après une première intervention réalisée en septembre 2026, de nouveaux travaux sont…</span>
      <span class="actus-pied"><span class="actus-date">19 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-18">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/atelier-danse-parentenfant/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Atelier danse parent/enfant</span>
      <span class="actus-texte">Des activités à partager entre parents et enfants, pour vivre des moments privilégiés et ludiques : c’est l’idée de ces ateliers danse, animés par un danseur professionnel. Mercredi 9 décembre : de 9h à 10h…</span>
      <span class="actus-pied"><span class="actus-date">18 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-18">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/le-7-cemebre-cest-apero-buches/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le 7 décembre c’est Apéro Bûches !</span>
      <span class="actus-texte">Dans une ambiance conviviale, découvrez chez un habitant les bonnes pratiques du chauffage au bois pour gagner en confort, économiser l’énergie et limiter la pollution. Au programme : Cet apéro est gratuit, sur inscription et réservé aux habitants de la communauté d’agglomération du…</span>
      <span class="actus-pied"><span class="actus-date">18 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-17">
    <a class="actus-card-lien" href="https://symbhi.fr/des-rivieres-en-mouvement-partez-a-la-decouverte-du-voyage-des-sediments/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/A5_conf_debat_fred_laval_WEB_page-0001-722x1024.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Des rivières en mouvement : partez à la découverte du voyage des sédiments !</span>
      <span class="actus-texte">Pourquoi trouve-t-on des galets dans le lit des rivières ? D'où viennent-ils ? Comment se déplacent-ils et pourquoi sont-ils indispensables au bon fonctionnement des cours d'eau ? Rendez-vous le 4 décembre à Bourg d'oisans pour une conférence-débat</span>
      <span class="actus-pied"><span class="actus-date">17 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-16">
    <a class="actus-card-lien" href="https://symbhi.fr/le-symbhi-inaugure-son-nouveau-siege/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/DJI_0692-1024x576.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Le SYMBHI inaugure son nouveau siège : un lieu pour travailler ensemble et préparer l’avenir</span>
      <span class="actus-texte">Mardi 10 novembre 2026, le SYMBHI a inauguré son nouveau siège à Saint-Martin-d’Hères, en présence de nombreux élus, partenaires institutionnels et agents du syndicat. Un moment clef dans le développement de la structure, qui se dote d'un lieu de travail partagé, pensé pour favoriser…</span>
      <span class="actus-pied"><span class="actus-date">16 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-15">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/715/45-ici-le-parking-est-presque-gratuit.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/69/715_764_12P-R-Seyssins-Neo-BZEZNIK-Grenoble-Alpes-Metropole.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Ici, le parking est (presque) gratuit !</span>
      <span class="actus-texte">Garer sa voiture en ville sans se ruiner, ça existe... à condition de finir le trajet en tram ou en bus. L'option la plus économique, c'est de stationner dans les P+R. Mode d’emploi.</span>
      <span class="actus-pied"><span class="actus-date">15 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-13">
    <a class="actus-card-lien" href="https://www.arlysere.fr/information-facturation-de-leau/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Information sur votre facture d’eau</span>
      <span class="actus-texte">Information sur votre facture d'eau.</span>
      <span class="actus-pied"><span class="actus-date">13 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-11">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/2-decembre-theatre-forum-sur-lepuisement-parental/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">2 décembre : Thèâtre forum sur l’épuisement parental</span>
      <span class="actus-texte">« Je ne m’en sors plus à la maison… Qui peut m’aider ? » « J’ai besoin de souffler dans mon quotidien. » Ces paroles, exprimées par des parents témoignent d’une réalité parfois difficile à partager : l’épuisement parental. Derrière les difficultés rencontrées au quotidien, certains…</span>
      <span class="actus-pied"><span class="actus-date">11 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-11-10">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/une-soiree-pour-comprendre-les-enjeux-de-leau-et-de-lassainissement-de-votre-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une soirée pour comprendre les enjeux de l’eau et de l’assainissement de votre territoire</span>
      <span class="actus-texte">D’où vient l’eau que nous consommons ? Comment est-elle acheminée, traitée puis restituée au milieu naturel ? Quels sont les défis à relever pour préserver cette ressource et garantir un service de qualité ? Pour répondre à ces questions, Bièvre Est vous invite à trois soirées…</span>
      <span class="actus-pied"><span class="actus-date">10 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-11-09">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152284/fr/documentation-technique-sur-l-eau-votre-avis-compte?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Documentation technique sur l'eau : votre avis compte !</span>
      <span class="actus-texte">Afin d'accompagner au mieux les acteurs des territoires face aux défis de l'eau et du changement climatique, l’agence de l’eau produit et diffuse régulièrement des guides méthodologiques, fiches de retour d’expérience, notes techniques, livrets argumentaires et vidéos pédagogiques…</span>
      <span class="actus-pied"><span class="actus-date">9 novembre 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Communauté du Pays Voironnais" data-jour="2026-11-09">
    <a class="actus-card-lien" href="https://www.paysvoironnais.com/participez-a-la-serd-du-20-au-28-novembre/" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Communauté du Pays Voironnais</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.paysvoironnais.com/wp-content/uploads/2024/02/logo.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Participez à la SERD du 21 au 29 novembre</span>
      <span class="actus-texte">Cette année, la Semaine Européenne de la Réduction des Déchets (SERD 2026), vous invite repenser habitudes, à questionner nos besoins réels et à imaginer des modes de production plus responsables. Le Pays Voironnais vous propose tout un programme pour tester, apprendre et découvrir de…</span>
      <span class="actus-pied"><span class="actus-date">9 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Grenoble-Alpes Métropole" data-jour="2026-11-08">
    <a class="actus-card-lien" href="https://www.grenoblealpesmetropole.fr/actualite/719/45-a-lire-un-nouveau-metropole-mag-et-son-supplement-grenoble-vue-de-l-etranger.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">Grenoble-Alpes Métropole</span>
      <img class="actus-vignette" src="https://www.grenoblealpesmetropole.fr/uploads/Actualite/act_visuel/46/719_226_Illustration-Article-MM26-Neo-BZEZNIK-Grenoble-Alpes-Metropole-5.jpg" alt="" data-defaut="https://www.grenoblealpesmetropole.fr/images/GBI_LAMETRO/logo.svg" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">À lire : un nouveau Métropole Mag et son supplément "Grenoble vue de l'étranger"</span>
      <span class="actus-texte">Un nouveau numéro du Métropole Mag est en cours de distribution dans vos boîtes aux lettres.</span>
      <span class="actus-pied"><span class="actus-date">8 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-06">
    <a class="actus-card-lien" href="https://symbhi.fr/pierre-chatel-reunion-publique-pour-projet-damenagement-de-la-jonche/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/dji_fly_20261030_104248_233_1793353558076_photo_optimized-1024x576.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Pierre-Châtel : réunion publique pour projet d’aménagement de la jonche</span>
      <span class="actus-texte">Une réunion publique est organisée le vendredi 20 novembre 2026 à 17h30, à la salle des fêtes de Pierre-Châtel, pour présenter aux habitants le projet d’aménagement de la Jonche porté par le SYMBHI et la commune afin de protéger la route de la Preite contre les inondations et…</span>
      <span class="actus-pied"><span class="actus-date">6 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-11-06">
    <a class="actus-card-lien" href="https://symbhi.fr/malentraz-la-digue-confortee-pour-mieux-proteger-le-hameau-des-faures/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/11/dji_fly_20261030_093856_212_1793349615417_photo_optimized-1024x576.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Malentraz : la digue confortée pour mieux protéger le hameau des Faures</span>
      <span class="actus-texte">À Valjouffrey, au hameau des Faures, le SYMBHI a engagé des travaux de confortement de la digue en rive gauche du Malentraz. L'objectif : consolider deux secteurs fragilisés par l'érosion et préserver le rôle protecteur de cet ouvrage face aux crues du torrent</span>
      <span class="actus-pied"><span class="actus-date">6 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-05">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/dechets/procedure-inscription-dechetteries/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Procédure inscription déchetteries</span>
      <span class="actus-texte">À partir du 1er janvier 2027, l’accès aux déchetteries de la Communauté de Communes de la Matheysine sera conditionné à une inscription obligatoire sur le site internet dédié. Vous pouvez des à présent vous inscrire. Calendrier à…</span>
      <span class="actus-pied"><span class="actus-date">5 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-05">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/appel-a-projet-residence-actions/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Appel à Projet résidence-actions 2027-2029</span>
      <span class="actus-texte">La Communauté de Communes de la Matheysine lance un nouvel appel à candidature pour la nouvelle résidence-actions d’éducation artistique et culturelle 2027-2029 (Culture scientifique Technique et industrielle &amp; Spectacle vivant) Vous trouverez ci-joint toutes…</span>
      <span class="actus-pied"><span class="actus-date">5 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-04">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/alaune/inscription-vehicule-dechetteries-nouvelles-permanences/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Inscription véhicule déchetteries : nouvelles permanences</span>
      <span class="actus-texte">Sans internet, ni smartphone, ni ordinateur… … ou juste besoin d’aide pour inscrire votre véhicule, venez rencontrer l’ambassadrice. En 2026, des permanences sont organisées dans les déchetteries pendant leurs horaires d’ouverture : 7 décembre…</span>
      <span class="actus-pied"><span class="actus-date">4 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-11-04">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/dechets/nouveaute/faq-modernisation-dechetteries/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">FAQ — Modernisation des déchetteries</span>
      <span class="actus-texte">Les déchetteries du territoire se modernisent. À partir de 2027, l’accès se fera via un système de lecture de plaque d’immatriculation. Pour utiliser les déchetteries, vous pourrez inscrire votre véhicule dès le 1ᵉʳ septembre…</span>
      <span class="actus-pied"><span class="actus-date">4 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-11-03">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/soir%C3%A9e-jeux-le-2011/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Soirée jeux le 20/11</span>
      <span class="actus-pied"><span class="actus-date">3 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-11-03">
    <a class="actus-card-lien" href="https://www.arlysere.fr/podcasts-pastoralisme/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">À pas de troupeau | Podcasts sur le pastoralisme</span>
      <span class="actus-texte">À l’occasion de l’Année internationale du pastoralisme, la Société d’économie alpestre de la Savoie (SEA73) propose « À pas de troupeau », une série de podcasts à la rencontre de celles et ceux qui font vivre le pastoralisme dans les alpages de Savoie et de Haute-Savoie. À travers…</span>
      <span class="actus-pied"><span class="actus-date">3 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-11-02">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/vercors-terre-de-pastoralisme/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Vercors, Terre de pastoralisme</span>
      <span class="actus-pied"><span class="actus-date">2 novembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-10-29">
    <a class="actus-card-lien" href="https://symbhi.fr/isere-amont-curage-de-la-plage-de-depots-n-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/10/20241017_110824-Banc-2-1024x768.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Isère Amont : curage de la plage de dépôts n° 2</span>
      <span class="actus-texte">En novembre et décembre 2026, l’entreprise NGE interviendra sur la plage de dépôts n° 2, située sur la rive droite de l’Isère, côté Crolles</span>
      <span class="actus-pied"><span class="actus-date">29 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-10-28">
    <a class="actus-card-lien" href="https://symbhi.fr/lac-de-paladru-des-travaux-de-curage-pour-preserver-lalimentation-en-eau-de-la-fure/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/10/dji_fly_20260930_115400_186_1790762070399_photo_optimized-1024x576.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Lac de Paladru : des travaux de curage pour préserver l’alimentation en eau de la Fure</span>
      <span class="actus-texte">À Charavines, le SYMBHI engage, à compter du 26 octobre 2026, des travaux de curage à l’exutoire du lac de Paladru afin de maintenir l’écoulement des eaux vers la Fure. Cette intervention, rendue nécessaire par la baisse du niveau du lac et l’accumulation de sédiments, doit permettre…</span>
      <span class="actus-pied"><span class="actus-date">28 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-10-27">
    <a class="actus-card-lien" href="https://www.arlysere.fr/animations-seniors-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Animations Seniors | Nov. – Déc. 2026</span>
      <span class="actus-texte">Découvrez le programme de novembre et décembre 2026 ! Le CIAS d’Arlysère dévoile son nouveau programme d’animations destiné aux personnes de 60 ans et plus, pour les mois de novembre et décembre 2026. Au programme : des activités variées pour bouger, découvrir, partager et se…</span>
      <span class="actus-pied"><span class="actus-date">27 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/journee-technique-natura-2000-lus-la-croix-haute" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Journée technique Natura 2000 à Lus-la-Croix-Haute</span>
      <span class="actus-texte">Journée technique Natura 2000 à Lus-la-Croix-Haute r_bruyere lun, 26/10/2026 - 16:45 Texte Le 24 septembre 2026 s’est tenue la première journée technique de terrain du réseau Natura 2000 Auvergne-Rhône-Alpes dans le secteur Drôme-Isère-Rhône. L’équipe Natura 2000 du Parc naturel…</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Parc naturel régional du Vercors" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://www.parc-du-vercors.fr/parc/resultat-concours-des-prairies-fleuries" target="_blank" rel="noopener">
      <span class="actus-tag src-6">Parc naturel régional du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut actus-vignette--sombre" src="https://www.parc-du-vercors.fr/themes/pnrv/logo.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Résultat du concours des Prairies fleuries</span>
      <span class="actus-texte">Résultat du concours des Prairies fleuries r_bruyere lun, 26/10/2026 - 11:49 Texte Un grand bravo à Éric, Aurélien et Romane Bernard-Guelle du GAEC de Cybèle (Montaud), lauréats du concours local des Prairies fleuries 2026 dans la catégorie pâturage exclusif. Portrait d'agriculteur…</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/a-partir-du-26-octobre-2026-les-decheteries-passent-a-lheure-dhiver/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette" src="https://www.bievre-est.fr/wp-content/uploads/2026/10/horaires-decheteries-hiver_Page_1-1024x500.jpg" alt="" data-defaut="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">A partir du 26 octobre 2026, les déchèteries passent à l’heure d’hiver</span>
      <span class="actus-texte">Du 26 octobre 2026 au 26 mars 2027, les trois déchèteries de Bièvre Est passent en horaires d’hiver. lundi 13h30 à 16h30 mardi 9h à 12h30 mercredi 9h à 12h30 et 13h30 à 16h30 jeudi fermé vendredi 9h à 12h30 et 13h30 à 16h30 samedi 9h à 12h30 et 13h30 à 16h30 Télécharger les horaires…</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-26">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/le-mag-n105-octobre-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le Mag n°105 | Octobre 2026</span>
      <span class="actus-pied"><span class="actus-date">26 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-10-21">
    <a class="actus-card-lien" href="https://symbhi.fr/au-fil-du-drac-succes-de-notre-semaine-de-sensibilisation/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2026/10/Media-1-1024x768.jpeg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Au Fil du Drac : succès de notre semaine de sensibilisation</span>
      <span class="actus-texte">Du 10 au 15 octobre, le SYMBHI est allé à la rencontre des habitants pour parler prévention des inondations, fonctionnement des digues et préservation de la biodiversité sur le Drac. Retour sur cette semaine qui a rencontré un réel succès</span>
      <span class="actus-pied"><span class="actus-date">21 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-21">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/inauguration-du-transport-%C3%A0-la-demande-1/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Inauguration du transport à la demande solidaire</span>
      <span class="actus-pied"><span class="actus-date">21 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-20">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/o%C3%B9-vont-nos-ordures-m%C3%A9nag%C3%A8res/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Où vont nos ordures ménagères ?</span>
      <span class="actus-pied"><span class="actus-date">20 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de la Matheysine" data-jour="2026-10-19">
    <a class="actus-card-lien" href="https://www.ccmatheysine.fr/web/controle-dechetterie/creation-de-compte-acces-dechetterie/" target="_blank" rel="noopener">
      <span class="actus-tag src-6">CC de la Matheysine</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccmatheysine.fr/web/wp-content/uploads/2015/12/favicon1-300x300.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Création de compte accès déchetterie</span>
      <span class="actus-pied"><span class="actus-date">19 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-16">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/cet-hiver-habillez-votre-compteur-deau/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Cet hiver, habillez votre compteur d'eau !</span>
      <span class="actus-pied"><span class="actus-date">16 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-16">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/rapport-annuel-sur-le-prix-et-la-qualit%C3%A9-des-services-publics-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Rapport annuel sur le prix et la qualité des services publics 2025</span>
      <span class="actus-pied"><span class="actus-date">16 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-10-15">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28900/2613-bilan-du-world-cleanup-day-2026-en-haute-tarentaise.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/cd/28900_411_20261001_134135_fx.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Bilan du World Cleanup Day 2026 en Haute Tarentaise</span>
      <span class="actus-texte">L’association World Cleanup Day s’engage à ce que les opérations de nettoyage soient un tremplin pour inciter les changements de comportement et sensibiliser les individus à adopter des pratiques plus responsables en matière de consommation et de gestion des déchets.</span>
      <span class="actus-pied"><span class="actus-date">15 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC du Massif du Vercors" data-jour="2026-10-12">
    <a class="actus-card-lien" href="https://vercors.org/fr/actualites/les-d%C3%A9ch%C3%A8teries-changent-dhoraires-douverture/" target="_blank" rel="noopener">
      <span class="actus-tag src-7">CC du Massif du Vercors</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://static.vercors.org/img/logo.ed8f4cc596e7.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Les déchèteries changent d'horaires d'ouverture</span>
      <span class="actus-pied"><span class="actus-date">12 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152035/fr/le-comite-de-bassin-rhone-mediterranee-se-reunit-dans-un-contexte-hydrologique-degrade?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le comité de bassin Rhône-Méditerranée se réunit dans un contexte hydrologique dégradé</span>
      <span class="actus-texte">Le comité de bassin Rhône-Méditerranée s’est réuni, ce jeudi 8 octobre 2026, sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence d’Étienne GUYOT, préfet de la région Auvergne-Rhône-Alpes, préfet coordonnateur du bassin. L’assemblée…</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_152031/fr/reunion-du-comite-de-bassin-rhone-mediterranee-dans-un-contexte-hydrologique-degrade?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Réunion du comité de bassin Rhône-Méditerranée dans un contexte hydrologique dégradé</span>
      <span class="actus-texte">Le comité de bassin Rhône-Méditerranée s’est réuni, ce jeudi 8 octobre 2026, sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence d’Étienne GUYOT, préfet de la région Auvergne-Rhône-Alpes, préfet coordonnateur du bassin. L’assemblée…</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/delais-paiement-factures-eau/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Délais paiement factures eau</span>
      <span class="actus-texte">Pour les factures d’eau reçues en boîtes aux lettres après le 12 octobre, la date d’échéance pour le règlement est exceptionnellement fixée au 15 novembre, contrairement à la date du 23 octobre indiquée sur la facture.</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="SYMBHI (Isère et Drac)" data-jour="2026-10-08">
    <a class="actus-card-lien" href="https://symbhi.fr/schema-damenagement-de-la-romanche-ou-en-est-on/" target="_blank" rel="noopener">
      <span class="actus-tag src-0">SYMBHI (Isère et Drac)</span>
      <img class="actus-vignette" src="https://symbhi.fr/wp-content/uploads/2021/03/p1000773-1024x768.jpg" alt="" data-defaut="https://symbhi.fr/wp-content/uploads/2019/12/Logo-SYMBHI.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Schéma d’aménagement de la Romanche : où en est-on ?</span>
      <span class="actus-texte">Le diagnostic est posé, un scénario d'aménagement est à l'étude. Explications sur une démarche engagée depuis 2023 pour réduire les risques d'inondation et mieux prendre en compte les rivières du territoire</span>
      <span class="actus-pied"><span class="actus-date">8 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-06">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/bievre-est-et-le-festival-les-forestivites/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette" src="https://www.bievre-est.fr/wp-content/uploads/2026/10/26_10_FORESTIVITES-AFFICHE-724x1024.png" alt="" data-defaut="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Bièvre Est et le festival “Les Forestivités”</span>
      <span class="actus-texte">Les Forestivités est un festival qui propose un programme riche en animations, visites, rencontres et ateliers pour plonger dans l’univers de la forêt et du bois local dans tout l’Isère. Le fil conducteur du festival est de « (re)connecter la forêt et le bois » pour mieux comprendre…</span>
      <span class="actus-pied"><span class="actus-date">6 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-10-05">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/vigilance-secheresse/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Izeaux : vigilance sécheresse</span>
      <span class="actus-texte">Izeaux : sécheresse ! Appel aux usagers de l’eau potable La commune d’Izeaux est placée en restriction sécheresse niveau CRISE (niveau le plus haut) depuis le 13/07/2026. Du fait de l’absence de pluies significatives au cours de l’été, la situation est la suivante : Débit des sources…</span>
      <span class="actus-pied"><span class="actus-date">5 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-10-04">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28771/2613-une-station-d-epuration-modernisee-pour-une-transition-ecologique-amorcee.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/cb/28771_732_INAUGURATION-BSM-2-11.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Une station d'épuration modernisée pour une transition écologique amorcée</span>
      <span class="actus-texte">20 millions d’euros investis pour augmenter la capacité de traitement, mieux protéger l’Isère et produire localement une partie de l’énergie nécessaire au fonctionnement de l’équipement. Après trois annnées de travaux, la communauté de communes de Haute Tarentaise (CCHT) a inauguré la…</span>
      <span class="actus-pied"><span class="actus-date">4 octobre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-09-29">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/09/29/journee-nationale-de-la-resilience-actions-en-oisans/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Journée nationale de la résilience : actions en Oisans</span>
      <span class="actus-pied"><span class="actus-date">29 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2026-09-24">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/3647/3783-formation-base-bafa.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/bd/3647_811_VIsuel_site-2027.jpg" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Formation base BAFA</span>
      <span class="actus-texte">Une session de base BAFA est organisée à Montmélian du 20 au 27 février 2027.</span>
      <span class="actus-pied"><span class="actus-date">24 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-09-24">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28654/2613-des-compacteurs-de-canettes-pour-soutenir-les-actions-locales-des-p-tits-doudous.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/ff/28654_537_Compacteur-canettes-hopital-BSM-CCHT.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Des compacteurs de canettes pour soutenir les actions locales des P'tits doudous</span>
      <span class="actus-texte">La communauté de communes de Haute Tarentaise (CCHT) finance l’achat de deux compacteurs de canettes afin de développer la collecte et le recyclage des canettes en aluminium, au profit de l’association Les P’tits Doudous de Tarentaise.</span>
      <span class="actus-pied"><span class="actus-date">24 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-09-23">
    <a class="actus-card-lien" href="https://www.arlysere.fr/ateliers-numeriques-septembre-et-decembre-2026-sur-le-territoire/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Ateliers numériques | Septembre- décembre sur le territoire</span>
      <span class="actus-texte">Venez participer à nos ateliers numériques ! Ils sont ouverts à l'ensemble des habitants de notre territoire. Inscrivez-vous !</span>
      <span class="actus-pied"><span class="actus-date">23 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-09-09">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28451/2613-semaine-bleue-en-haute-tarentaise-du-5-au-10-octobre-2026.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/1d/28451_518_05-au-10.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Semaine Bleue en Haute Tarentaise, du 5 au 10 octobre 2026</span>
      <span class="actus-texte">« Relions tous les âges dans des territoires engagés » : la Semaine Bleue invite à se retrouver, partager et créer du lien entre petits et grands !</span>
      <span class="actus-pied"><span class="actus-date">9 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-09-09">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/09/09/atelier-facturation-electronique/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Atelier facturation électronique</span>
      <span class="actus-pied"><span class="actus-date">9 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Bièvre Est" data-jour="2026-09-07">
    <a class="actus-card-lien" href="https://www.bievre-est.fr/blog/ticket-culture-2026/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">CC Bièvre Est</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.bievre-est.fr/wp-content/uploads/2022/09/logo_BE.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Ticket Culture 2026</span>
      <span class="actus-texte">Le festival Ticket culture approche à grands pas ! La billetterie du Ticket culture ouvrira le samedi 3 octobre en ligne et sur place à partir de 14h à la médiathèque La Fée verte. Pour bien débuter ce festival vous pourrez assister à la conférence de Jean Bruasse “Et si Jacquard…</span>
      <span class="actus-pied"><span class="actus-date">7 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-09-06">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28390/2613-accompagnement-de-proximite-aux-entrepreneurs-du-territoire.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/a8/28390_674_28390_574_Affiche-A3-actions-2026-BSM_version-ok.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Accompagnement de proximité aux entrepreneurs du territoire</span>
      <span class="actus-texte">💡La CCI Savoie et ses partenaires (France Travail, banques partenaires, etc.) proposent, tout au long de l’année 2026, un accompagnement de proximité aux entrepreneurs du territoire au Campus Alpin Bourg Saint Maurice.</span>
      <span class="actus-pied"><span class="actus-date">6 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-09-03">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28374/2613-journees-europeennes-du-patrimoine-a-seez-un-week-end-pour-decouvrir-le-patrimoine-autrement.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/b3/28374_006_28374_975_JEP-1350x1080px.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Journées Européennes du Patrimoine : À Séez, un week-end pour découvrir le patrimoine autrement</span>
      <span class="actus-texte">Les samedi 19 et dimanche 20 septembre 2026, Séez participe aux Journées européennes du patrimoine et invite habitants comme visiteurs à pousser les portes de ses lieux emblématiques. Pendant deux jours, le patrimoine se découvre à travers des visites, des animations, des spectacles…</span>
      <span class="actus-pied"><span class="actus-date">3 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-09-03">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/09/03/grandir-en-oisans-2/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Grandir en Oisans</span>
      <span class="actus-pied"><span class="actus-date">3 septembre 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Arlysère" data-jour="2026-08-31">
    <a class="actus-card-lien" href="https://www.arlysere.fr/complementaire-sante/" target="_blank" rel="noopener">
      <span class="actus-tag src-2">Arlysère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.arlysere.fr/wp-content/uploads/2023/07/A-logo-Arlysere.svg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une complémentaire santé accessible à tous !</span>
      <span class="actus-texte">Afin de faciliter l’accès à une complémentaire santé adaptée et à des tarifs maîtrisés, Arlysère, en partenariat avec la mutuelle savoyarde Entre Nous, propose deux dispositifs : « Mutuelle intercommunale » et « Ma mutuelle Région Auvergne-Rhône-Alpes ». Ces dispositifs s’adressent…</span>
      <span class="actus-pied"><span class="actus-date">31 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-08-26">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/08/26/conference-logement-a-livet-et-gavet/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conférence logement à Livet-et-Gavet</span>
      <span class="actus-pied"><span class="actus-date">26 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-08-24">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28236/2613-a-tavola-une-journee-gourmande-au-col-du-petit-saint-bernard.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/01/28236_933_05.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">A Tavola ! Une journée gourmande au col du Petit Saint-Bernard</span>
      <span class="actus-texte">Le samedi 5 septembre 2026, le col du Petit Saint-Bernard accueille la 2e édition de « A Tavola ! Goûtez au Petit Saint-Bernard », une journée placée sous le signe du terroir, de la gastronomie et du patrimoine.</span>
      <span class="actus-pied"><span class="actus-date">24 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-08-24">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151694/fr/emmanuel-donnaint-nouveau-directeur-en-rhone-alpes-de-l-agence-de-l-eau?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Emmanuel Donnaint, nouveau directeur en Rhône-Alpes de l’agence de l’eau</span>
      <span class="actus-texte">Emmanuel Donnaint, ingénieur divisionnaire de l’Industrie et des Mines, est le nouveau directeur de la délégation de l’agence de l’eau Rhône Méditerranée Corse à Lyon depuis le 1er juillet dernier. Il succède à Nicolas Alban. Depuis près de 4 ans, Emmanuel Donnaint était conseiller…</span>
      <span class="actus-pied"><span class="actus-date">24 août 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-08-23">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28212/2613-ma-toute-petite-ecole-le-film-tourne-en-haute-tarentaise-bientot-au-cinema.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/15/28212_566_Bannie-Cre-e-uve-unement-Facebook-MA-TOUTE-PETITE-E-uCOLE.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">« Ma toute petite école » : le film tourné en Haute Tarentaise bientôt au cinéma</span>
      <span class="actus-texte">Tourné au cœur de notre territoire, « Ma toute petite école » sera présenté en avant-première à Bourg-Saint-Maurice le mardi 29 septembre 2026.</span>
      <span class="actus-pied"><span class="actus-date">23 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-08-20">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28189/2613-la-bernardette-un-nouveau-defi-cycliste-entre-france-et-italie.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/a6/28189_611_la-bernardette-panneau-ste-foyai.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">LA BERNARDETTE, un nouveau défi cycliste entre France et Italie</span>
      <span class="actus-texte">Le dimanche 6 septembre 2026, la Haute Tarentaise Vanoise invite les cyclistes à gravir le col du Petit Saint-Bernard, sur une route exceptionnellement réservée aux vélos. Après le lancement de son nouvel itinéraire VTTAE “La Fario”, la Haute Tarentaise Vanoise poursuit sa dynamique…</span>
      <span class="actus-pied"><span class="actus-date">20 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-08-17">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28160/2613-zero-dechet-une-panoplie-de-moyens-a-disposition-pour-les-evenements-locaux.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/f3/28160_934_28160_903_20260731_stand-dechets-EcoDay-Tignes-CCHT.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">« ZÉRO DÉCHET », une panoplie de moyens à disposition pour les événements locaux</span>
      <span class="actus-texte">Le service « Réduction et tri des déchets » sensibilise chaque année les habitants avec les animations « zéro déchet ». Celles-ci se font dans le cadre du Plan local de prévention des Déchets Ménagers et Assimilés, mené par la communauté de communes de Haute Tarentaise depuis 2022.</span>
      <span class="actus-pied"><span class="actus-date">17 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-08-17">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28163/2613-3-nouvelles-bornes-textiles-linges-et-chaussures-a-tignes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/c6/28163_644_28163_626_borne-textile-tignes-2026-CCHT.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">3 nouvelles bornes textiles, linges et chaussures à Tignes</span>
      <span class="actus-texte">La communauté de communes de Haute Tarentaise a augmenté le nombre de bornes textiles à Tignes pour répondre à la forte utilisation de ces collecteurs.</span>
      <span class="actus-pied"><span class="actus-date">17 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-08-09">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/28095/2613-festival-de-jazz-manouche-un-voyage-musical-aux-couleurs-des-balkans-et-des-sonorites-gipsy.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/87/28095_608_Jazz-Manouche-320x250px.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">FESTIVAL DE JAZZ MANOUCHE : un voyage musical aux couleurs des Balkans et des sonorités Gipsy</span>
      <span class="actus-texte">Du 23 au 28 août 2026, la Haute Tarentaise Vanoise vibrera au rythme de la 3ᵉ édition du Festival de Jazz Manouche. Pendant cinq jours, places de villages, amphithéâtres et salles de spectacle accueilleront des artistes de renommée internationale pour une programmation gratuite…</span>
      <span class="actus-pied"><span class="actus-date">9 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-08-06">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/08/06/ateliers-lego/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Ateliers LEGO</span>
      <span class="actus-pied"><span class="actus-date">6 août 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-07-29">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27968/2613-les-jours-heureux-4-jours-d-humour-et-de-spectacle-vivant-au-coeur-de-la-vallee.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/c3/27968_466_les-jours-heureux-panneau-ste-foyai.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">LES JOURS HEUREUX : 4 jours d'humour et de spectacle vivant au coeur de la vallée</span>
      <span class="actus-texte">Du 11 au 14 août, la Haute Tarentaise Vanoise accueille la première édition du festival “Les Jours Heureux”. Pendant quatre jours, les villages de Séez, Val d'Isère, Sainte Foy Tarentaise et Villaroger vibreront au rythme d'une programmation mêlant théâtre de rue, humour, cirque…</span>
      <span class="actus-pied"><span class="actus-date">29 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC de l&#x27;Oisans" data-jour="2026-07-29">
    <a class="actus-card-lien" href="https://www.ccoisans.fr/2026/07/29/rencontres-de-leconomie-territoriale-en-oisans/" target="_blank" rel="noopener">
      <span class="actus-tag src-5">CC de l'Oisans</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.ccoisans.fr/wp-content/uploads/2022/04/LOGO-OISANS-QUADRI.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Rencontres de l’Économie Territoriale en Oisans</span>
      <span class="actus-pied"><span class="actus-date">29 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-07-23">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/signature-dune-convention-de-partenariat-entre-leptb-isere-et-edf-hydro-alpes/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/07/convention_EDF_EPTB_isere_1-scaled.jpg" alt="" data-defaut="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Signature d’une convention de partenariat entre l’EPTB Isère et EDF HYDRO Alpes</span>
      <span class="actus-texte">Le mercredi 22 juillet 2026, Christophe REVIL, Président de l’EPTB Isère et Vincent RIVIERE, Directeur de l’unité EDF Hydro Alpes ont signé une convention cadre de partenariat entre HYDRO Alpes et l’EPTB Isère pour la période 2026-2028, en présence d’Annick CRESSENS, 1ère…</span>
      <span class="actus-pied"><span class="actus-date">23 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-07-23">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/christophe-revil-elu-president-de-leptb-isere/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/07/comite_syndical_EPTB_isere_juil_26-scaled.jpg" alt="" data-defaut="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Christophe Revil, élu Président de l’EPTB Isère</span>
      <span class="actus-texte">Réuni pour la première fois dans sa nouvelle composition, le comité syndical de l'EPTB Isère s'est tenu ce lundi 16 juillet 2026</span>
      <span class="actus-pied"><span class="actus-date">23 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151504/fr/le-brgm-et-l-agence-de-l-eau-rhone-mediterranee-corse-renforcent-leur-partenariat-pour-preserver-les-ressources-en-eau-face-au-changement-climatique?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le BRGM et l’agence de l’eau Rhône Méditerranée Corse renforcent leur partenariat pour préserver les ressources en eau face au changement climatique</span>
      <span class="actus-texte">Catherine Lagneau, Présidente-Directrice générale du BRGM (Bureau de Recherches Géologiques et Minières) et Nicolas Mourlon, Directeur général de l’Agence de l’eau Rhône Méditerranée Corse ont signé le 9 juillet un accord cadre de partenariat qui se prolongera jusqu’à 2030. Forts…</span>
      <span class="actus-pied"><span class="actus-date">16 juillet 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151502/fr/le-brgm-et-l-agence-de-l-eau-rhone-mediterranee-corse-renforcent-leur-partenariat-pour-la-preservation-des-ressources-en-eau-face-au-changement-climatique?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le BRGM et l’agence de l’eau Rhône Méditerranée Corse renforcent leur partenariat pour la préservation des ressources en eau face au changement climatique</span>
      <span class="actus-texte">Catherine Lagneau, Présidente-Directrice générale du BRGM (Bureau de Recherches Géologiques et Minières) et Nicolas Mourlon, Directeur général de l’Agence de l’eau Rhône Méditerranée Corse ont signé le 9 juillet un accord cadre de partenariat qui se prolongera jusqu’à 2030. Forts…</span>
      <span class="actus-pied"><span class="actus-date">16 juillet 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-03">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151377/fr/conseil-d-administration-de-l-agence-de-l-eau-bilan-2025-et-vote-du-budget-rectificatif-2026-pour-la-gestion-de-l-eau?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil d’administration de l’agence de l'eau : bilan 2025 et vote du budget rectificatif 2026 pour la gestion de l’eau</span>
      <span class="actus-texte">Ce vendredi 3 juillet, le conseil d’administration de l’agence de l’eau Rhône Méditerranée Corse s’est réuni pour la première fois sous la présidence du préfet Etienne Guyot, préfet de la région Auvergne-Rhône-Alpes et préfet coordonnateur du bassin Rhône-Méditerranée. Les…</span>
      <span class="actus-pied"><span class="actus-date">3 juillet 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-07-02">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27607/2613-aller-retour-un-projet-franco-italien-pour-ameliorer-les-deplacements-en-montagne.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/bd/27607_623_Projet-Alcotra-Aller-Retour-CCHT-25.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">ALLER-RETOUR : un projet franco-italien pour améliorer les déplacements en montagne</span>
      <span class="actus-texte">Le mercredi 25 juin 2026, les partenaires du projet ALCOTRA ALLER-RETOUR se sont réunis pour lancer officiellement cette coopération franco-italienne dédiée à la mobilité durable. Pendant deux ans, les collectivités partenaires expérimenteront de nouvelles solutions pour faciliter les…</span>
      <span class="actus-pied"><span class="actus-date">2 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-02">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151367/fr/le-comite-de-bassin-rhone-mediterranee-s-engage-pour-l-avenir-de-l-eau-dans-les-territoires?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le comité de bassin Rhône-Méditerranée s’engage pour l’avenir de l’eau dans les territoires</span>
      <span class="actus-texte">Réuni ce jour sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence de Etienne GUYOT, préfet de la région Auvergne-Rhône-Alpes, préfet coordonnateur du bassin, le comité de bassin Rhône-Méditerranée a examiné plusieurs dossiers…</span>
      <span class="actus-pied"><span class="actus-date">2 juillet 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-07-02">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151364/fr/le-comite-de-bassin-rhone-mediterranee-s-engage-pour-l-avenir-de-l-eau-et-l-habitabilite-des-territoires?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Le comité de bassin Rhône-Méditerranée s’engage pour l’avenir de l’eau et l'habitabilité des territoires</span>
      <span class="actus-texte">Réuni ce jour sous la présidence de Martial SADDIER, président du Conseil départemental de la Haute-Savoie, en présence de Etienne GUYOT, préfet de la région Auvergne-Rhône-Alpes, préfet coordonnateur du bassin, le comité de bassin Rhône-Méditerranée a examiné plusieurs dossiers…</span>
      <span class="actus-pied"><span class="actus-date">2 juillet 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-07-01">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27594/2613-festival-les-hautes-envolees-quand-les-arts-prennent-de-la-hauteur.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/6a/27594_485_27594_437_STORIES-1920X1080.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">FESTIVAL LES HAUTES ENVOLÉES : Quand les arts prennent de la hauteur</span>
      <span class="actus-texte">Du 6 au 10 juillet, le festival “Les Hautes Envolées” revient pour une deuxième édition haute en couleurs, mêlant cirque aérien, danse, musique et poésie dans des lieux emblématiques de Haute Tarentaise. Un rendez-vous artistique gratuit et accessible à tous, où la création…</span>
      <span class="actus-pied"><span class="actus-date">1 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-07-01">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27595/2613-reflets-du-vivant-une-exposition-photo-a-ciel-ouvert-sur-la-voie-verte.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/7d/27595_936_Capture-d-ecran-2026-07-02-142159.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">“REFLETS DU VIVANT” une exposition photo à ciel ouvert sur la voie verte</span>
      <span class="actus-texte">Du 4 juillet au 16 octobre La voie verte de Haute Tarentaise accueille “Reflets du vivant”, une exposition photographique participative en plein air entre Séez et Villaroger. À travers une sélection d’images réalisées par des photographes amateurs et professionnels, ce parcours…</span>
      <span class="actus-pied"><span class="actus-date">1 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-07-01">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27596/2613-la-tournee-des-villages-de-l-academie-festival-de-musique-des-arcs-fait-vibrer-la-haute-tarentaise-vanoise.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/92/27596_164_27596_921_1080x1350-TOURNEE-VILLAGE-2.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">LA TOURNÉE DES VILLAGES de l'Académie-Festival de Musique des Arcs fait vibrer la Haute Tarentaise Vanoise</span>
      <span class="actus-texte">Du 16 au 30 juillet, l’Académie-Festival de Musique des Arcs quitte les scènes de la station pour partir à la rencontre des habitants et des visiteurs dans les villages de Haute Tarentaise. Véritable singularité dans le paysage musical français, le festival propose chaque été plus de…</span>
      <span class="actus-pied"><span class="actus-date">1 juillet 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2026-06-29">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/23692/3783-budget-participatif-jeunes-edition-2025-2026.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/50/23692_372_visuel-site-actualites.png" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Budget participatif jeunes édition 2025-2026</span>
      <span class="actus-texte">J'agis pour le climat en Cœur de Savoie !</span>
      <span class="actus-pied"><span class="actus-date">29 juin 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-06-29">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/situation-de-secheresse-sur-le-bassin-versant-de-lisere/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2026/06/fiche_vigilance.png" alt="" data-defaut="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Situation de sécheresse sur le bassin versant de l’Isère</span>
      <span class="actus-pied"><span class="actus-date">29 juin 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-26">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151248/fr/l-agence-de-l-eau-devoile-le-palmares-2026-de-la-distinction-ecologique-riviere-en-bon-etat?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">L’agence de l’eau dévoile le palmarès 2026 de la distinction écologique "Rivière en bon état"</span>
      <span class="actus-texte">L’agence de l’eau récompense tous les 2 ans les acteurs des territoires engagés dans la préservation de leurs milieux aquatiques en décernant la distinction "Rivière en bon état" aux cours d’eau des bassins Rhône-Méditerranée et de Corse. Vingt-deux cours d'eau rejoignent la centaine…</span>
      <span class="actus-pied"><span class="actus-date">26 juin 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-26">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151243/fr/l-agence-de-l-eau-rhone-mediterranee-corse-devoile-le-palmares-2026-de-la-distinction-ecologique-riviere-en-bon-etat?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">L’agence de l’eau Rhône Méditerranée Corse dévoile le palmarès 2026 de la distinction écologique "Rivière en bon état"</span>
      <span class="actus-texte">L’agence de l’eau récompense tous les 2 ans les acteurs des territoires engagés dans la préservation de leurs milieux aquatiques en décernant la distinction "Rivière en bon état" aux cours d’eau des bassins Rhône-Méditerranée et de Corse. Vingt-deux cours d'eau rejoignent la centaine…</span>
      <span class="actus-pied"><span class="actus-date">26 juin 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151022/fr/plan-de-bassin-d-adaptation-au-changement-climatique-amplifier-massivement-l-action?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Plan de bassin d'adaptation au changement climatique : amplifier massivement l'action</span>
      <span class="actus-texte">Le changement climatique impacte fortement les ressources en eau et les milieux aquatiques, en particulier sur le bassin Rhône-Méditerranée qui couvre le quart sud-est de la France. Tous les territoires sont vulnérables, sans exception. Il faut agir plus vite et plus fort. C’est…</span>
      <span class="actus-pied"><span class="actus-date">16 juin 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-06-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_151019/fr/bilan-a-2-ans-du-plan-de-bassin-d-adaptation-au-changement-climatique-en-rhone-mediterranee-changer-de-braquet-et-amplifier-massivement-l-action?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Bilan à 2 ans du plan de bassin d’adaptation au changement climatique en Rhône-Méditerranée : changer de braquet et amplifier massivement l'action</span>
      <span class="actus-texte">Le changement climatique impacte fortement les ressources en eau et les milieux aquatiques, en particulier sur le bassin Rhône-Méditerranée qui couvre le quart sud-est de la France. Tous les territoires sont vulnérables, sans exception. Il faut agir plus vite et plus fort. C’est…</span>
      <span class="actus-pied"><span class="actus-date">16 juin 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-06-14">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27241/2613-purple-solstice-une-experience-immersive-de-natacha-rottier-a-l-hospice-du-petit-saint-bernard.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/3c/27241_656_1080x1350-EXPO-PSB.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">“PURPLE SOLSTICE”, une expérience immersive de Natacha Rottier à l'hospice du Petit Saint-Bernard</span>
      <span class="actus-texte">Du 20 juin au 20 septembre - Hospice du Petit Saint-Bernard, Séez À 2 188 mètres d’altitude, entre France et Italie, le col du Petit Saint-Bernard devient cet été le théâtre d’une expérience artistique singulière. L’artiste Natacha Rottier, originaire de La Rosière et aujourd’hui…</span>
      <span class="actus-pied"><span class="actus-date">14 juin 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-06-11">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27218/2613-un-nouvel-espace-pour-l-accueil-de-jour-france-alzheimer-a-bonconseil.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/87/27218_404_20260611_172947-CCHT.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Un nouvel espace pour l'accueil de jour France Alzheimer à Bonconseil</span>
      <span class="actus-texte">Une partie de l’ancienne école de Bonconseil s’est transformée pour accueillir un nouvel espace dédié à l’accueil de jour France Alzheimer en Haute Tarentaise.</span>
      <span class="actus-pied"><span class="actus-date">11 juin 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-06-07">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/27142/2613-un-podcast-cree-par-des-classes-de-cm2-en-collaboration-avec-la-ccht.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/46/27142_472_IMG-20260602-WA0004.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Un Podcast créé par des classes de CM2, en collaboration avec la CCHT</span>
      <span class="actus-texte">Projet porté par Benjamin Groetzinger et réalisé dans le cadre des parcours d'Éducation Artistique et Culturelle.</span>
      <span class="actus-pied"><span class="actus-date">7 juin 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-05-28">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/26980/2613-haute-tarentaise-vanoise-un-ete-ou-la-culture-prend-de-la-hauteur.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/d8/26980_633_Barcelona-Gipsy-Balkan-Orchestra-Dani-Carbonell.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Haute Tarentaise Vanoise : un été où la culture prend de la hauteur</span>
      <span class="actus-texte">Entre sommets mythiques et villages de caractère, la Haute Tarentaise Vanoise déploie une saison culturelle et patrimoniale vibrante. De juin à septembre, la destination transforme ses paysages en scènes à ciel ouvert, où une programmation riche et accessible à tous invite visiteurs…</span>
      <span class="actus-pied"><span class="actus-date">28 mai 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-05-21">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/26902/2613-transports-scolaires-permanences-dans-les-communes.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/41/26902_558_26902_524_08.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Transports scolaires : permanences dans les communes</span>
      <span class="actus-texte">Programmées du 8 juin au 17 juillet 2026. Inscriptions pour la RENTRÉE 2026-2027 Public concerné : élèves de la maternelle au lycée</span>
      <span class="actus-pied"><span class="actus-date">21 mai 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-05-17">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/26822/2613-semaine-de-la-parentalite-du-30-mai-au-10-juin.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/45/26822_899_26822_826_30.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Semaine de la parentalité, du 30 mai au 10 juin</span>
      <span class="actus-texte">Tout un programme conçu pour les familles et leurs enfants de 0 à 17 ans, placé sous le signe de l'échange et la convivialité.</span>
      <span class="actus-pied"><span class="actus-date">17 mai 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2026-05-05">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/une-premiere-etude-portee-par-leptb-isere-pour-une-vision-globale-et-partagee-de-la-ressource-en-eau/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Une première étude portée par l’EPTB Isère, pour une vision globale et partagée de la ressource en eau</span>
      <span class="actus-texte">Le 27 janvier 2026 s’est tenue, à Barraux (38), la première réunion du comité de suivi de l’étude sur la ressource en eau à l’échelle du bassin versant de l’Isère, portée par l’EPTB</span>
      <span class="actus-pied"><span class="actus-date">5 mai 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-05-04">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/26685/2613-transport-social-a-la-demande-reprise-du-service.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/84/26685_515_20210923_171354-fx.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Transport social à la demande : reprise du service</span>
      <span class="actus-texte">Le transport social à la demande est de nouveau en fonctionnement sur le territoire.</span>
      <span class="actus-pied"><span class="actus-date">4 mai 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-04-23">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/26571/2613-ateliers-sur-le-sommeil-pour-les-seniors.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/1e/26571_771_Capture-d-ecran-2026-05-04-180453.png" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Ateliers sur le sommeil pour les séniors</span>
      <span class="actus-texte">Le Service Étoile organise en collaboration avec un intervenant de l’association Brain Up des ateliers pour les séniors sur « Les mécanismes du sommeil ».</span>
      <span class="actus-pied"><span class="actus-date">23 avril 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-04-21">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_150740/fr/julie-colomb-est-la-nouvelle-directrice-de-l-agence-de-l-eau-a-montpellier?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Julie Colomb est la nouvelle directrice de l'agence de l'eau à Montpellier</span>
      <span class="actus-texte">Julie Colomb, ingénieure en chef des ponts, des eaux et des forêts, est la nouvelle directrice de la délégation de l’agence de l’eau Rhône Méditerranée Corse à Montpellier depuis le 16 mars dernier. Elle succède à Karine Bonacina, aujourd’hui directrice départementale adjointe des…</span>
      <span class="actus-pied"><span class="actus-date">21 avril 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-04-21">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_150733/fr/julie-colomb-nouvelle-directrice-de-l-agence-de-l-eau-a-montpellier?xtor=RSS-1" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Julie Colomb, nouvelle directrice de l’agence de l’eau à Montpellier</span>
      <span class="actus-texte">Julie Colomb, ingénieure en chef des ponts, des eaux et des forêts, est la nouvelle directrice de la délégation de l’agence de l’eau Rhône Méditerranée Corse à Montpellier depuis le 16 mars dernier. Elle succède à Karine Bonacina, aujourd’hui directrice départementale adjointe des…</span>
      <span class="actus-pied"><span class="actus-date">21 avril 2026</span><span class="actus-sous-tag">Actualités</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="Agence de l&#x27;eau Rhône Méditerranée Corse" data-jour="2026-04-16">
    <a class="actus-card-lien" href="https://www.eaurmc.fr/jcms/pro_150713/fr/l-agence-de-l-eau-soutient-27-projets-de-paiements-pour-services-environnementaux?xtor=RSS-2" target="_blank" rel="noopener">
      <span class="actus-tag src-1">Agence de l'eau Rhône Méditerranée Corse</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eaurmc.fr/upload/docs/image/png/2023-10/logo_ae_aout2020_web.png" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">L'agence de l'eau soutient 27 projets de paiements pour services environnementaux</span>
      <span class="actus-texte">L’agence de l’eau a sélectionné 27 projets de Paiements pour Services Environnementaux (PSE), portés majoritairement par des collectivités. Ces dernières auront pour rôle d’accompagner les exploitations agricoles de leur territoire autour de projets en faveur de l’eau. A terme, plus…</span>
      <span class="actus-pied"><span class="actus-date">16 avril 2026</span><span class="actus-sous-tag">Communiqués</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Haute Tarentaise" data-jour="2026-04-09">
    <a class="actus-card-lien" href="https://www.hautetarentaise.fr/actualite/26398/2613-academie-festival-de-musique-des-arcs-concert-le-23-avril-a-l-ecole-de-musique.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-0">CC Haute Tarentaise</span>
      <img class="actus-vignette" src="https://www.hautetarentaise.fr/uploads/Actualite/e8/26398_683_26398_592_23.jpg" alt="" data-defaut="https://www.hautetarentaise.fr/images/GBI_CCHT/logo.png" data-sombre="1" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Académie Festival de Musique des Arcs : concert le 23 avril à l'École de Musique</span>
      <span class="actus-texte">Avec : SABINE TAVENARD, FLÛTE - ALICE PICAUD, VIOLONCELLE et MARION LÉNART, HARPE</span>
      <span class="actus-pied"><span class="actus-date">9 avril 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2026-02-16">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/25829/3783-sorties-nature.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/9b/25829_428_visuel_web-2026.jpg" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Sorties nature</span>
      <span class="actus-texte">La Communauté de communes organise des sorties nature gratuites pour les habitants de mars à octobre.</span>
      <span class="actus-pied"><span class="actus-date">16 février 2026</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2025-11-24">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/24986/3783-quels-changements-au-1er-janvier-2026.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/c7/24986_353_Visuel-site.png" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Quels changements au 1er janvier 2026 ?</span>
      <span class="actus-texte">Suite à la dissolution du SIBRECSA le 31 décembre 2025, la Communauté de communes Cœur de Savoie reprend la gestion des déchets sur les 27 communes des secteurs de Montmélian et Valgelon-La Rochette.</span>
      <span class="actus-pied"><span class="actus-date">24 novembre 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-11-18">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/premier-comite-de-concertation-reuni-par-letablissement-public-territorial-de-bassin-de-la-riviere-isere/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2025/11/IMG_4174-scaled.jpg" alt="" data-defaut="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Premier comité de concertation réuni par l’Etablissement Public Territorial du Bassin versant de l’Isère</span>
      <span class="actus-texte">Le 12 novembre 2025, le tout premier comité de concertation du bassin versant de l’Isère s’est réuni dans l’hémicycle du Département de l’Isère. Cette rencontre a rassemblé plus d’une trentaine de structures issues des quatre départements concernés</span>
      <span class="actus-pied"><span class="actus-date">18 novembre 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-07-21">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/signature-de-laccord-cadre-entre-leptb-isere-et-lagence-de-leau-rhone-mediterranee-corse/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette" src="https://www.eptb-isere.fr/wp-content/uploads/2025/07/20250710_165343-1024x778.jpg" alt="" data-defaut="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Signature de l’accord-cadre entre l’EPTB Isère et l’Agence de l’eau Rhône Méditerranée Corse</span>
      <span class="actus-texte">Le jeudi 10 juillet à Grand-Aigueblanche, l’EPTB Isère (Établissement Public Territorial du bassin versant de l’Isère) et l’Agence de l’eau Rhône Méditerranée Corse ont officialisé la signature d’un accord-cadre pour la période 2025-2030</span>
      <span class="actus-pied"><span class="actus-date">21 juillet 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-07-21">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/conseil-syndical-du-2-juillet-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil Syndical du 2 juillet 2025</span>
      <span class="actus-texte">Présentation du comité syndical de l’EPTB Isère du 2 juillet 2025</span>
      <span class="actus-pied"><span class="actus-date">21 juillet 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="CC Cœur de Savoie" data-jour="2025-06-01">
    <a class="actus-card-lien" href="https://www.coeurdesavoie.fr/actualite/23057/3783-besoin-de-conseils-pour-vos-travaux-de-renovation-d-isolation-de-chauffage-de-ventilation.htm" target="_blank" rel="noopener">
      <span class="actus-tag src-4">CC Cœur de Savoie</span>
      <img class="actus-vignette" src="https://www.coeurdesavoie.fr/uploads/Actualite/e4/23057_669_Image.jpeg" alt="" data-defaut="https://www.coeurdesavoie.fr/images/GBI_CCCDS/logo.png" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="if(this.dataset.defaut){this.classList.add('actus-vignette--defaut');if(this.dataset.sombre){this.classList.add('actus-vignette--sombre');}this.src=this.dataset.defaut;this.removeAttribute('data-defaut');}else{this.remove();}">
      <span class="actus-titre">Besoin de conseils pour vos travaux de rénovation, d'isolation, de chauffage, de ventilation ?</span>
      <span class="actus-texte">Prenez rendez-vous gratuitement avec un conseiller France Rénov' à Montmélian, Saint-Pierre d'Albigny et Valgelon-La Rochette !</span>
      <span class="actus-pied"><span class="actus-date">1 juin 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-05-12">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/conseil-syndical-du-26-mars-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Conseil Syndical du 26 mars 2025</span>
      <span class="actus-texte">Réuni le 26 mars 2025, le comité syndical de l’EPTB Isère a adopté une série de décisions structurantes pour l’année à venir</span>
      <span class="actus-pied"><span class="actus-date">12 mai 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  <div class="actus-card" data-source="EPTB Isère" data-jour="2025-02-02">
    <a class="actus-card-lien" href="https://www.eptb-isere.fr/installation-de-leptb-isere-le-21-janvier-2025/" target="_blank" rel="noopener">
      <span class="actus-tag src-3">EPTB Isère</span>
      <img class="actus-vignette actus-vignette--defaut" src="https://www.eptb-isere.fr/wp-content/uploads/2025/02/logo-eptb-horizontal.webp" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()">
      <span class="actus-titre">Installation de l’EPTB Isère le 21 janvier 2025</span>
      <span class="actus-pied"><span class="actus-date">2 février 2025</span></span>
    </a>
    <div class="actus-etats">
      <button type="button" class="actus-switch" role="switch" aria-checked="false" title="Marquer comme lu">
        <span class="actus-switch-piste" aria-hidden="true"><span class="actus-switch-bouton"></span></span>
        <span class="actus-switch-mot">non lu</span>
      </button>
      <button type="button" class="actus-masquer" role="switch" aria-checked="false" title="Masquer cette carte">
        <svg class="actus-masquer-croix" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <span class="actus-masquer-mot">masquer</span>
      </button>
    </div>
  </div>
  </div>
  <nav id="actus-pagination" class="actus-pagination" aria-label="Pagination"></nav>
  <p class="actus-vide" hidden>Aucun article pour cette sélection.</p>

  <details class="actus-info">
    <summary>Gérer votre profil de lecture</summary>
    <p>Vos réglages (articles lus, cartes masquées, sources affichées, période affichée) sont enregistrés dans votre navigateur, sur cet appareil. Rien n'est envoyé au Parlement.</p>
    <p>Ils ne suivent pas d'un appareil à l'autre : un autre navigateur, un autre ordinateur ou un autre téléphone a ses propres réglages. Et si vous effacez les données de votre navigateur, ils s'effacent aussi.</p>
  </details>
</div>
