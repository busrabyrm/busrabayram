---
permalink: /
title: "About Me"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<style>

  /* ==========================================
     Homepage Design
     ========================================== */

  .academic-home {
    --accent: #315e85;
    --card-border: rgba(128, 128, 128, 0.23);
    --card-background: rgba(128, 128, 128, 0.035);
  }

  /* Introduction */

  .about-intro {
    max-width: 850px;
    font-size: 1.02em;
    line-height: 1.85;
    margin-bottom: 2.5rem;
  }

  .research-tagline {
    color: var(--accent);
    font-size: 0.85em;
    font-weight: 600;
    line-height: 1.6;
    letter-spacing: 0.025em;
    margin-bottom: 1.4rem;
  }

  .about-intro p {
    margin-bottom: 1rem;
  }

  .about-intro a {
    font-weight: 500;
    text-decoration: none;
  }

  /* Section Headings */

  .home-section {
    margin-bottom: 2.5rem;
  }

  .home-section h2 {
    font-size: 1.35em;
    font-weight: 600;
    padding-bottom: 0.7rem;
    margin-bottom: 1.3rem;
    border-bottom: 1px solid var(--card-border);
  }

  /* Research Interests */

  .research-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }

  .research-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.55rem;
    padding: 1.15rem;
    border: 1px solid var(--card-border);
    border-radius: 8px;
    background: var(--card-background);
    transition: border-color 0.2s ease,
                background-color 0.2s ease;
  }

  .research-item:hover {
    border-color: var(--accent);
    background: rgba(49, 94, 133, 0.06);
  }

  .research-icon {
    color: var(--accent);
    font-size: 1.25em;
    margin-bottom: 0.2rem;
  }

  .research-title {
    font-size: 0.92em;
    font-weight: 600;
    line-height: 1.5;
  }

  .research-subtitle {
    font-size: 0.75em;
    opacity: 0.75;
    line-height: 1.4;
  }

  /* Recent Publications */

  .home-publication {
    padding: 1rem 0;
    border-bottom: 1px solid var(--card-border);
  }

  .home-publication-title {
    font-size: 0.95em;
    font-weight: 600;
    line-height: 1.5;
    margin-bottom: 0.35rem;
  }

  .home-publication-title a {
    color: inherit;
    text-decoration: none;
  }

  .home-publication-title a:hover {
    color: var(--accent);
  }

  .home-publication-meta {
    font-size: 0.8em;
    line-height: 1.6;
    opacity: 0.75;
  }

  .section-link {
    display: inline-block;
    margin-top: 1.2rem;
    color: var(--accent);
    font-size: 0.85em;
    font-weight: 600;
    text-decoration: none;
  }

  /* Mobile Layout */

  @media (max-width: 600px) {

    .research-grid {
      grid-template-columns: 1fr;
      gap: 0.8rem;
    }

    .research-item {
      padding: 1rem;
    }

    .about-intro {
      font-size: 0.95em;
    }

  }

  @media (prefers-color-scheme: dark) {

    .academic-home {
      --accent: #86b5de;
    }

  }

</style>


<div class="academic-home">

  <!-- ========================================
       About Me
       ======================================== -->

  <div class="about-intro">

    <div class="research-tagline">
      Unmanned Aerial Vehicle (UAV) Networks &middot;
      Wireless Communications &middot;
      Integrated Sensing and Communication &middot
    </div>

    <p>
      I am a Research Assistant and Ph.D. student in
      Computer Engineering at
      <a href="https://www.itu.edu.tr/en">
        Istanbul Technical University (ITU)
      </a>,
      and a member of the
      <a href="https://ants.itu.edu.tr/">
        ANTS Research Group
      </a>
      (Ad-hoc Networks &amp; Systems).
    </p>

    <p>
      My research focuses on wireless communication systems,
      Unmanned Aerial Vehicle (UAV) Networks,
      Integrated Sensing and Communication (ISAC) and adaptive communication technologies.
      I am particularly interested in the integration of sensing
      and communication capabilities into next-generation
      wireless networks.
    </p>

  </div>


  <!-- ========================================
       Research Interests
       ======================================== -->

  <section class="home-section">

    <h2>Research Interests</h2>

    <div class="research-grid">

      <div class="research-item">
        <i class="fas fa-broadcast-tower research-icon"
           aria-hidden="true"></i>

        <div class="research-title">
          Integrated Sensing and Communication
        </div>

        <div class="research-subtitle">
          ISAC
        </div>
      </div>


      <div class="research-item">
        <i class="fas fa-plane research-icon"
           aria-hidden="true"></i>

        <div class="research-title">
          Aerial and UAV Communications
        </div>

        <div class="research-subtitle">
          Aerial Networks
        </div>
      </div>


      <div class="research-item">
        <i class="fas fa-network-wired research-icon"
           aria-hidden="true"></i>

        <div class="research-title">
          Multi-Static ISAC Networks
        </div>

        <div class="research-subtitle">
          Distributed Systems
        </div>
      </div>


      <div class="research-item">
        <i class="fas fa-satellite-dish research-icon"
           aria-hidden="true"></i>

        <div class="research-title">
          Software-Defined Radio
        </div>

        <div class="research-subtitle">
          SDR
        </div>
      </div>


      <div class="research-item">
        <i class="fas fa-sliders-h research-icon"
           aria-hidden="true"></i>

        <div class="research-title">
          Adaptive Communication Systems
        </div>

        <div class="research-subtitle">
          Wireless Networks
        </div>
      </div>


      <div class="research-item">
        <i class="fas fa-wifi research-icon"
           aria-hidden="true"></i>

        <div class="research-title">
          ISAC-Assisted Wi-Fi
        </div>

        <div class="research-subtitle">
          Next-generation Wi-Fi
        </div>
      </div>

    </div>

    <a class="section-link"
       href="{{ '/research/' | relative_url }}">
      Explore my research &rarr;
    </a>

  </section>


  <!-- ========================================
       Recent Publications
       ======================================== -->

  <section class="home-section">

    <h2>Recent Publications</h2>

    {% assign recent_publications = site.publications
      | where_exp: "pub", "pub.category != 'submitted'"
      | sort: "date"
      | reverse %}

    {% for pub in recent_publications limit:3 %}

      <div class="home-publication">

        <div class="home-publication-title">
          <a href="{{ pub.url | relative_url }}">
            {{ pub.title }}
          </a>
        </div>

        <div class="home-publication-meta">

          {% if pub.venue %}
            {{ pub.venue }}
          {% endif %}

          {% if pub.date %}
            &middot; {{ pub.date | date: "%Y" }}
          {% endif %}

        </div>

      </div>

    {% endfor %}

    <a class="section-link"
       href="{{ '/publications/' | relative_url }}">
      View all publications &rarr;
    </a>

  </section>

</div>
