/* Page « Actualités » : filtre de sources (dropdown à cases à cocher).
   Sans #actus-app dans la page, ce script ne fait rien. */
(function () {
    "use strict";

    var app = document.getElementById("actus-app");
    if (!app) { return; }

    var dd = app.querySelector(".actus-dd");
    var toggle = app.querySelector(".actus-dd-toggle");
    var menu = app.querySelector(".actus-dd-menu");
    var toutBtn = app.querySelector(".actus-dd-all");
    var resume = app.querySelector(".actus-dd-resume");
    var compteur = app.querySelector(".actus-compteur-nb");
    var compteurMot = app.querySelector(".actus-compteur-mot");
    var cartes = Array.prototype.slice.call(app.querySelectorAll(".actus-card"));
    var vide = app.querySelector(".actus-vide");
    if (!dd || !toggle || !menu) { return; }

    var cases = Array.prototype.slice.call(menu.querySelectorAll('input[type="checkbox"]'));

    function ouvert() { return toggle.getAttribute("aria-expanded") === "true"; }

    function ouvrir(etat) {
        toggle.setAttribute("aria-expanded", etat ? "true" : "false");
        menu.hidden = !etat;
    }

    function filtre() {
        var actives = {};
        cases.forEach(function (c) { if (c.checked) { actives[c.value] = true; } });
        var total = cases.length;
        var nb = 0;

        cartes.forEach(function (carte) {
            var visible = actives[carte.getAttribute("data-source")] === true;
            carte.hidden = !visible;
            if (visible) { nb += 1; }
        });

        if (compteur) { compteur.textContent = String(nb); }
        if (compteurMot) { compteurMot.textContent = nb === 1 ? "article" : "articles"; }
        if (vide) { vide.hidden = nb !== 0; }

        var coches = cases.filter(function (c) { return c.checked; }).length;
        var tous = coches === total;
        toggle.classList.toggle("actif", !tous);
        if (resume) {
            if (tous) {
                resume.textContent = "Toutes";
            } else if (coches === 0) {
                resume.textContent = "Aucune";
            } else {
                resume.textContent = coches + (coches > 1 ? " sources" : " source");
            }
        }
    }

    toggle.addEventListener("click", function (e) {
        e.preventDefault();
        ouvrir(!ouvert());
    });

    cases.forEach(function (c) { c.addEventListener("change", filtre); });

    if (toutBtn) {
        toutBtn.addEventListener("click", function () {
            cases.forEach(function (c) { c.checked = true; });
            filtre();
        });
    }

    document.addEventListener("click", function (e) {
        if (ouvert() && !dd.contains(e.target)) { ouvrir(false); }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && ouvert()) {
            ouvrir(false);
            toggle.focus();
        }
    });

    filtre();
})();
