const categories = ["All", "Music", "Gaming", "Live", "Mixes", "Web development", "Recently uploaded", "Watched", "New to you"];

const videos = [
  { title: "Build a beautiful website from scratch", channel: "Code with Sam", initials: "S", color: "#3974a8", views: "248K views", age: "2 days ago", duration: "0:12", category: "Web development", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1498050108023-c5249f4df085", alt: "Laptop open to a web development workspace", watched: true },
  { title: "The calmest places to visit this summer", channel: "Wander Journal", initials: "W", color: "#a65f46", views: "1.2M views", age: "1 week ago", duration: "0:13", category: "Travel", video: "https://www.pexels.com/download/video/5744445/", sourcePage: "https://www.pexels.com/video/rocks-and-waterfall-5744445/", image: "photo-1500530855697-b586d89ba3ee", alt: "Sunlit mountain landscape", watched: true },
  { title: "How I organize my life with a simple system", channel: "Aarav Creates", initials: "A", color: "#68855a", views: "87K views", age: "5 days ago", duration: "0:12", category: "Productivity", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1516321318423-f06f85e504b3", alt: "Notebook and laptop on a desk" },
  { title: "We built a game in 48 hours", channel: "Pixel Party", initials: "P", color: "#8b5cc4", views: "563K views", age: "3 days ago", duration: "0:06", category: "Gaming", video: "https://www.pexels.com/download/video/7855729/", sourcePage: "https://www.pexels.com/video/a-person-using-game-controller-while-playing-7855854/", image: "photo-1511512578047-dfb367046420", alt: "Colorful gaming setup", watched: true },
  { title: "Inside a creative studio making big ideas", channel: "Studio Notes", initials: "N", color: "#bb7853", views: "314K views", age: "6 days ago", duration: "0:07", category: "Design", video: "https://www.pexels.com/download/video/32320383/", sourcePage: "https://www.pexels.com/video/artistic-persona-creating-with-paints-and-brushes-32320383/", image: "photo-1519389950473-47ba0277781c", alt: "Creative team working together" },
  { title: "Late night electronic session — live", channel: "Room For Sound", initials: "R", color: "#527d91", views: "Live now", age: "", duration: "0:25", category: "Live", video: "https://www.pexels.com/download/video/7502727/", sourcePage: "https://www.pexels.com/video/crowd-dancing-and-having-fun-listening-to-a-concert-7502882/", image: "photo-1470225620780-dba8ba36b745", alt: "Live music lighting over a crowd" },
  { title: "A beginner's guide to learning guitar", channel: "Maya Makes Music", initials: "M", color: "#bc664a", views: "729K views", age: "2 weeks ago", duration: "0:07", category: "Music", video: "https://www.pexels.com/download/video/7722992/", sourcePage: "https://www.pexels.com/video/man-playing-guitar-in-a-concert-7722219/", image: "photo-1510915361894-db8b60106cb1", alt: "Guitar resting beside a music notebook" },
  { title: "Can this tiny desk setup do everything?", channel: "Desk Mode", initials: "D", color: "#568b84", views: "96K views", age: "1 day ago", duration: "0:12", category: "Technology", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1484417894907-623942c8ee29", alt: "Compact home workstation" },
  { title: "The most satisfying cozy game builds", channel: "Soft Pixel", initials: "S", color: "#c58157", views: "402K views", age: "4 days ago", duration: "0:06", category: "Gaming", video: "https://www.pexels.com/download/video/7855729/", sourcePage: "https://www.pexels.com/video/a-person-using-game-controller-while-playing-7855854/", image: "photo-1550745165-9bc0b252726f", alt: "Retro gaming screen and controller" },
  { title: "A quiet morning in the mountains", channel: "Outside In", initials: "O", color: "#628d64", views: "1.8M views", age: "3 weeks ago", duration: "0:13", category: "Travel", video: "https://www.pexels.com/download/video/5744445/", sourcePage: "https://www.pexels.com/video/rocks-and-waterfall-5744445/", image: "photo-1500534623283-312aade485b7", alt: "Open mountain valley at sunrise" },
  { title: "Make your first app with JavaScript", channel: "Code with Sam", initials: "S", color: "#3974a8", views: "183K views", age: "1 week ago", duration: "0:12", category: "Web development", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1531297484001-80022131f5a1", alt: "Laptop showing code on a desk" },
  { title: "A playlist for getting into the flow", channel: "Good Hours", initials: "G", color: "#956698", views: "640K views", age: "1 month ago", duration: "0:07", category: "Music", video: "https://www.pexels.com/download/video/7722992/", sourcePage: "https://www.pexels.com/video/man-playing-guitar-in-a-concert-7722219/", image: "photo-1493225457124-a3eb161ffa5f", alt: "Musician performing on stage" },
  { title: "Five tiny details that make a room feel calm", channel: "Studio Notes", initials: "N", color: "#bb7853", views: "74K views", age: "3 days ago", duration: "0:07", category: "Design", video: "https://www.pexels.com/download/video/32320383/", sourcePage: "https://www.pexels.com/video/artistic-persona-creating-with-paints-and-brushes-32320383/", image: "photo-1494438639946-1ebd1d20bf85", alt: "Warm, tidy room with a plant and soft light" },
  { title: "A quick look at how a game controller works", channel: "Level Up Lab", initials: "L", color: "#7066b3", views: "218K views", age: "2 days ago", duration: "0:06", category: "Gaming", video: "https://www.pexels.com/download/video/7855729/", sourcePage: "https://www.pexels.com/video/a-person-using-game-controller-while-playing-7855854/", image: "photo-1593305841991-05c297ba4575", alt: "Gaming controller on a desk" },
  { title: "A peaceful walk beside the water", channel: "Field Notes", initials: "F", color: "#508779", views: "392K views", age: "4 days ago", duration: "0:13", category: "Travel", video: "https://www.pexels.com/download/video/5744445/", sourcePage: "https://www.pexels.com/video/rocks-and-waterfall-5744445/", image: "photo-1500530855697-b586d89ba3ee", alt: "Green landscape beside a flowing stream" },
  { title: "A small desk setup for focused work", channel: "Desk Mode", initials: "D", color: "#568b84", views: "105K views", age: "6 days ago", duration: "0:12", category: "Technology", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1516321318423-f06f85e504b3", alt: "Laptop and notebook set up for focused work" },
  { title: "What happens before the concert starts", channel: "City Sessions", initials: "C", color: "#bd6b61", views: "1.1M views", age: "1 week ago", duration: "0:25", category: "Live", video: "https://www.pexels.com/download/video/7502727/", sourcePage: "https://www.pexels.com/video/crowd-dancing-and-having-fun-listening-to-a-concert-7502882/", image: "photo-1501386761578-eac5c94b800a", alt: "Crowd gathering under concert stage lights" },
  { title: "A simple way to start sketching every day", channel: "Paper Trails", initials: "P", color: "#c38a55", views: "58K views", age: "2 weeks ago", duration: "0:07", category: "Design", video: "https://www.pexels.com/download/video/32320383/", sourcePage: "https://www.pexels.com/video/artistic-persona-creating-with-paints-and-brushes-32320383/", image: "photo-1513364776144-60967b0f800f", alt: "Paint palette and brushes on a studio table" },
  { title: "A guitar warm-up before practice", channel: "Maya Makes Music", initials: "M", color: "#bc664a", views: "206K views", age: "2 days ago", duration: "0:07", category: "Music", video: "https://www.pexels.com/download/video/7722992/", sourcePage: "https://www.pexels.com/video/man-playing-guitar-in-a-concert-7722219/", image: "photo-1510915361894-db8b60106cb1", alt: "Hands ready to play an acoustic guitar" },
  { title: "One tiny JavaScript trick for cleaner code", channel: "Code with Sam", initials: "S", color: "#3974a8", views: "331K views", age: "5 days ago", duration: "0:12", category: "Web development", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1518770660439-4636190af475", alt: "Close-up of a computer board and electronic components" },
  { title: "An easy lunch with fresh ingredients", channel: "Cook & Learn", initials: "C", color: "#6f9958", views: "824K views", age: "3 weeks ago", duration: "0:07", category: "Cooking", video: "https://www.pexels.com/download/video/32320383/", sourcePage: "https://www.pexels.com/video/artistic-persona-creating-with-paints-and-brushes-32320383/", image: "photo-1504674900247-0877df9cc836", alt: "Colorful meal served on a table" },
  { title: "A few minutes outside can reset your day", channel: "Outside In", initials: "O", color: "#628d64", views: "152K views", age: "1 month ago", duration: "0:13", category: "Travel", video: "https://www.pexels.com/download/video/5744445/", sourcePage: "https://www.pexels.com/video/rocks-and-waterfall-5744445/", image: "photo-1470770841072-f978cf4d019e", alt: "Quiet mountain lake and evergreen trees" },
  { title: "How I plan a simple week of learning", channel: "Aarav Creates", initials: "A", color: "#68855a", views: "91K views", age: "2 weeks ago", duration: "0:12", category: "Productivity", video: "https://www.pexels.com/download/video/6330774/", sourcePage: "https://www.pexels.com/video/close-up-view-of-a-man-doing-computer-programming-6330779/", image: "photo-1456324504439-367cee3b3c32", alt: "Open notebook with a weekly plan" },
  { title: "The view from a quiet trail", channel: "Wander Journal", initials: "W", color: "#a65f46", views: "468K views", age: "6 days ago", duration: "0:13", category: "Travel", video: "https://www.pexels.com/download/video/5744445/", sourcePage: "https://www.pexels.com/video/rocks-and-waterfall-5744445/", image: "photo-1464822759023-fed622ff2c3b", alt: "Mountain peaks above a forest trail" },
  { title: "Controller details gamers always notice", channel: "Pixel Party", initials: "P", color: "#8b5cc4", views: "697K views", age: "1 week ago", duration: "0:06", category: "Gaming", video: "https://www.pexels.com/download/video/7855729/", sourcePage: "https://www.pexels.com/video/a-person-using-game-controller-while-playing-7855854/", image: "photo-1606144042614-b2417e99c4e3", alt: "Handheld game controller with colorful lights" },
  { title: "A bright little studio tour", channel: "Studio Notes", initials: "N", color: "#bb7853", views: "119K views", age: "1 month ago", duration: "0:07", category: "Design", video: "https://www.pexels.com/download/video/32320383/", sourcePage: "https://www.pexels.com/video/artistic-persona-creating-with-paints-and-brushes-32320383/", image: "photo-1497366754035-f200968a6e72", alt: "Bright creative workspace with desks and plants" },
];

const grid = document.querySelector("#videoGrid");
const chipList = document.querySelector("#chips");
const searchInput = document.querySelector("#searchInput");
const emptyState = document.querySelector("#emptyState");
const toast = document.querySelector("#toast");
const playlistGrid = document.querySelector("#playlistGrid");
const pageHeading = document.querySelector("#pageHeading");
const chipsWrap = document.querySelector(".chips-wrap");
let activeCategory = "All";
let currentSection = "Home";
let toastTimer;

const watchedTitles = new Set([
  "Build a beautiful website from scratch",
  "The calmest places to visit this summer",
  "We built a game in 48 hours",
  "A guitar warm-up before practice",
  "One tiny JavaScript trick for cleaner code",
  "A peaceful walk beside the water",
]);
const watchLaterTitles = new Set([
  "The calmest places to visit this summer",
  "Inside a creative studio making big ideas",
  "A beginner's guide to learning guitar",
  "A small desk setup for focused work",
  "The view from a quiet trail",
]);
const likedTitles = new Set([
  "Build a beautiful website from scratch",
  "We built a game in 48 hours",
  "A beginner's guide to learning guitar",
  "A guitar warm-up before practice",
  "Controller details gamers always notice",
]);
const subscribedChannels = new Set(["Code with Sam", "Wander Journal", "Pixel Party", "Maya Makes Music", "Field Notes", "Level Up Lab", "City Sessions", "Paper Trails"]);
const playlists = [
  { title: "Watch later", route: "Watch later", description: "Videos saved for another time", titles: [...watchLaterTitles] },
  { title: "Liked videos", route: "Liked videos", description: "Videos you gave a thumbs up", titles: [...likedTitles] },
  { title: "Weekend watchlist", route: "Watch later", description: "A few picks for your next break", titles: ["The calmest places to visit this summer", "Inside a creative studio making big ideas", "A beginner's guide to learning guitar"] },
];

const sectionInfo = {
  Shorts: ["Shorts", "Quick videos picked for you."],
  Subscriptions: ["Subscriptions", "Recent videos from channels you follow."],
  You: ["You", "Your history, saved videos, and playlists."],
  History: ["History", "Videos you have watched recently."],
  Playlists: ["Playlists", "Your saved video collections."],
  "Your videos": ["Your videos", "Your uploads will appear here."],
  "Watch later": ["Watch later", "Videos you saved for another time."],
  "Liked videos": ["Liked videos", "Videos you liked."],
  Trending: ["Trending", "Popular videos people are watching."],
  Music: ["Music", "Performances and music picks."],
  Gaming: ["Gaming", "Gaming videos picked for you."],
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2300);
}

function renderCategories() {
  chipList.innerHTML = categories.map((category) => `
    <button class="chip${category === activeCategory ? " selected" : ""}" type="button" aria-pressed="${category === activeCategory}" data-category="${category}">${category}</button>
  `).join("");
}

function parseViews(views) {
  const amount = Number.parseFloat(views) || 0;
  if (views.includes("M")) return amount * 1_000_000;
  if (views.includes("K")) return amount * 1_000;
  return amount;
}

function videosForSection() {
  const watched = videos.filter((video) => watchedTitles.has(video.title));
  if (currentSection === "Shorts") return videos.filter((video) => Number(video.duration.split(":")[0]) * 60 + Number(video.duration.split(":")[1]) <= 60);
  if (currentSection === "Subscriptions") return videos.filter((video) => subscribedChannels.has(video.channel));
  if (currentSection === "You") return videos.filter((video) => watchedTitles.has(video.title) || watchLaterTitles.has(video.title) || likedTitles.has(video.title));
  if (currentSection === "History") return watched;
  if (currentSection === "Watch later") return videos.filter((video) => watchLaterTitles.has(video.title));
  if (currentSection === "Liked videos") return videos.filter((video) => likedTitles.has(video.title));
  if (currentSection === "Trending") return [...videos].sort((a, b) => parseViews(b.views) - parseViews(a.views)).slice(0, 8);
  if (currentSection === "Music") return videos.filter((video) => video.category === "Music");
  if (currentSection === "Gaming") return videos.filter((video) => video.category === "Gaming");
  if (currentSection === "Your videos") return [];
  return videos;
}

function renderPlaylists() {
  playlistGrid.innerHTML = playlists.map((playlist) => {
    const firstVideo = videos.find((video) => video.title === playlist.titles[0]);
    return `
      <button class="playlist-card" type="button" data-open-section="${playlist.route}" aria-label="Open ${playlist.title}, ${playlist.titles.length} videos">
        <div class="playlist-cover">
          <img src="https://images.unsplash.com/${firstVideo.image}?auto=format&fit=crop&w=720&q=80" alt="" />
          <span class="playlist-count">${playlist.titles.length} videos</span>
        </div>
        <div class="playlist-info"><h2>${playlist.title}</h2><p>${playlist.description}</p><span class="playlist-open">PLAY ALL&nbsp; ▶</span></div>
      </button>
    `;
  }).join("");
}

function renderVideos() {
  const info = sectionInfo[currentSection];
  pageHeading.hidden = currentSection === "Home";
  if (info) {
    document.querySelector("#pageTitle").textContent = info[0];
    document.querySelector("#pageDescription").textContent = info[1];
  }

  const showingPlaylists = currentSection === "Playlists";
  playlistGrid.hidden = !showingPlaylists;
  chipsWrap.hidden = showingPlaylists;
  grid.hidden = showingPlaylists;
  grid.classList.toggle("shorts-grid", currentSection === "Shorts");
  if (showingPlaylists) {
    renderPlaylists();
    emptyState.hidden = true;
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  let sectionVideos = videosForSection();
  const visibleVideos = sectionVideos.filter((video) => {
    const matchesCategory = activeCategory === "All" || video.category.toLowerCase() === activeCategory.toLowerCase() || (activeCategory === "Mixes" && video.category === "Music") || (activeCategory === "Recently uploaded" && ["1 day ago", "2 days ago", "3 days ago"].includes(video.age)) || (activeCategory === "Watched" && watchedTitles.has(video.title)) || (activeCategory === "New to you" && ["Travel", "Design", "Technology"].includes(video.category));
    const searchable = `${video.title} ${video.channel} ${video.category}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });

  grid.innerHTML = visibleVideos.map((video, index) => `
    <article class="video-card" tabindex="0" role="button" aria-label="Preview ${video.title}" data-video="${videos.indexOf(video)}">
      <div class="thumbnail-wrap">
        <img class="thumbnail" src="https://images.unsplash.com/${video.image}?auto=format&fit=crop&w=720&q=80" alt="${video.alt}" loading="${index > 5 ? "lazy" : "eager"}" />
        <span class="duration">${video.duration}</span>
      </div>
      <div class="video-details">
        <span class="channel-avatar" style="background:${video.color}" aria-hidden="true">${video.initials}</span>
        <div class="video-copy">
          <h2 class="video-title">${video.title}</h2>
          <div class="video-meta">${video.channel} <span aria-hidden="true">✓</span></div>
          <div class="video-meta">${video.views}${video.age ? ` · ${video.age}` : ""}</div>
        </div>
        <button class="video-menu" type="button" aria-label="More options for ${video.title}" data-menu="${videos.indexOf(video)}">⋮</button>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visibleVideos.length !== 0;
  document.querySelector("#emptyTitle").textContent = currentSection === "Your videos" ? "No videos uploaded yet" : "No videos found";
  document.querySelector("#emptyMessage").textContent = currentSection === "Your videos" ? "Videos you upload will appear here." : "Try a different search or category.";
}

function openVideoPreview(video) {
  const dialog = document.createElement("dialog");
  dialog.className = "preview-dialog";
  dialog.innerHTML = `
    <button class="preview-close" type="button" aria-label="Close preview">×</button>
    <div class="preview-image"><img src="https://images.unsplash.com/${video.image}?auto=format&fit=crop&w=1100&q=85" alt="${video.alt}" /><span class="preview-play" aria-hidden="true">▶</span></div>
    <div class="preview-body"><span class="preview-label">VIDEO PREVIEW</span><h2>${video.title}</h2><p>${video.channel} · ${video.views}${video.age ? ` · ${video.age}` : ""}</p><span class="preview-message">This demo preview shows the video card details. Connect a video source to play content here.</span></div>
  `;
  dialog.querySelector(".preview-image").innerHTML = `
    <video class="preview-video" autoplay muted playsinline poster="https://images.unsplash.com/${video.image}?auto=format&fit=crop&w=1100&q=85">
      <source src="${video.video}" type="video/mp4" />
    </video>
    <div class="preview-controls">
      <button class="preview-toggle" type="button" aria-label="Pause video">Ⅱ</button>
      <input class="preview-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="Seek video" />
      <span class="preview-time">0:00 / 0:00</span>
    </div>
    <p class="preview-error" hidden>This video could not be loaded. Check your internet connection.</p>
  `;
  dialog.querySelector(".preview-message").innerHTML = `Streaming a stock clip from <a href="${video.sourcePage}" target="_blank" rel="noopener noreferrer">Pexels</a>. Video plays muted.`;
  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector(".preview-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => dialog.remove(), { once: true });

  const player = dialog.querySelector(".preview-video");
  const toggle = dialog.querySelector(".preview-toggle");
  const seek = dialog.querySelector(".preview-seek");
  const time = dialog.querySelector(".preview-time");
  const playerError = dialog.querySelector(".preview-error");
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
  };
  const syncTime = () => {
    const duration = player.duration || 0;
    time.textContent = `${formatTime(player.currentTime)} / ${formatTime(duration)}`;
    seek.value = duration ? String((player.currentTime / duration) * 100) : "0";
  };
  toggle.addEventListener("click", () => {
    if (player.paused) player.play().catch(() => { playerError.hidden = false; });
    else player.pause();
  });
  player.addEventListener("play", () => { toggle.textContent = "Ⅱ"; toggle.setAttribute("aria-label", "Pause video"); });
  player.addEventListener("pause", () => { toggle.textContent = "▶"; toggle.setAttribute("aria-label", "Play video"); });
  player.addEventListener("loadedmetadata", () => {
    syncTime();
    const card = grid.querySelector(`[data-video="${videos.indexOf(video)}"] .duration`);
    if (card) card.textContent = formatTime(player.duration);
  });
  player.addEventListener("timeupdate", syncTime);
  player.addEventListener("error", () => { playerError.hidden = false; });
  seek.addEventListener("input", () => {
    if (Number.isFinite(player.duration)) player.currentTime = (Number(seek.value) / 100) * player.duration;
  });
}

renderCategories();
renderVideos();

chipList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  renderCategories();
  renderVideos();
});

document.querySelector("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  renderVideos();
  if (searchInput.value.trim()) showToast(`Search results for “${searchInput.value.trim()}”`);
  searchInput.blur();
});
searchInput.addEventListener("input", renderVideos);

grid.addEventListener("click", (event) => {
  const menu = event.target.closest("[data-menu]");
  if (menu) {
    event.stopPropagation();
    showToast("More video options coming soon");
    return;
  }
  const card = event.target.closest("[data-video]");
  if (card) openVideoPreview(videos[Number(card.dataset.video)]);
});
grid.addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-video]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openVideoPreview(videos[Number(card.dataset.video)]);
  }
});

document.querySelector("#menuButton").addEventListener("click", (event) => {
  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  if (isMobile) {
    document.body.classList.toggle("mobile-nav-open");
    event.currentTarget.setAttribute("aria-expanded", document.body.classList.contains("mobile-nav-open"));
  } else {
    document.body.classList.toggle("compact");
    event.currentTarget.setAttribute("aria-expanded", !document.body.classList.contains("compact"));
  }
});

function navigateToSection(section) {
  currentSection = section;
  activeCategory = section === "Music" || section === "Gaming" ? section : "All";
  searchInput.value = "";
  document.querySelectorAll(".nav-link[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === section);
  });
  renderCategories();
  renderVideos();
  if (window.matchMedia("(max-width: 760px)").matches) {
    document.body.classList.remove("mobile-nav-open");
    document.querySelector("#menuButton").setAttribute("aria-expanded", "false");
  }
}

document.querySelector(".sidebar").addEventListener("click", (event) => {
  const link = event.target.closest("[data-nav]");
  if (!link) return;
  event.preventDefault();
  navigateToSection(link.dataset.nav);
});

playlistGrid.addEventListener("click", (event) => {
  const playlist = event.target.closest("[data-open-section]");
  if (playlist) navigateToSection(playlist.dataset.openSection);
});

document.querySelector(".voice-button").addEventListener("click", () => showToast("Voice search is not available in this demo"));
document.querySelector(".create-button").addEventListener("click", () => showToast("Create menu coming soon"));
document.querySelector(".notification-button").addEventListener("click", () => showToast("You’re all caught up"));
document.querySelector(".profile-button").addEventListener("click", () => showToast("Account menu coming soon"));
