const mapOpen = document.querySelector(".map-open");
const mapOverlay = document.querySelector(".map-overlay");
const mapClose = document.querySelector(".map-close");

mapOpen.addEventListener("click", function () {
  mapOverlay.classList.add("map-overlay-open");
});

mapClose.addEventListener("click", function () {
  mapOverlay.classList.remove("map-overlay-open");
});