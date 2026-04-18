const storageKeys = {
  theme: "portfolio-theme",
  visitorName: "portfolio-visitor-name",
  experienceLevel: "portfolio-experience-level",
  loginState: "portfolio-login-state"
};

const githubUsername = "cn7n";

const portfolioProjects = [
  {
    title: "Portfolio API Dashboard",
    description: "A responsive web dashboard that combines local project data with live Islamic API content.",
    categories: ["web", "api", "ui"],
    difficulty: "advanced",
    year: 2026
  },
  {
    title: "Event Booking System",
    description: "A Java-based booking workflow with event browsing, reservations, and clear object-oriented structure.",
    categories: ["java", "web"],
    difficulty: "intermediate",
    year: 2025
  },
  {
    title: "Restaurant Ordering Application",
    description: "A clean customer ordering flow focused on interface structure, usability, and simple navigation.",
    categories: ["web", "ui"],
    difficulty: "beginner",
    year: 2024
  },
  {
    title: "Study Planner",
    description: "A lightweight planning tool for organizing tasks, deadlines, and study sessions with JavaScript logic.",
    categories: ["web", "ui"],
    difficulty: "beginner",
    year: 2025
  },
  {
    title: "Weather Snapshot Tool",
    description: "An API-based experiment for showing current weather conditions and handling network failures cleanly.",
    categories: ["web", "api"],
    difficulty: "intermediate",
    year: 2026
  },
  {
    title: "UI Component Library Concept",
    description: "A reusable interface system exploring consistent layouts, typography, and component-based styling decisions.",
    categories: ["ui", "web"],
    difficulty: "advanced",
    year: 2024
  }
];

const state = {
  activeFilter: "all",
  experienceLevel: "beginner",
  isLoggedIn: false,
  secondsOnSite: 0
};

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const siteMenu = document.getElementById("siteMenu");
const greetingBadge = document.getElementById("greetingBadge");
const preferencesForm = document.getElementById("preferencesForm");
const visitorNameInput = document.getElementById("visitorName");
const experienceLevelInput = document.getElementById("experienceLevel");
const preferenceMessage = document.getElementById("preferenceMessage");
const clearPreferencesButton = document.getElementById("clearPreferences");
const loginToggleButton = document.getElementById("loginToggle");
const projectSearch = document.getElementById("projectSearch");
const projectSort = document.getElementById("projectSort");
const projectGrid = document.getElementById("projectGrid");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const emptyState = document.getElementById("emptyState");
const recommendationText = document.getElementById("recommendationText");
const selectedLevelDisplay = document.getElementById("selectedLevelDisplay");
const levelMessage = document.getElementById("levelMessage");
const visitTimer = document.getElementById("visitTimer");
const loginStatusText = document.getElementById("loginStatusText");
const githubGrid = document.getElementById("githubGrid");
const githubStatus = document.getElementById("githubStatus");
const reloadGithubButton = document.getElementById("reloadGithub");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const revealItems = document.querySelectorAll(".reveal");

document.getElementById("year").textContent = new Date().getFullYear();

function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `status-message is-visible ${type}`;
}

function clearMessage(element) {
  element.textContent = "";
  element.className = "status-message";
}

