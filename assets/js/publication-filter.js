
document.addEventListener("DOMContentLoaded", function () {

    const container = document.querySelector(".academic-publications");

    if (!container) return;

    const filters = container.querySelectorAll(".publication-filter");
    const groups = container.querySelectorAll(".publication-year-group");
    const submitted = container.querySelector(".submitted-section");
    const toolbar = container.querySelector(".publication-filters");

    let category = "all";
    let year = "all";

    // Year filter

    const yearSelect = document.createElement("select");

    yearSelect.className = "publication-year-filter";
    yearSelect.setAttribute("aria-label", "Filter by year");

    yearSelect.add(new Option("All Years", "all"));

    groups.forEach(function (group) {

        const heading = group.querySelector(".publication-year");

        if (!heading) return;

        const value = heading.textContent.trim();

        group.dataset.year = value;

        yearSelect.add(new Option(value, value));

    });

    if (toolbar) {
        toolbar.appendChild(yearSelect);
    }

    function updatePublications() {

        groups.forEach(function (group) {

            let visibleCount = 0;

            group.querySelectorAll(".publication-item")
                .forEach(function (item) {

                    const categoryMatch =
                        category === "all" ||
                        item.dataset.category === category;

                    const yearMatch =
                        year === "all" ||
                        group.dataset.year === year;

                    const visible =
                        categoryMatch && yearMatch;

                    item.hidden = !visible;

                    if (visible) visibleCount++;

                });

            group.hidden = visibleCount === 0;

        });

        if (submitted) {
            submitted.hidden = category !== "submitted";
        }

        yearSelect.disabled = category === "submitted";

    }

    filters.forEach(function (button) {

        button.addEventListener("click", function () {

            category = button.dataset.filter;

            filters.forEach(function (filter) {

                filter.classList.remove("active");
                filter.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            updatePublications();

        });

    });

    yearSelect.addEventListener("change", function () {

        year = yearSelect.value;
        updatePublications();

    });

    updatePublications();

});
