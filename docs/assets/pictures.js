// Tapping a picture shows it full screen on black, with nothing else in view,
// so it can be held up to the players. Tap again, or press Escape or Back, to close.
const page = [...document.body.children];
const viewer = document.createElement("button");
viewer.type = "button";
viewer.className = "viewer";
viewer.ariaLabel = "Close picture";
viewer.hidden = true;
const large = document.createElement("img");
large.alt = "";
viewer.append(large);
document.body.append(viewer);
let opener;

function openViewer(button, picture) {
  opener = button;
  large.src = picture.src;
  viewer.hidden = false;
  page.forEach((part) => { part.inert = true; });
  viewer.focus();
  // iPhones can't do this for pictures; there the viewer still fills the page.
  viewer.requestFullscreen?.().catch(() => {});
}

function closeViewer() {
  if (viewer.hidden) return;
  viewer.hidden = true;
  page.forEach((part) => { part.inert = false; });
  if (document.fullscreenElement) document.exitFullscreen();
  opener.focus({ preventScroll: true });
}

viewer.addEventListener("click", closeViewer);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeViewer();
});
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) closeViewer();
});

for (const picture of document.querySelectorAll("main img")) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "picture";
  button.ariaLabel = `Show full screen: ${picture.alt}`;
  picture.replaceWith(button);
  button.append(picture);
  button.addEventListener("click", () => openViewer(button, picture));
}
