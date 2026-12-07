const projects = [
  {
    title: "Bio Page",
    description: "My first HTML and CSS page.",
    category: "HTML"
  },
  {
    title: "Responsive Nav",
    description: "A flexbox nav bar that adapts.",
    category: "CSS"
  },
  {
    title: "Grid Gallery",
    description: "Cards laid out with CSS Grid.",
    category: "CSS"
  },
  {
    title: "Contact Form",
    description: "A form with validation.",
    category: "HTML"
  }
];

const grid = document.querySelector("#projectsGrid");
const filterBar = document.querySelector("#projectFilters");
let activeFilter = "All";

function renderProjects(filter) {
  if (!grid) return;
  grid.innerHTML = "";

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  filtered.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const titleEl = document.createElement("h3");
    titleEl.textContent = project.title;

    const descEl = document.createElement("p");
    descEl.textContent = project.description;

    const catEl = document.createElement("span");
    catEl.className = "project-category";
    catEl.textContent = project.category;

    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(catEl);
    grid.appendChild(card);
  });
}

if (filterBar) {
  const categories = ["All", "HTML", "CSS"];
  filterBar.innerHTML = "";

  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (category === activeFilter ? " active" : "");
    btn.textContent = category;

    btn.addEventListener("click", () => {
      activeFilter = category;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(activeFilter);
    });

    filterBar.appendChild(btn);
  });
}

renderProjects(activeFilter);

// Contact Form Reply
const form = document.querySelector("#contactForm");
const message = document.querySelector("#formMessage");

if (form && message) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const submitBtn = form.querySelector("button[type='submit']");
    const nameInput = document.querySelector("#name");
    const textInput = document.querySelector("#message");

    const name = nameInput ? nameInput.value.trim() : "";
    const text = textInput ? textInput.value.trim() : "";

    if (submitBtn) {
      submitBtn.classList.add("submitted");
      setTimeout(() => submitBtn.classList.remove("submitted"), 600);
    }

    message.classList.add("is-visible");

    if (name === "" || text.length < 4) {
      message.classList.remove("success");
      message.classList.add("error");
      message.textContent = "Please enter your name and a message.";
      return;
    }

    message.classList.remove("error");
    message.classList.add("success");
    message.textContent = "Thanks, " + name + "! Your message was received.";
    form.reset();
  });
}