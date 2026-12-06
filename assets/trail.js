// Release trail hook for the reveal effect: adds .is-visible to .trail when it scrolls into view.
// Content never depends on this script (no class = everything shown).
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var trail = document.querySelector(".trail");
    if (!trail || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { trail.classList.add("is-visible"); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(trail);
  });
})();
