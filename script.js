// Alternância de idioma (português / inglês)
(function () {
  var titles = {
    pt: "Felipe Pimenta Sodré — Física da Matéria Condensada | UFMA",
    en: "Felipe Pimenta Sodré — Condensed Matter Physics | UFMA"
  };
  var button = document.getElementById("langToggle");

  function apply(lang) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-pt][data-en]").forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    document.title = titles[lang];
    button.textContent = lang === "pt" ? "EN" : "PT";
    button.setAttribute("aria-label", lang === "pt" ? "Switch to English" : "Mudar para português");
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  var saved = "pt";
  try { saved = localStorage.getItem("lang") || "pt"; } catch (e) {}
  if (saved === "en") apply("en");

  button.addEventListener("click", function () {
    apply(document.documentElement.lang === "en" ? "pt" : "en");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
