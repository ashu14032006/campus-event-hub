// These are sample events for the project demonstration, not official listings.
const events = [
  {
    id: "web-workshop",
    title: "Build Your First Web Page",
    category: "Workshop",
    date: "24 November 2026",
    time: "3:00 PM",
    place: "Learning Studio",
    icon: "💻",
    description: "A beginner-friendly session on creating a page with HTML and CSS."
  },
  {
    id: "ai-talk",
    title: "AI Ideas for Everyday Life",
    category: "Tech Talk",
    date: "25 November 2026",
    time: "4:00 PM",
    place: "Lecture Room 2",
    icon: "💡",
    description: "A sample talk exploring simple uses and questions around AI."
  },
  {
    id: "open-mic",
    title: "Open Mic Evening",
    category: "Culture",
    date: "27 November 2026",
    time: "6:00 PM",
    place: "Student Activity Hall",
    icon: "🎤",
    description: "A sample evening for music, poetry, and student performances."
  },
  {
    id: "campus-cleanup",
    title: "Campus Clean-Up Drive",
    category: "Community",
    date: "28 November 2026",
    time: "9:00 AM",
    place: "Main Courtyard",
    icon: "🌱",
    description: "A demonstration community activity focused on caring for shared spaces."
  },
  {
    id: "robotics-lab",
    title: "Robotics Show and Tell",
    category: "Workshop",
    date: "30 November 2026",
    time: "2:00 PM",
    place: "Innovation Lab",
    icon: "🤖",
    description: "See sample student robot builds and learn how their parts work."
  },
  {
    id: "design-chat",
    title: "Designing for Everyone",
    category: "Tech Talk",
    date: "2 December 2026",
    time: "3:30 PM",
    place: "Learning Studio",
    icon: "🎨",
    description: "An introduction to making websites easier for more people to use."
  }
];

const eventGrid = document.getElementById("eventGrid");
const eventCount = document.getElementById("eventCount");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const eventSelect = document.getElementById("eventSelect");
const registrationForm = document.getElementById("registrationForm");
const formMessage = document.getElementById("formMessage");
const clearButton = document.getElementById("clearRegistrations");
const storageKey = "campusEventHubDemoRegistrations";

function fillEventOptions() {
  events.forEach(function (event) {
    const option = document.createElement("option");
    option.value = event.id;
    option.textContent = event.title;
    eventSelect.appendChild(option);
  });
}

function showEvents() {
  const searchText = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  const matchingEvents = events.filter(function (event) {
    const matchesSearch =
      event.title.toLowerCase().includes(searchText) ||
      event.category.toLowerCase().includes(searchText) ||
      event.description.toLowerCase().includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  eventGrid.innerHTML = "";
  eventCount.textContent = matchingEvents.length + " sample event(s) shown";
  emptyMessage.hidden = matchingEvents.length > 0;

  matchingEvents.forEach(function (event) {
    const card = document.createElement("article");
    card.className = "event-card";
    card.innerHTML =
      '<div class="event-icon" aria-hidden="true">' + event.icon + "</div>" +
      '<p class="event-category">' + event.category + "</p>" +
      "<h3>" + event.title + "</h3>" +
      '<p class="event-description">' + event.description + "</p>" +
      '<div class="event-details"><span>📅 ' + event.date + "</span>" +
      "<span>🕒 " + event.time + "</span>" +
      "<span>📍 " + event.place + "</span></div>" +
      '<button class="button" type="button" data-register="' + event.id + '">Register</button>';

    eventGrid.appendChild(card);
  });
}

function getSavedRegistrations() {
  try {
    const savedText = localStorage.getItem(storageKey);
    return savedText ? JSON.parse(savedText) : [];
  } catch (error) {
    return [];
  }
}

searchInput.addEventListener("input", showEvents);
categoryFilter.addEventListener("change", showEvents);

eventGrid.addEventListener("click", function (event) {
  const button = event.target.closest("[data-register]");

  if (button) {
    eventSelect.value = button.dataset.register;
    document.getElementById("register").scrollIntoView({ behavior: "smooth" });
    document.getElementById("studentName").focus({ preventScroll: true });
  }
});

registrationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const registration = {
    name: document.getElementById("studentName").value.trim(),
    email: document.getElementById("studentEmail").value.trim(),
    eventId: eventSelect.value,
    savedAt: new Date().toISOString()
  };

  if (!registration.name || !registration.email || !registration.eventId) {
    formMessage.textContent = "Please complete all fields before saving.";
    return;
  }

  try {
    const savedRegistrations = getSavedRegistrations();
    savedRegistrations.push(registration);
    localStorage.setItem(storageKey, JSON.stringify(savedRegistrations));
    formMessage.textContent = "Sample registration saved in this browser.";
  } catch (error) {
    formMessage.textContent = "Registration received, but this browser did not allow local saving.";
  }
  registrationForm.reset();
});

clearButton.addEventListener("click", function () {
  try {
    localStorage.removeItem(storageKey);
    formMessage.textContent = "Saved demo registrations cleared from this browser.";
  } catch (error) {
    formMessage.textContent = "This browser did not allow local data to be cleared.";
  }
});

fillEventOptions();
showEvents();

