// Makes a sheet usable at the table: tick boxes, current hit points and notes,
// all saved in this browser only.
const key = "sheet:" + location.pathname;
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}

function save(name, value) {
  saved[name] = value;
  try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
}

// Each run of ☐ in the text becomes a row of buttons.
const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
const runs = [];
while (walker.nextNode()) if (walker.currentNode.data.includes("☐")) runs.push(walker.currentNode);

for (const node of runs) {
  const pieces = node.data.split(/(☐+)/).map((piece, i, all) => {
    if (!piece.startsWith("☐")) return piece.replace(/ $/, "\u00a0");
    const heading = node.parentElement.closest("h3");
    const before = all[i - 1].replace("·", "").trim();
    const label = heading ? heading.textContent.replace(/☐/g, "").trim()
      : before ? before + " slot" : "Wicked token";
    const row = document.createElement("span");
    row.className = "ticks";
    row.append(...[...piece].map((_, n) => {
      const name = `${label} ${n + 1}`;
      const box = document.createElement("button");
      box.type = "button";
      box.className = "tick";
      box.setAttribute("aria-label", name);
      box.setAttribute("aria-pressed", Boolean(saved[name]));
      box.addEventListener("click", () => {
        const on = box.getAttribute("aria-pressed") !== "true";
        box.setAttribute("aria-pressed", on);
        save(name, on);
      });
      return box;
    }));
    return row;
  });
  node.replaceWith(...pieces);
}

document.querySelectorAll("main input[type=checkbox]").forEach((box, i) => {
  box.disabled = false;
  box.checked = Boolean(saved["task " + i]);
  box.addEventListener("change", () => save("task " + i, box.checked));
});

const vitals = document.querySelector(".vitals");
if (vitals) {
  const full = vitals.querySelectorAll("td")[1].textContent.trim();

  const tracker = document.createElement("label");
  tracker.className = "tracker";
  const hp = document.createElement("input");
  hp.type = "number";
  hp.inputMode = "numeric";
  hp.value = saved.hp ?? full;
  hp.addEventListener("input", () => save("hp", hp.value));
  tracker.append("Current hit points", hp);
  document.querySelector(".abilities").after(tracker);

  const notes = document.createElement("label");
  notes.className = "notes";
  const text = document.createElement("textarea");
  text.value = saved.notes ?? "";
  text.addEventListener("input", () => save("notes", text.value));
  notes.append("Notes", text);

  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "reset";
  reset.textContent = "Clear all boxes and refill hit points";
  reset.addEventListener("click", () => {
    saved = { notes: text.value };
    save("hp", full);
    hp.value = full;
    document.querySelectorAll(".tick").forEach((box) => box.setAttribute("aria-pressed", false));
  });

  document.querySelector("main").append(notes, reset);
}
