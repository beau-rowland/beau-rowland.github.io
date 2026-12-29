const projects = [
  {
    id: "autonomous-robot",
    title: "Autonomous robot",
    status: "2026",
    image: "images/robot.jpg",
    alt: "A small two-wheeled robot with exposed wiring on a wooden floor",
    text: "I built this robot with two friends in three weeks, under a senior supervisor at the Royal Military Academy in Brussels. It drives itself and turns away from obstacles. I worked mainly on the hardware, wiring and motor control.",
    link: { label: "View the project on GitHub", url: "https://github.com/beau-rowland/RMA-autonomous-robot" }
  },
  {
    id: "guinness-robot",
    title: "Guinness-pouring robot",
    status: "In progress",
    text: "I am building a robot designed to pour a pint of Guinness."
  },
  {
    id: "rare-earth-metals",
    title: "Rare earth metals",
    status: "Research paper, in progress",
    text: "I am writing a paper on the rare earth metals market.",
    textTile: true
  }
];

const list = document.querySelector(".projects");
const dialog = document.querySelector("dialog");
const content = dialog.querySelector(".dialog-content");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function picture(project, className) {
  const image = element("img", className);
  image.src = project.image;
  image.alt = project.alt || "";
  return image;
}

function openProject(project) {
  const body = element("div", "dialog-body");
  const title = element("h2", "", project.title);
  title.id = "dialog-title";
  body.append(title, element("p", "muted", project.status), element("p", "", project.text));

  if (project.link) {
    const link = element("a", "", project.link.label);
    link.href = project.link.url;
    const paragraph = element("p");
    paragraph.append(link);
    body.append(paragraph);
  }

  const close = element("button", "", "Close");
  close.type = "button";
  close.addEventListener("click", () => dialog.close());
  body.append(close);

  content.replaceChildren(body);
  if (project.image) content.prepend(picture(project, "dialog-image"));
  dialog.classList.toggle("has-image", Boolean(project.image));
  dialog.showModal();
}

for (const project of projects) {
  const item = element("li");
  const tile = element("button", "tile");
  const panel = element("span", "tile-panel");
  tile.type = "button";
  tile.id = project.id;
  tile.setAttribute("aria-haspopup", "dialog");

  if (project.textTile) {
    panel.classList.add("text");
    panel.append(element("span", "tile-title", project.title));
    tile.append(panel);
  } else {
    if (project.image) panel.append(picture(project));
    tile.append(panel, element("span", "tile-title", project.title));
  }

  tile.append(element("span", "muted", project.status));
  tile.addEventListener("click", () => openProject(project));
  item.append(tile);
  list.append(item);
}

dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener("close", () => {
  if (projects.some(project => "#" + project.id === location.hash)) {
    history.replaceState(null, "", location.pathname);
  }
});

function openFromAddress() {
  const project = projects.find(item => "#" + item.id === location.hash);
  if (!project || dialog.open) return;
  const tile = document.getElementById(project.id);
  tile.scrollIntoView({ block: "center", behavior: "instant" });
  tile.focus({ preventScroll: true });
  openProject(project);
}

window.addEventListener("hashchange", openFromAddress);
openFromAddress();
