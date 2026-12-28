
---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

<style>

  /* ==========================================
     Research Page
     ========================================== */

  .academic-research {
    --research-accent: var(--academic-accent, #315e85);
    --research-border: var(--academic-border, #dfe5eb);
    --research-secondary: var(--academic-secondary, #516174);
    --research-surface: var(--academic-surface, #f4f7fa);
  }


  /* Introduction */

  .academic-research .research-intro {
    max-width: 900px;
    color: var(--research-secondary);
    font-size: 0.95rem;
    line-height: 1.85;
    margin-bottom: 2.2rem;
  }


  /* Section Heading */

  .academic-research .research-section-heading {
    font-size: 1.4rem;
    font-weight: 600;
    line-height: 1.4;
    padding-bottom: 0.8rem;
    margin: 0 0 1.5rem;
    border-bottom: 1px solid var(--research-border);
  }


  /* Research Project List */

  .academic-research .research-list {
    display: flex;
    flex-direction: column;
    gap: 1.4rem;
  }


  /* Research Cards */

  .academic-research .research-card {
    display: grid;
    grid-template-columns: minmax(0, 36%) minmax(0, 1fr);
    align-items: center;
    gap: 1.5rem;

    padding: 1.3rem;

    border: 1px solid var(--research-border);
    border-radius: 8px;

    background: transparent;

    transition:
      border-color 0.18s ease,
      background-color 0.18s ease;
  }

  .academic-research .research-card:hover {
    border-color: var(--research-accent);
    background-color: var(--research-surface);
  }


  /* Research Images */

  .academic-research .research-image {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    aspect-ratio: 4 / 3;

    padding: 0.6rem;

    background: #ffffff;

    border: 1px solid var(--research-border);
    border-radius: 6px;

    overflow: hidden;
  }

  .academic-research .research-image img {
    display: block;

    width: 100%;
    height: 100%;

    object-fit: contain;

    border-radius: 0;
    margin: 0;
  }


  /* Project Content */

  .academic-research .research-body {
    min-width: 0;
    padding: 0.25rem 0;
  }


  /* Research Categories */

  .academic-research .research-tag {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.4rem;

    color: var(--research-accent);

    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.055em;
    text-transform: uppercase;

    line-height: 1.5;

    margin-bottom: 0.7rem;
  }


  /* Research Titles */

  .academic-research .research-card h3 {
    color: inherit;

    font-size: 1.15rem;
    font-weight: 650;
    line-height: 1.45;

    margin: 0 0 0.8rem;

    padding: 0;
    border: 0;
  }


  /* Research Descriptions */

  .academic-research .research-description {
    color: var(--research-secondary);

    font-size: 0.86rem;
    font-weight: 400;
    line-height: 1.8;

    margin: 0;
  }


  /* Related Publications */

  .academic-research .research-publications {
    margin-top: 2rem;
    padding-top: 1.2rem;

    border-top: 1px solid var(--research-border);
  }

  .academic-research .research-publications p {
    color: var(--research-secondary);

    font-size: 0.85rem;
    line-height: 1.7;

    margin-bottom: 0.7rem;
  }

  .academic-research .research-publications-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;

    color: var(--research-accent);

    font-size: 0.85rem;
    font-weight: 600;

    text-decoration: none;
  }

  .academic-research .research-publications-link:hover {
    text-decoration: underline;
  }


  /* Tablet and Mobile Layout */

  @media (max-width: 768px) {

    .academic-research .research-card {
      grid-template-columns: 1fr;
      gap: 1rem;
      padding: 1rem;
    }

    .academic-research .research-image {
      aspect-ratio: 16 / 10;
    }

    .academic-research .research-card h3 {
      font-size: 1.1rem;
    }

    .academic-research .research-description {
      font-size: 0.85rem;
    }

  }


  /* Reduced Motion */

  @media (prefers-reduced-motion: reduce) {

    .academic-research .research-card {
      transition: none;
    }

  }

</style>


<div class="academic-research">


  <!-- ========================================
       Research Introduction
       ======================================== -->

  <p class="research-intro">

    My research focuses on wireless communication and sensing
    systems, with particular emphasis on Integrated Sensing
    and Communication (ISAC), aerial networks, and adaptive
    wireless systems.

  </p>


  <!-- ========================================
       Current Research
       ======================================== -->

  <h2 class="research-section-heading">
    Current Research
  </h2>


  <div class="research-list">


    <!-- ======================================
         Project 1
         Multi-Static ISAC
         ====================================== -->

    <article class="research-card">

      <div class="research-image">

        <img
          src="{{ '/images/Resim1.png' | relative_url }}"
          alt="Multi-Static ISAC for Low-Altitude Networks"
          loading="lazy"
          decoding="async"
        />

      </div>


      <div class="research-body">

        <div class="research-tag">

          <i class="fas fa-network-wired"
             aria-hidden="true"></i>

          ISAC &middot; Aerial Networks

        </div>


        <h3>
          Multi-Static ISAC for Low-Altitude Networks
        </h3>


        <p class="research-description">

          Multi-static Integrated Sensing and Communication
          architectures for low-altitude networks, focusing on
          distributed sensing, dynamic resource allocation,
          node role management, and UAV-aware communication
          and sensing.

        </p>

      </div>

    </article>


    <!-- ======================================
         Project 2
         ISAC-Assisted Wi-Fi
         ====================================== -->

    <article class="research-card">

      <div class="research-image">

        <img
          src="{{ '/images/Resim2.png' | relative_url }}"
          alt="ISAC-Assisted Dynamic Indoor Wi-Fi Coverage"
          loading="lazy"
          decoding="async"
        />

      </div>


      <div class="research-body">

        <div class="research-tag">

          <i class="fas fa-wifi"
             aria-hidden="true"></i>

          ISAC &middot; Wi-Fi

        </div>


        <h3>
          ISAC-Assisted Dynamic Indoor Wi-Fi Coverage
        </h3>


        <p class="research-description">

          ISAC-based environmental awareness for adaptive
          indoor wireless networks, enabling real-time sensing
          of user and environmental dynamics to support
          coverage optimization and seamless connectivity.

        </p>

      </div>

    </article>


    <!-- ======================================
         Project 3
         Aerial Communications
         ====================================== -->

    <article class="research-card">

      <div class="research-image">

        <img
          src="{{ '/images/Resim3.png' | relative_url }}"
          alt="Flight-Dynamics-Aware Aerial Communications"
          loading="lazy"
          decoding="async"
        />

      </div>


      <div class="research-body">

        <div class="research-tag">

          <i class="fas fa-plane"
             aria-hidden="true"></i>

          UAV &middot; Aerial Communications

        </div>


        <h3>
          Flight-Dynamics-Aware Aerial Communications
        </h3>


        <p class="research-description">

          Adaptive wireless communication for UAV networks
          considering flight dynamics, mobility, channel
          variability, and real-time link conditions to
          enable reliable aerial connectivity.

        </p>

      </div>

    </article>


  </div>


  <!-- ========================================
       Related Publications
       ======================================== -->

  <div class="research-publications">

    <p>
      For further information about my research contributions,
      please explore my academic publications.
    </p>

    <a class="research-publications-link"
       href="{{ '/publications/' | relative_url }}">

      <i class="fas fa-book-open"
         aria-hidden="true"></i>

      Explore related publications &rarr;

    </a>

  </div>


</div>
