(() => {
  "use strict";

  const ARTICLES = [
    {
      id: "tiny-robot-maze",
      title: "A tiny robot learns the maze by making mistakes",
      category: "Tech",
      tone: "blue",
      author: "Sample Desk",
      date: "Nov 29, 2026",
      read: 4,
      summary: "A tabular Q-learning agent is enough to show the core loop: observe, act, reward, update.",
      body: "Reinforcement learning looks mysterious until you reduce it to a table and a loop.\n\nThe agent observes a state, chooses an action, receives a reward, and nudges its estimate of that action upward or downward. Repeat that enough times and a path appears.\n\nThe maze demo in the Robotics Lab uses exactly that idea. It is small, inspectable, and fast enough to train in the browser."
    },
    {
      id: "sleep-and-memory",
      title: "Why sleep may be the most practical memory tool",
      category: "Science",
      tone: "green",
      author: "Sample Desk",
      date: "Nov 29, 2026",
      read: 5,
      summary: "Consolidation research keeps pointing in the same direction: rest is part of the work.",
      body: "Memory is not a filing cabinet. It is a process that continues after the study session ends.\n\nSleep appears to help stabilize and reorganize new information. That does not make late-night cramming useless, but it does make rest part of the learning strategy rather than a break from it.\n\nThe practical version is unglamorous: consistent sleep, spaced review, and fewer all-nighters."
    },
    {
      id: "small-cities",
      title: "Small cities are rethinking the main street",
      category: "World",
      tone: "orange",
      author: "Sample Desk",
      date: "Nov 28, 2026",
      read: 6,
      summary: "Fewer parking spaces, more places to sit, and a willingness to test changes quickly.",
      body: "The main street experiment is simple: remove a few parking spots, add tables and trees, and watch what happens.\n\nEarly results are mixed but instructive. Foot traffic rises in some blocks and barely changes in others. The lesson is not that one design fits every town. It is that small cities can test cheaply.\n\nWhen the cost of trying is low, the cost of being wrong is also low."
    },
    {
      id: "browser-tools",
      title: "The browser is quietly becoming a better toolkit",
      category: "Tech",
      tone: "purple",
      author: "Sample Desk",
      date: "Nov 28, 2026",
      read: 3,
      summary: "Canvas, local storage, and modern JavaScript cover more than people expect.",
      body: "Not every project needs a framework and a build pipeline.\n\nA canvas element can render a maze. Local storage can remember bookmarks. A single JavaScript file can handle state, events, and layout.\n\nThe constraint is useful. When the toolset is small, the shape of the problem becomes clearer."
    },
    {
      id: "quiet-business",
      title: "The quiet business of boring software",
      category: "Business",
      tone: "slate",
      author: "Sample Desk",
      date: "Nov 27, 2026",
      read: 7,
      summary: "Reliable internal tools rarely make headlines, but they keep companies moving.",
      body: "The most important software in many companies is not the app customers see.\n\nIt is the scheduling tool, the inventory checker, the report generator, and the tiny script that saves someone twenty minutes every day.\n\nBoring software is a compliment. It means the tool is doing its job without asking for attention."
    },
    {
      id: "reading-habits",
      title: "Reading habits are shifting, not disappearing",
      category: "Culture",
      tone: "pink",
      author: "Sample Desk",
      date: "Nov 27, 2026",
      read: 4,
      summary: "People still read. They just read in more formats and more places than before.",
      body: "The death of reading gets announced regularly. The evidence is messier.\n\nPeople read long articles on phones, short posts on laptops, and books in between meetings. The format changes, but attention still finds a home.\n\nThe useful question is not whether people read. It is what makes reading feel worth the effort."
    },
    {
      id: "materials",
      title: "A new material that gets tougher when stretched",
      category: "Science",
      tone: "green",
      author: "Sample Desk",
      date: "Nov 26, 2026",
      read: 5,
      summary: "Researchers are finding clever ways to make soft materials behave less predictably.",
      body: "Most materials weaken as they stretch. A new class of engineered materials does the opposite in controlled conditions.\n\nThe work is still early, but the idea is promising for protective gear, flexible electronics, and medical devices.\n\nThe interesting part is not a single breakthrough. It is the growing ability to design behavior instead of accepting it."
    },
    {
      id: "open-source",
      title: "Open source maintainers are setting boundaries",
      category: "Tech",
      tone: "blue",
      author: "Sample Desk",
      date: "Nov 26, 2026",
      read: 6,
      summary: "Saying no is becoming a survival skill for small projects with large audiences.",
      body: "A popular open source project can become a public utility without becoming a public company.\n\nMaintainers are increasingly explicit about what they will and will not support. That can feel abrupt to users, but it is often the difference between a project surviving and burning out.\n\nHealthy boundaries are part of healthy software."
    },
    {
      id: "city-trees",
      title: "City trees are infrastructure, not decoration",
      category: "World",
      tone: "green",
      author: "Sample Desk",
      date: "Nov 25, 2026",
      read: 4,
      summary: "Shade, drainage, and air quality make urban trees a practical investment.",
      body: "A tree is easy to treat as scenery. In a hot city, it is closer to infrastructure.\n\nShade lowers surface temperatures. Roots help with drainage. Leaves filter some pollution. The benefits are uneven, but they are measurable.\n\nThe hard part is maintenance. Planting is the easy photo. Keeping trees alive is the work."
    },
    {
      id: "focus",
      title: "Focus is a system, not a personality trait",
      category: "Culture",
      tone: "orange",
      author: "Sample Desk",
      date: "Nov 25, 2026",
      read: 3,
      summary: "Environment design beats willpower more often than people admit.",
      body: "People talk about focus as if it were a character trait. It is usually a setup problem.\n\nA quiet room, a clear next step, and a phone in another room do more than a motivational slogan. The goal is to make the right action easy and the wrong action slightly annoying.\n\nThat is less dramatic than discipline. It is also more reliable."
    }
  ];

  const SAMPLE_LABEL = "DEMO / SAMPLE – not real news";

  const CATEGORIES = ["All", "Tech", "Science", "World", "Business", "Culture", "Bookmarks"];

  let saved = [];
  try {
    const raw = JSON.parse(localStorage.getItem("kartys-bookmarks") || "[]");
    if (Array.isArray(raw)) saved = raw;
  } catch (_) {}

  const state = {
    category: "All",
    query: "",
    bookmarks: new Set(saved)
  };

  const $ = (sel) => document.querySelector(sel);
  const grid = $("#grid");
  const hero = $("#hero");
  const chips = $("#chips");
  const empty = $("#empty");
  const search = $("#search");
  const sectionTitle = $("#section-title");
  const clearBookmarks = $("#clear-bookmarks");
  const modal = $("#modal");
  const modalClose = $("#modal-close");
  const modalKicker = $("#modal-kicker");
  const modalTitle = $("#modal-title");
  const modalByline = $("#modal-byline");
  const modalBody = $("#modal-body");

  function saveBookmarks() {
    localStorage.setItem("kartys-bookmarks", JSON.stringify([...state.bookmarks]));
  }

  function isBookmarked(id) {
    return state.bookmarks.has(id);
  }

  function toggleBookmark(id) {
    if (state.bookmarks.has(id)) state.bookmarks.delete(id);
    else state.bookmarks.add(id);
    saveBookmarks();
    render();
  }

  function filteredArticles() {
    const q = state.query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const categoryOk =
        state.category === "All" ||
        (state.category === "Bookmarks" ? state.bookmarks.has(a.id) : a.category === state.category);
      const queryOk =
        !q ||
        [a.title, a.summary, a.body, a.author, a.category]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return categoryOk && queryOk;
    });
  }

  function renderChips() {
    chips.innerHTML = CATEGORIES.map((cat) => {
      const active = state.category === cat ? " active" : "";
      return `<button class="chip${active}" data-cat="${cat}">${cat}</button>`;
    }).join("");
    clearBookmarks.hidden = state.category !== "Bookmarks";
  }

  function bookmarkButton(a) {
    const on = isBookmarked(a.id);
    return `<button class="bookmark${on ? " on" : ""}" data-bookmark="${a.id}" aria-label="Bookmark">${on ? "★" : "☆"}</button>`;
  }

  function heroMarkup(a) {
    return `
      <article class="hero-card" data-id="${a.id}">
        <div class="hero-art tone-${a.tone}">${a.category}</div>
        <div class="hero-copy">
          <p class="sample-label">${SAMPLE_LABEL}</p>
          <p class="kicker">Top story</p>
          <h2>${a.title}</h2>
          <p>${a.summary}</p>
          <div class="hero-meta">
            <span>${a.author}</span>
            <span>·</span>
            <span>${a.date}</span>
            <span>·</span>
            <span>${a.read} min read</span>
            ${bookmarkButton(a)}
          </div>
        </div>
      </article>
    `;
  }

  function cardMarkup(a) {
    return `
      <article class="card" data-id="${a.id}">
        <div class="thumb tone-${a.tone}">${a.category}</div>
        <div class="card-body">
          <p class="sample-label">${SAMPLE_LABEL}</p>
          <div class="meta"><span>${a.category}</span><span>${a.read} min</span></div>
          <h3>${a.title}</h3>
          <p>${a.summary}</p>
          <div class="card-foot">
            <span>${a.author} · ${a.date}</span>
            ${bookmarkButton(a)}
          </div>
        </div>
      </article>
    `;
  }

  function render() {
    const items = filteredArticles();
    renderChips();

    sectionTitle.textContent =
      state.category === "Bookmarks" ? "Bookmarks" :
      state.category === "All" ? "Latest" :
      state.category;

    const showHero = items.length > 0 && state.category !== "Bookmarks";
    hero.hidden = !showHero;
    hero.innerHTML = showHero ? heroMarkup(items[0]) : "";

    const rest = showHero ? items.slice(1) : items;
    grid.innerHTML = rest.map(cardMarkup).join("");
    empty.hidden = items.length > 0;

    if (state.category === "Bookmarks") {
      clearBookmarks.hidden = false;
    }
  }

  function openModal(id) {
    const a = ARTICLES.find((x) => x.id === id);
    if (!a) return;
    modalKicker.textContent = a.category;
    modalTitle.textContent = a.title;
    modalByline.textContent = `${a.author} · ${a.date} · ${a.read} min read`;
    modalBody.innerHTML = a.body
      .split(/\n\n+/)
      .map((p) => `<p>${p}</p>`)
      .join("");
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function handleContentClick(event) {
    const bookmark = event.target.closest("[data-bookmark]");
    if (bookmark) {
      event.preventDefault();
      event.stopPropagation();
      toggleBookmark(bookmark.dataset.bookmark);
      return;
    }
    const card = event.target.closest("[data-id]");
    if (card) openModal(card.dataset.id);
  }

  chips.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    render();
  });

  search.addEventListener("input", () => {
    state.query = search.value;
    render();
  });

  grid.addEventListener("click", handleContentClick);
  hero.addEventListener("click", handleContentClick);

  clearBookmarks.addEventListener("click", () => {
    state.bookmarks.clear();
    saveBookmarks();
    render();
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  render();
})();
