---
title: Accueil
hide:
  - toc
  - navigation
---

[Voir les sessions ➜](./pages/sessions/){ .md-button .md-button--secondary style="display: block; float: right; clear: right; text-align: center; width: 220px; margin: 20px 0 15px 0; border-radius: 50px !important" }

![logo-accueil](https://github.com/Konsilion/website-parlement-riviere-isere/blob/master/mkdocs/media/banniere-parlement-isere.png?raw=true){style="width: 450px; max-width: 100%" class="logo-accueil logo-accueil-clair"}

<img class="logo-accueil logo-accueil-sombre" src="/media/banniere-parlement-isere-sombre.png" alt="Parlement de la rivière Isère" style="width: 450px; max-width: 100%">


# A l’écoute de la rivière

Le **Parlement de la rivière Isère** entend donner une voix à la rivière : 

- participation citoyenne,
- droits de la nature,
- démarche fluvio-sensible,
- et appropriation des enjeux.

<hr>

<!-- [Au fil de l'eau ➜](./pages/fil_actualite/){ .md-button .md-button--primary } -->

[En savoir plus ➜](./pages/le_parlement/){ .md-button .md-button--primary }
[Nous contacter](./pages/contact/){ .md-button .md-button--secondary }

## Les dernières actualités

<div id="actus-accueil" class="actus-accueil">
  <p class="actus-accueil-vide">Chargement des dernières actualités…</p>
</div>

<p class="actus-accueil-plus">
  <a class="md-button md-button--primary" href="./pages/documentation/actualites/">Plus d'actualités</a>
</p>

<br>

<style>
    /* ---- mode clair (référence) ---- */
    body {
       background-image: url('https://img.freepik.com/photos-gratuite/plan-vertical-vagues-eau-mousseuses-dans-mer_181624-6899.jpg?w=826&t=st=1713434584~exp=1713435184~hmac=1bfad19e0257b8189236e34b1b5e9f6c536d7c398aeb013aba4f43774e8a2166'), linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,1));
       background-repeat: no-repeat;
       background-size: cover;
       background-attachment: fixed;
    }

    .md-container {
        background: rgb(255,255,255,0);
        background: linear-gradient(180deg, rgba(255,255,255,1) 40%, rgba(255,255,255,0.85) 55%, rgba(255,255,255,0.6) 65%, rgba(255,255,255,0) 90%);
    }

    .logo-accueil-sombre { display: none; }

    /* ---- mode sombre : le fond, les voiles et la bannière suivent le schéma ---- */
    body[data-md-color-scheme="slate"] {
       background-image: url('https://img.freepik.com/photos-gratuite/plan-vertical-vagues-eau-mousseuses-dans-mer_181624-6899.jpg?w=826&t=st=1713434584~exp=1713435184~hmac=1bfad19e0257b8189236e34b1b5e9f6c536d7c398aeb013aba4f43774e8a2166'), linear-gradient(to bottom, rgba(30,33,41,0.55), rgba(30,33,41,1));
    }

    body[data-md-color-scheme="slate"] .md-container {
        background: linear-gradient(180deg, rgba(30,33,41,0.96) 40%, rgba(30,33,41,0.88) 55%, rgba(30,33,41,0.70) 65%, rgba(30,33,41,0.30) 90%);
    }

    body[data-md-color-scheme="slate"] .logo-accueil-clair { display: none; }
    body[data-md-color-scheme="slate"] .logo-accueil-sombre { display: inline-block; }

    .md-content{
        margin: 0px auto;
        max-width: 1250px;
        padding: 0px;
    }    

    .md-content__button{display:none}

    .md-typeset ul li {
        margin-top: 0.2em;
        margin-bottom: 0.1em;
        line-height: 1.4;
    }
</style>