function normalize(value) {
  return value.trim().toLowerCase();
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatTimer(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function getTimeGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function updateGreeting() {
  const savedName = localStorage.getItem(storageKeys.visitorName);
  const baseGreeting = getTimeGreeting();
  const profileLabel = state.isLoggedIn ? "member" : "visitor";
  greetingBadge.textContent = savedName ? `${baseGreeting}, ${savedName}` : `${baseGreeting}, ${profileLabel}`;
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem(storageKeys.theme, isDark ? "dark" : "light");
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(storageKeys.theme);
  applyTheme(savedTheme || "light");
}

function toggleMenu() {
  const isOpen = siteMenu.classList.toggle("is-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function getLevelCopy(level) {
  if (level === "advanced") {
    return {
      note: "Advanced track active: the list prioritizes larger projects with API logic and deeper interface work.",
      details: "Advanced visitors see the most complex projects first so the portfolio matches stronger experience."
    };
  }

  if (level === "intermediate") {
    return {
      note: "Intermediate track active: the list balances easier interfaces with more structured application logic.",
      details: "Intermediate visitors see projects that combine interface design with practical JavaScript behavior."
    };
  }

  return {
    note: "Beginner track active: the list prioritizes easier projects and learning-friendly descriptions.",
    details: "Beginner visitors see simpler portfolio projects first."
  };
}

function updateLevelUI() {
  const copy = getLevelCopy(state.experienceLevel);
  selectedLevelDisplay.textContent = capitalize(state.experienceLevel);
  recommendationText.textContent = copy.note;
  levelMessage.textContent = copy.details;
}

function updateLoginUI() {
  loginStatusText.textContent = state.isLoggedIn ? "Logged In" : "Guest Mode";
  loginToggleButton.textContent = state.isLoggedIn ? "Log Out" : "Log In";
}

function getDifficultyRank(difficulty) {
  const rank = {
    beginner: 1,
    intermediate: 2,
    advanced: 3
  };

  return rank[difficulty] || 0;
}

function getLevelTarget(level) {
  return getDifficultyRank(level);
}

function getSortedProjects(projects) {
  const sorted = [...projects];
  const selectedSort = projectSort.value;

  sorted.sort((first, second) => {
    if (selectedSort === "title-asc") {
      return first.title.localeCompare(second.title);
    }

    if (selectedSort === "title-desc") {
      return second.title.localeCompare(first.title);
    }

    if (selectedSort === "date-asc") {
      return first.year - second.year;
    }

    if (selectedSort === "date-desc") {
      return second.year - first.year;
    }

    return 0;
  });

  // After normal sorting, move the projects closest to the chosen visitor level to the top.
  const targetDifficulty = getLevelTarget(state.experienceLevel);
  sorted.sort((first, second) => {
    const firstDistance = Math.abs(getDifficultyRank(first.difficulty) - targetDifficulty);
    const secondDistance = Math.abs(getDifficultyRank(second.difficulty) - targetDifficulty);
    return firstDistance - secondDistance;
  });

  return sorted;
}

function getVisibleProjects() {
  const query = normalize(projectSearch.value);

  return portfolioProjects.filter((project) => {
    const searchableContent = `${project.title} ${project.description} ${project.categories.join(" ")} ${project.difficulty}`.toLowerCase();
    const matchesFilter = state.activeFilter === "all" || project.categories.includes(state.activeFilter);
    const matchesQuery = searchableContent.includes(query);
    return matchesFilter && matchesQuery;
  });
}

function renderProjects() {
  const visibleProjects = getSortedProjects(getVisibleProjects());

  projectGrid.innerHTML = visibleProjects.map((project) => `
    <article class="project-card reveal is-visible">
      <p class="project-tag">${project.categories.join(" / ")}</p>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <span class="difficulty-badge">${capitalize(project.difficulty)}</span>
      <div class="card-footer">
        <span>${project.year}</span>
        <span>${project.categories.length} tags</span>
      </div>
    </article>
  `).join("");

  emptyState.hidden = visibleProjects.length !== 0;
}

function setExperienceLevel(level, persist = true) {
  state.experienceLevel = level;
  if (persist) {
    localStorage.setItem(storageKeys.experienceLevel, level);
  }
  updateLevelUI();
  renderProjects();
}

function initializePreferences() {
  const savedName = localStorage.getItem(storageKeys.visitorName);
  const savedLevel = localStorage.getItem(storageKeys.experienceLevel);
  const savedLoginState = localStorage.getItem(storageKeys.loginState);

  if (savedName) {
    visitorNameInput.value = savedName;
  }

  if (savedLevel) {
    state.experienceLevel = savedLevel;
    experienceLevelInput.value = savedLevel;
  }

  state.isLoggedIn = savedLoginState === "true";
  updateGreeting();
  updateLevelUI();
  updateLoginUI();
}

function startVisitTimer() {
  visitTimer.textContent = formatTimer(state.secondsOnSite);

  window.setInterval(() => {
    state.secondsOnSite += 1;
    visitTimer.textContent = formatTimer(state.secondsOnSite);
  }, 1000);
}

function formatDate(dateValue) {
  return new Date(dateValue).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

async function loadGithubData() {
  githubGrid.innerHTML = "";
  showMessage(githubStatus, "Loading GitHub data...", "success");

  try {
    const [profileResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${githubUsername}`, {
        headers: {
          Accept: "application/vnd.github+json"
        }
      }),
      fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=3`, {
        headers: {
          Accept: "application/vnd.github+json"
        }
      })
    ]);

    if (!profileResponse.ok || !reposResponse.ok) {
      let errorMessage = "GitHub request failed.";
      const failedResponse = !profileResponse.ok ? profileResponse : reposResponse;

      try {
        const errorData = await failedResponse.json();
        if (errorData && errorData.message) {
          errorMessage = errorData.message;
        }
      } catch (parsingError) {
        console.error(parsingError);
      }

      throw new Error(errorMessage);
    }

    const profileData = await profileResponse.json();
    const reposData = await reposResponse.json();

    if (!profileData || !Array.isArray(reposData)) {
      throw new Error("GitHub data was not returned correctly.");
    }

    githubGrid.innerHTML = `
      <article class="repo-card">
        <p class="repo-meta">GitHub profile</p>
        <h3>${profileData.name || githubUsername}</h3>
        <p>${profileData.bio || "Public GitHub profile connected to this portfolio."}</p>
        <div class="repo-footer">
          <span>${profileData.public_repos ?? 0} public repos</span>
          <span>${profileData.followers ?? 0} followers</span>
        </div>
        <a class="repo-link" href="${profileData.html_url}" target="_blank" rel="noreferrer">Open GitHub Profile</a>
      </article>
    `;

    githubGrid.innerHTML += reposData.map((repo) => `
      <article class="repo-card">
        <p class="repo-meta">Latest repository</p>
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description was provided for this repository."}</p>
        <div class="repo-footer">
          <span>${repo.language || "Language not set"}</span>
          <span>Updated ${formatDate(repo.updated_at)}</span>
        </div>
        <a class="repo-link" href="${repo.html_url}" target="_blank" rel="noreferrer">Open Repository</a>
      </article>
    `).join("");

    showMessage(githubStatus, `GitHub data loaded successfully from ${githubUsername}.`, "success");
  } catch (error) {
    const fallbackMessage = error.message.toLowerCase().includes("rate limit")
      ? "GitHub rate limit reached right now. Please wait and try the button again later."
      : "The GitHub API is unavailable right now. Please try the button again later.";

    showMessage(githubStatus, fallbackMessage, "error");
    githubGrid.innerHTML = `
      <article class="repo-card">
        <p class="repo-meta">API fallback</p>
        <h3>Unable to load GitHub data</h3>
        <p>This portfolio handles API failure safely and keeps the layout stable with a user-friendly message.</p>
        <div class="repo-footer">
          <span>${error.message.toLowerCase().includes("rate limit") ? "Rate limit reached" : "Error handled"}</span>
          <span>Retry available</span>
        </div>
      </article>
    `;
    console.error(error);
  }
}

function validateContactForm() {
  const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    subject: document.getElementById("subject"),
    message: document.getElementById("message"),
    contactPolicy: document.getElementById("contactPolicy")
  };

  [fields.name, fields.email, fields.subject, fields.message].forEach((field) => field.classList.remove("input-error"));

  if (normalize(fields.name.value).length < 2) {
    fields.name.classList.add("input-error");
    return { valid: false, message: "Enter a valid name with at least 2 characters." };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(fields.email.value.trim())) {
    fields.email.classList.add("input-error");
    return { valid: false, message: "Enter a valid email address." };
  }

  if (!fields.subject.value) {
    fields.subject.classList.add("input-error");
    return { valid: false, message: "Select a reason for contact before submitting." };
  }

  if (normalize(fields.message.value).length < 20) {
    fields.message.classList.add("input-error");
    return { valid: false, message: "Message should be at least 20 characters long." };
  }

  if (!fields.contactPolicy.checked) {
    return { valid: false, message: "Confirm that your message is complete before submission." };
  }

  return { valid: true, message: "Form validated successfully. This front-end demo does not send data to a server." };
}

function setupRevealAnimation() {
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(nextTheme);
});

