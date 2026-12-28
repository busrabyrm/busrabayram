(function () {

    const container =
      document.querySelector('.academic-publications');

    if (!container) return;

    const filters =
      container.querySelectorAll('.publication-filter');

    const yearGroups =
      container.querySelectorAll('.publication-year-group');

    const submittedSection =
      container.querySelector('.submitted-section');


    filters.forEach(function (button) {

      button.addEventListener('click', function () {

        const selectedCategory = button.dataset.filter;


        /* Update active filter */

        filters.forEach(function (filter) {

          filter.classList.remove('active');

          filter.setAttribute('aria-pressed', 'false');

        });

        button.classList.add('active');

        button.setAttribute('aria-pressed', 'true');


        /* Filter published articles */

        yearGroups.forEach(function (group) {

          const publications =
            group.querySelectorAll('.publication-item');

          let visibleCount = 0;


          publications.forEach(function (publication) {

            const category = publication.dataset.category;

            const visible =
              selectedCategory === 'all' ||
              selectedCategory === category;

            publication.hidden = !visible;

            if (visible) visibleCount++;

          });


          group.hidden = visibleCount === 0;

        });


        /* Submitted articles */

        if (submittedSection) {

          submittedSection.hidden =
            selectedCategory !== 'submitted';

        }

      });

    });

  })();
