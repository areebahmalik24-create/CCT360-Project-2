// Display event cards using the event data array
function renderEvents() {
    const eventCards = document.querySelector("#eventCards");

    if (eventCards) {
        eventCards.innerHTML = events.map(event => `
            <div class="md:col-6 lg:col-3 mb-4">
                <article class="card event-card">
                    <img src="${event.image}" alt="${event.alt}"
                        class="card-img-top">

                    <div class="card-body">
                        <p class="event-category">${event.category}</p>

                        <h3 class="card-title">${event.title}</h3>

                        <p>${event.description}</p>

                        <p><strong>Duration:</strong> ${event.duration}</p>
                        <p><strong>Location:</strong> ${event.location}</p>

                        <div class="card-actions">
                            <a href="detail.html?id=${event.id}"
                                class="btn btn-solid theme-primary"
                                aria-label="Details for ${event.title}">
                                Details
                            </a>

                            <button type="button"
                                class="btn btn-outline theme-primary save-button"
                                data-id="${event.id}"
                                aria-label="Save ${event.title}"
                                aria-pressed="false">
                                Save
                            </button>
                        </div>
                    </div>
                </article>
            </div>
        `).join("");
    }
}

renderEvents();

// Toggle between light and dark mode
function setupDarkMode() {
    const themeToggle = document.querySelector("#themeToggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const currentTheme = document.documentElement.getAttribute("data-bs-theme");

            if (currentTheme === "light") {
                document.documentElement.setAttribute("data-bs-theme", "dark");
                themeToggle.textContent = "Light mode";
                themeToggle.setAttribute("aria-pressed", "true");
            } else {
                document.documentElement.setAttribute("data-bs-theme", "light");
                themeToggle.textContent = "Dark mode";
                themeToggle.setAttribute("aria-pressed", "false");
            }
        });
    }
}

setupDarkMode();


// Toggle saved events and update the navbar counter
function setupSaveButtons() {
    const saveButtons = document.querySelectorAll(".save-button");
    const savedCount = document.querySelector("#savedCount");
    let totalSaved = 0;

    saveButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const isSaved = button.classList.toggle("is-saved");

            if (isSaved) {
                button.textContent = "Saved";
                button.setAttribute("aria-pressed", "true");
                totalSaved++;
            } else {
                button.textContent = "Save";
                button.setAttribute("aria-pressed", "false");
                totalSaved--;
            }

            savedCount.textContent = "Saved: " + totalSaved;
        });
    });
}

setupSaveButtons();
