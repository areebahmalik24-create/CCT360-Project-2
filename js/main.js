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
