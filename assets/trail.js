// Release trail reveal (small effect, plays once): the road draws from "start" to "now", stops pop in release order,
// then the moon glows. The page shows everything without this script: content is hidden only under .will-reveal,
// which this script adds, and only when motion is allowed and IntersectionObserver exists.
(function () {
  var trail = document.querySelector(".trail");
  if (!trail || !("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Stop order (oldest first) drives each stop's delay in site.css (--i).
  trail.querySelectorAll(".trail-list > li").forEach(function (li, i) { li.style.setProperty("--i", i); });
  trail.classList.add("will-reveal");
  var io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) { trail.classList.add("is-visible"); io.disconnect(); }
  }, { threshold: 0.2 });
  io.observe(trail);
})();
