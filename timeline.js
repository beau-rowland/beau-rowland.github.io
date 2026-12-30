const entries = [
  { date: "2021", type: "Sport", title: "Began captaining teams",
    text: "Captained Flanders Rugby and Brussels GAA, and vice-captained Touch Belgium.",
    image: "images/captain.jpg", alt: "Young rugby players in striped shirts on a pitch, one pointing" },
  { date: "2021", type: "Work", title: "First side hustle",
    text: "My first side hustle: sunglasses.",
    image: "images/side-hustle.jpg", alt: "Rows of mirrored sunglasses laid out on a dark surface" },
  { date: "2022", type: "Sport", title: "Belgium, junior level",
    text: "Represented Belgium at junior level.",
    image: "images/rugby.jpg", alt: "Two players in Belgium shirts celebrating on the pitch" },
  { date: "June 2023", type: "Work", title: "European Committee of the Regions",
    text: "Work experience at the European Committee of the Regions." },
  { date: "July 2023", type: "Work", title: "Europe Hospitals",
    text: "Europe Hospitals, Brussels.",
    image: "images/hospital.jpg", tall: true, alt: "Beau Rowland in a surgical gown, cap, mask, gloves and shoe covers" },
  { date: "April 2024", type: "Work", title: "Started making content",
    text: "Started making content for social media." },
  { date: "July 2024", type: "Work", title: "Over 1 million views",
    text: "Passed 1 million views and 5,000 followers across all platforms." },
  { date: "September 2025", type: "Engineering", title: "Trinity College Dublin",
    text: "Started engineering at Trinity College Dublin." },
  { date: "September 2025", type: "Finance", title: "Trinity Student Managed Fund",
    text: "Joined the Trinity Student Managed Fund as a junior analyst in Basic Materials." },
  { date: "September 2025", type: "Work", title: "Trinity Ents Committee",
    text: "Elected First Year Representative on the Trinity Ents Committee." },
  { date: "September 2025", type: "Work", title: "Celsius Brand Ambassador",
    text: "Brand Ambassador for Celsius from September 2025 to September 2026.",
    image: "images/celsius.jpg", alt: "Beau Rowland in a Celsius T-shirt holding a can in front of a neon Celsius sign" },
  { date: "May 2026", type: "Work", title: "European School of Brussels II",
    text: "Technician at the European School of Brussels II." },
  { date: "July 2026", type: "Engineering", title: "Autonomous robot",
    text: "I built this robot with two friends in three weeks, under a senior supervisor at the Royal Military Academy in Brussels.",
    image: "images/robot.jpg", alt: "A small two-wheeled robot with exposed wiring on a wooden floor",
    link: { label: "View the project", url: "index.html#autonomous-robot" } },
  { date: "October 2026", type: "Sport", title: "Dublin Marathon",
    text: "Ran the Dublin Marathon in under four hours and raised €3,500 for Pieta House.",
    image: "images/marathon.jpg", alt: "Two people after the Dublin Marathon, one wearing a finisher's medal" },
  { date: "October 2026", type: "Work", title: "Celsius University Ambassador",
    text: "University Ambassador for Celsius from October 2026 to present." },
  { date: "Now", type: "Engineering", title: "Guinness-pouring robot",
    text: "I am building a robot designed to pour a pint of Guinness." },
  { date: "Now", type: "Finance", title: "Rare earth metals paper",
    text: "I am writing a paper on the rare earth metals market." }
];

// A filter appears once at least one entry has its type.
const types = ["Engineering", "Finance", "Writing", "Sport", "Work"];

const filters = document.querySelector(".filters");
const status = document.querySelector("[role=status]");
const track = document.querySelector(".track");
const dates = document.querySelector(".dates");
const wide = matchMedia("(min-width: 48.01rem)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function setOpen(card, open) {
  card.classList.toggle("open", open);
  card.querySelector("button").setAttribute("aria-expanded", open);
}