menuToggle.addEventListener("click", toggleMenu);

siteMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (siteMenu.classList.contains("is-open")) {
      toggleMenu();
    }
  });
});

preferencesForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredName = visitorNameInput.value.trim();

  if (enteredName.length < 2) {
    showMessage(preferenceMessage, "Please enter at least 2 characters for the saved greeting.", "error");
    visitorNameInput.classList.add("input-error");
    return;
  }

  visitorNameInput.classList.remove("input-error");
  localStorage.setItem(storageKeys.visitorName, enteredName);
  setExperienceLevel(experienceLevelInput.value);
  updateGreeting();
  showMessage(preferenceMessage, `Preferences saved for ${enteredName} with ${experienceLevelInput.value} mode.`, "success");
});

experienceLevelInput.addEventListener("change", () => {
  setExperienceLevel(experienceLevelInput.value);
  clearMessage(preferenceMessage);
});

loginToggleButton.addEventListener("click", () => {
  state.isLoggedIn = !state.isLoggedIn;
  localStorage.setItem(storageKeys.loginState, String(state.isLoggedIn));
  updateLoginUI();
  updateGreeting();
  showMessage(preferenceMessage, state.isLoggedIn ? "Profile mode switched to logged in." : "Profile mode switched to guest.", "success");
});

clearPreferencesButton.addEventListener("click", () => {
  localStorage.removeItem(storageKeys.visitorName);
  localStorage.removeItem(storageKeys.experienceLevel);
  localStorage.removeItem(storageKeys.loginState);
  visitorNameInput.value = "";
  experienceLevelInput.value = "beginner";
  visitorNameInput.classList.remove("input-error");
  state.isLoggedIn = false;
  setExperienceLevel("beginner", false);
  updateLoginUI();
  updateGreeting();
  showMessage(preferenceMessage, "Saved preferences were cleared and defaults were restored.", "success");
});

visitorNameInput.addEventListener("input", () => {
  visitorNameInput.classList.remove("input-error");
  clearMessage(preferenceMessage);
});

projectSearch.addEventListener("input", renderProjects);

projectSort.addEventListener("change", renderProjects);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects();
  });
});

reloadGithubButton.addEventListener("click", loadGithubData);

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = validateContactForm();

  if (!result.valid) {
    showMessage(formMessage, result.message, "error");
    return;
  }

  showMessage(formMessage, result.message, "success");
  contactForm.reset();
});

contactForm.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => {
    field.classList.remove("input-error");
    clearMessage(formMessage);
  });
});

initializeTheme();
initializePreferences();
renderProjects();
setupRevealAnimation();
startVisitTimer();
loadGithubData();
