---
permalink: /
title: "Chaoyi Zhu"
excerpt: "Materials scientist and hardware reliability engineer working across AI, physics-based simulation, and real-world measurement."
author_profile: false
body_class: home-page
redirect_from: 
  - /about/
  - /about.html
---
<div class="home-hero">
  <div class="home-intro">
    <p class="home-focus">Materials Research, Failure Analysis, Manufacturing, Hardware Reliability</p>
    <div class="home-actions">
      {% comment %}Keep native fragment navigation so the browser moves focus and updates the URL.{% endcomment %}
      <a href="#selected-work" data-ss-opts='{"excludeWithin":[".home-actions"]}'>Selected Work</a>
      <a class="home-action-secondary" href="{{ '/cv/' | relative_url }}">CV</a>
    </div>
  </div>
  <div class="home-profile">
    <img class="home-photo" src="{{ '/images/profile.JPG' | relative_url }}" alt="Chaoyi Zhu profile photo" width="700" height="711" decoding="async">
    <div class="home-tabs">
      <a href="mailto:{{ site.author.email }}" title="Email" aria-label="Email">
        <img class="contact-logo" src="{{ '/images/gmail-logo.svg' | relative_url }}" alt="" width="24" height="24" aria-hidden="true">
      </a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
        <img class="contact-logo" src="{{ '/images/linkedin-logo.svg' | relative_url }}" alt="" width="24" height="24" aria-hidden="true">
      </a>
      <a href="{{ site.author.googlescholar }}" title="Google Scholar" aria-label="Google Scholar" target="_blank" rel="noopener noreferrer">
        <img class="contact-logo" src="{{ '/images/googlescholar-logo.svg' | relative_url }}" alt="" width="24" height="24" aria-hidden="true">
      </a>
      <a href="https://github.com/{{ site.author.github }}" title="GitHub" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
        <img class="contact-logo" src="{{ '/images/github-logo.svg' | relative_url }}" alt="" width="24" height="24" aria-hidden="true">
      </a>
    </div>
  </div>
</div>

{% include selected-work.html %}

<section aria-labelledby="experience-title">
  <h2 id="experience-title">Experience and Education</h2>
  <div class="experience-grid">
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-apple-local.svg' | relative_url }}" alt="Apple logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Apple</p>
          <p class="exp-text">Hardware system reliability lead for next-gen Home, Audio, Beats products.</p>
          <p class="exp-meta">2025–Present | Culver City, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-tesla-local.svg' | relative_url }}" alt="Tesla logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Tesla</p>
          <p class="exp-text">4680 battery manufacturing metrology system for process control and defect inspection.</p>
          <p class="exp-meta">2022–2025 | Fremont, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-eag-local.jpg' | relative_url }}" alt="EAG logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Eurofins EAG Laboratories</p>
          <p class="exp-text">Scientist in advanced imaging and failure-analysis-driven materials characterization.</p>
          <p class="exp-meta">2021–2022 | Sunnyvale, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-cmu.svg' | relative_url }}" alt="Carnegie Mellon logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Carnegie Mellon University</p>
          <p class="exp-text">Research Associate: Advanced EBSD and simulation-based microscopy analytics in research.</p>
          <p class="exp-meta">2019–2021 | Pittsburgh, PA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-ucsd.svg' | relative_url }}" alt="UCSD logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">UC San Diego</p>
          <p class="exp-text">Ph.D. in materials science with multiscale characterization and machine learning for materials discovery.</p>
          <p class="exp-meta">2015–2019 | San Diego, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-imperial-local.jpg' | relative_url }}" alt="Imperial College London logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Imperial College London</p>
          <p class="exp-text">B.Eng. in materials science with strong thermodynamics, microstructure, and mechanics fundamentals.</p>
          <p class="exp-meta">2012–2015 | London, UK</p>
        </div>
      </article>
  </div>
</section>
