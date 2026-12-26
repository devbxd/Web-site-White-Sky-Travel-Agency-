/* White Sky — the film banner at the top of the home page.
   A silent loop plays behind the headline; "Watch the film" opens the whole film with sound. */
(function () {
  "use strict";

  var banner = document.getElementById("film");
  if (!banner) return;
  var loop = banner.querySelector(".film-loop");
  var toggle = banner.querySelector(".film-toggle");
  var dialog = document.getElementById("filmDialog");
  var film = dialog.querySelector("video");
  var small = matchMedia("(max-width:640px)").matches;
  var saving = navigator.connection && navigator.connection.saveData;
  var stopped = !!saving; /* slow, silent footage: plays for everyone, with a pause button */
  var visible = true;

  function load() { if (!loop.src) loop.src = small ? "assets/video/film-loop-m.mp4" : "assets/video/film-loop.mp4"; }
  function update() {
    if (!stopped && visible && !dialog.open) {
      load();
      var started = loop.play();
      if (started) started.catch(function () {});
    } else loop.pause();
    toggle.classList.toggle("paused", stopped);
    toggle.setAttribute("aria-label", stopped ? "Play background video" : "Pause background video");
  }

  loop.muted = true;
  /* the loop opens on "M&S Travel Agency presents": the headline waits until it has faded */
  loop.addEventListener("timeupdate", function () {
    banner.classList.toggle("intro", loop.currentTime < 2.2 || loop.currentTime > 22.2);
  });
  loop.addEventListener("playing", function () { loop.classList.add("on"); });
  toggle.addEventListener("click", function () { stopped = !stopped; update(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; update(); }).observe(banner);
  }
  update();

  banner.querySelector("[data-film-open]").addEventListener("click", function () {
    if (!film.src) film.src = "assets/video/film.mp4";
    dialog.showModal();
    update();
    film.currentTime = 0;
    var started = film.play();
    if (started) started.catch(function () {});
  });
  dialog.querySelector(".film-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { film.pause(); update(); });
})();
