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
<style>
.home-page #main {
  max-width: 1180px;
  margin-top: clamp(1.25rem, 3vw, 2.25rem);
}
.home-page .page {
  float: none;
  width: 100%;
  padding: 0;
}
.home-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(150px, 210px);
  gap: clamp(1.25rem, 4vw, 3rem);
  align-items: start;
  margin-bottom: 2rem;
}
.home-intro .home-focus {
  margin-bottom: 1rem;
  color: #233548;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.35;
  text-wrap: balance;
}
.home-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}
.home-actions a {
  padding: 0.42rem 0.8rem;
  border: 1px solid #233548;
  border-radius: 6px;
  background: #233548;
  color: #fff;
  font-size: 0.88rem;
  text-decoration: none;
}
.home-actions a:hover,
.home-actions a:focus-visible {
  text-decoration: underline;
}
.home-actions .home-action-secondary {
  background: #fff;
  color: #233548;
}
.home-profile {
  display: grid;
  justify-items: center;
  gap: 0.55rem;
}
.home-photo {
  display: block;
  width: 100%;
  border-radius: 14px;
}
.home-tabs a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid #d9d9d9;
  border-radius: 10px;
  text-decoration: none;
}
.home-tabs .contact-logo {
  width: 24px;
  height: 24px;
  object-fit: contain;
}
.home-tabs a:hover {
  background: #f7f7f7;
}
.home-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}
.home-page .selected-work {
  margin-bottom: 2.25rem;
}
.home-page .selected-work__projects {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 0.75rem;
}
.home-page .selected-work__project {
  padding: 0.95rem;
  border: 1px solid #dce3e9;
  border-radius: 10px;
  background: #f7f9fb;
}
.home-page .selected-work__organization {
  margin: 0 0 0.45rem;
  color: #465e74;
  font-size: 0.8rem;
  font-weight: 700;
}
.home-page .selected-work__project h3 {
  margin: 0 0 0.55rem;
  font-size: 1.05rem;
  line-height: 1.25;
}
.home-page .selected-work__project p:not(.selected-work__organization),
.home-page .selected-work__links {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
}
.home-page .selected-work__links {
  margin-top: 0.55rem;
  padding-left: 1rem;
}
.experience-grid {
  margin-top: 0.35rem;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.65rem;
}
.exp-card {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 0.75rem;
  border: 1px solid #e2e2e2;
  border-radius: 10px;
  background: #fff;
}
.exp-logo {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  object-fit: contain;
  background: #fff;
  border: 1px solid #ececec;
  padding: 4px;
}
.home-page .exp-title {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.2;
}
.home-page .exp-text {
  margin: 0.15rem 0 0;
  font-size: 0.87rem;
  color: #4d4d4d;
  line-height: 1.25;
}
.home-page .exp-meta {
  margin: 0.12rem 0 0;
  font-size: 0.8rem;
  color: #757575;
}
@media (max-width: 820px) {
  .home-page .selected-work__projects {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 620px) {
  .home-hero,
  .experience-grid {
    grid-template-columns: 1fr;
  }
  .home-profile {
    grid-template-columns: minmax(0, 90px) minmax(0, 1fr);
    align-items: center;
    justify-items: start;
    gap: 0.75rem;
  }
  .home-hero {
    margin-bottom: 1.5rem;
  }
}
</style>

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
          <p class="exp-meta">2025-Present | Culver City, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-tesla-local.jpeg' | relative_url }}" alt="Tesla logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Tesla</p>
          <p class="exp-text">4680 battery manufacturing metrology system for process control and defect inspection.</p>
          <p class="exp-meta">2022-2025 | Fremont, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-eag-local.jpg' | relative_url }}" alt="EAG logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Eurofins EAG Laboratories</p>
          <p class="exp-text">Scientist in advanced imaging and failure-analysis-driven materials characterization.</p>
          <p class="exp-meta">2021-2022 | Sunnyvale, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-cmu.svg' | relative_url }}" alt="Carnegie Mellon logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Carnegie Mellon University</p>
          <p class="exp-text">Research associate: Advanced EBSD and simulation-based microscopy analytics in research.</p>
          <p class="exp-meta">2019-2021 | Pittsburgh, PA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-ucsd.svg' | relative_url }}" alt="UCSD logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">UC San Diego</p>
          <p class="exp-text">PhD in materials science with multiscale characterization and machine learning for materials discovery.</p>
          <p class="exp-meta">2015-2019 | San Diego, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="{{ '/images/logo-imperial-local.jpg' | relative_url }}" alt="Imperial College London logo" width="50" height="50" loading="lazy" decoding="async">
        <div>
          <p class="exp-title">Imperial College London</p>
          <p class="exp-text">BEng in materials science with strong thermodynamics, microstructure, and mechanics fundamentals.</p>
          <p class="exp-meta">2012-2015 | London, UK</p>
        </div>
      </article>
  </div>
</section>