function closeAll() {
  dates.querySelectorAll(".entry.open").forEach(card => setOpen(card, false));
}

function createEntry(entry, index) {
  const card = element("li", "entry");
  card.dataset.type = entry.type;

  const button = element("button");
  button.type = "button";
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "entry-" + index);
  button.append(element("span", "entry-title", entry.title), element("span", "entry-type muted", entry.type));
  button.addEventListener("click", () => {
    const open = !card.classList.contains("open");
    closeAll();
    setOpen(card, open);
  });

  const detail = element("div", "entry-detail");
  detail.id = "entry-" + index;
  const inner = element("div");
  if (entry.image) {
    const image = element("img");
    image.src = entry.image;
    image.alt = entry.alt || "";
    if (entry.tall) image.className = "tall";
    image.draggable = false;
    inner.append(image);
  }
  inner.append(element("p", "", entry.text));
  if (entry.link) {
    const link = element("a", "", entry.link.label);
    link.href = entry.link.url;
    link.draggable = false;
    const paragraph = element("p");
    paragraph.append(link);
    inner.append(paragraph);
  }
  detail.append(inner);
  card.append(button, detail);
  return card;
}

const columns = new Map();
entries.forEach((entry, index) => {
  if (!columns.has(entry.date)) {
    const column = element("li", "date");
    const group = element("ul");
    column.append(element("h2", "", entry.date), group);
    dates.append(column);
    columns.set(entry.date, group);
  }
  columns.get(entry.date).append(createEntry(entry, index));
});

function applyFilter(type) {
  closeAll();
  let count = 0;
  for (const column of dates.children) {
    let visible = 0;
    for (const card of column.querySelectorAll(".entry")) {
      card.hidden = type !== "All" && card.dataset.type !== type;
      if (!card.hidden) visible += 1;
    }
    column.hidden = visible === 0;
    count += visible;
  }
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", button.textContent === type);
  }
  track.scrollLeft = 0;
  status.textContent = count + (count === 1 ? " entry shown" : " entries shown");
}

for (const type of ["All", ...types.filter(name => entries.some(entry => entry.type === name))]) {
  const button = element("button", "", type);
  button.type = "button";
  button.setAttribute("aria-pressed", type === "All");
  button.addEventListener("click", () => applyFilter(type));
  filters.append(button);
}

document.addEventListener("keydown", event => {
  if (!wide.matches || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  const step = dates.querySelector(".date:not([hidden])").offsetWidth + parseFloat(getComputedStyle(dates).columnGap);
  track.scrollBy({
    left: event.key === "ArrowRight" ? step : -step,
    behavior: reducedMotion.matches ? "instant" : "smooth"
  });
});

track.addEventListener("wheel", event => {
  if (!wide.matches || event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
  const end = track.scrollWidth - track.clientWidth;
  const canMove = event.deltaY > 0 ? track.scrollLeft < end - 1 : track.scrollLeft > 0;
  if (!canMove) return;
  event.preventDefault();
  track.scrollLeft += event.deltaMode === 1 ? event.deltaY * 20 : event.deltaY;
}, { passive: false });

let drag = null;
let dragged = false;

track.addEventListener("pointerdown", event => {
  dragged = false;
  if (!wide.matches || event.pointerType !== "mouse" || event.button !== 0) return;
  drag = { x: event.clientX, left: track.scrollLeft };
});

window.addEventListener("pointermove", event => {
  if (!drag) return;
  const distance = event.clientX - drag.x;
  if (!dragged && Math.abs(distance) < 6) return;
  dragged = true;
  track.classList.add("dragging");
  track.scrollLeft = drag.left - distance;
});

function endDrag() {
  drag = null;
  track.classList.remove("dragging");
}

window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);

track.addEventListener("click", event => {
  if (!dragged) return;
  event.preventDefault();
  event.stopPropagation();
  dragged = false;
}, true);
