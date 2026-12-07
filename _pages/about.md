---
permalink: /
title: "Chaoyi Zhu"
excerpt: "Hardware reliability engineer with a background in metrology and materials science."
author_profile: false
redirect_from: 
  - /about/
  - /about.html
---
<style>
.layout--single .page {
  float: none;
  width: 100%;
  padding-right: 0;
}
.layout--single .page__inner-wrap {
  max-width: 1600px;
  width: 98vw;
  margin-left: max(12px, 1vw);
  margin-right: auto;
}
.home-layout {
  display: grid;
  grid-template-columns: minmax(190px, 260px) minmax(0, 1fr);
  gap: clamp(0.8rem, 1.4vw, 1.2rem);
  align-items: start;
  width: 100%;
}
.home-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
}
.home-right {
  width: 100%;
}
.home-tabs a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  margin-bottom: 0.45rem;
  margin-right: 0.45rem;
  border: 1px solid #d9d9d9;
  border-radius: 10px;
  text-decoration: none;
}
.home-tabs .contact-logo {
  width: 30px;
  height: 30px;
  object-fit: contain;
}
.home-tabs a:hover {
  background: #f7f7f7;
}
.home-tabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
}
.home-summary {
  width: 100%;
}
.experience-grid {
  margin-top: 0.35rem;
  display: grid;
  grid-template-columns: 1fr;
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
.exp-title {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.2;
}
.exp-text {
  margin: 0.15rem 0 0;
  font-size: 0.87rem;
  color: #4d4d4d;
  line-height: 1.25;
}
.exp-meta {
  margin: 0.12rem 0 0;
  font-size: 0.8rem;
  color: #757575;
}
.home-photo {
  text-align: left;
}
.home-photo img {
  width: min(260px, 100%);
  border-radius: 16px;
}
@media (max-width: 1024px) {
  .home-layout {
    grid-template-columns: minmax(170px, 230px) minmax(0, 1fr);
  }
}
@media (max-width: 820px) {
  .home-layout {
    grid-template-columns: 1fr;
  }
  .home-left {
    margin-bottom: 0.5rem;
    align-items: center;
  }
  .home-tabs {
    justify-content: center;
  }
  .home-photo {
    text-align: center;
  }
  .home-photo img {
    width: min(360px, 92vw);
  }
}
</style>

<div class="home-layout">
  <div class="home-left">
    <div class="home-photo">
      <img src="/images/profile.JPG" alt="Chaoyi Zhu profile photo">
    </div>
    <div class="home-tabs">
      <a href="mailto:{{ site.author.email }}" title="Email" aria-label="Email">
        <img class="contact-logo" src="https://cdn.simpleicons.org/gmail/EA4335" alt="Email logo">
      </a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener">
        <img class="contact-logo" src="/images/linkedin-logo.svg" alt="LinkedIn logo">
      </a>
      <a href="{{ site.author.googlescholar }}" title="Google Scholar" aria-label="Google Scholar" target="_blank" rel="noopener">
        <img class="contact-logo" src="https://cdn.simpleicons.org/googlescholar/4285F4" alt="Google Scholar logo">
      </a>
      <a href="https://github.com/{{ site.author.github }}" title="GitHub" aria-label="GitHub" target="_blank" rel="noopener">
        <img class="contact-logo" src="https://cdn.simpleicons.org/github/181717" alt="GitHub logo">
      </a>
    </div>
  </div>
  <div class="home-right">
    <div class="home-summary">
      <div class="experience-grid">
      <article class="exp-card">
        <img class="exp-logo" src="/images/logo-apple-local.svg" alt="Apple logo">
        <div>
          <p class="exp-title">Apple</p>
          <p class="exp-text">Hardware system reliability lead for next-gen Home, Audio, Beats products.</p>
          <p class="exp-meta">2025-Present | Culver City, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="/images/logo-tesla-local.jpeg" alt="Tesla logo">
        <div>
          <p class="exp-title">Tesla</p>
          <p class="exp-text">4680 battery manufacturing metrology system for process control and defect inspection.</p>
          <p class="exp-meta">2022-2025 | Fremont, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="/images/logo-eag-local.jpg" alt="EAG logo">
        <div>
          <p class="exp-title">Eurofins EAG Laboratories</p>
          <p class="exp-text">Scientist in advanced imaging and failure-analysis-driven materials characterization.</p>
          <p class="exp-meta">2021-2022 | Sunnyvale, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="/images/logo-cmu.svg" alt="Carnegie Mellon logo">
        <div>
          <p class="exp-title">Carnegie Mellon University</p>
          <p class="exp-text">Research associate: Advanced EBSD and simulation-based microscopy analytics in research.</p>
          <p class="exp-meta">2019-2021 | Pittsburgh, PA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="/images/logo-ucsd.svg" alt="UCSD logo">
        <div>
          <p class="exp-title">UC San Diego</p>
          <p class="exp-text">PhD in materials science with multiscale characterization and machine learning for materials discovery.</p>
          <p class="exp-meta">2015-2019 | San Diego, CA</p>
        </div>
      </article>
      <article class="exp-card">
        <img class="exp-logo" src="/images/logo-imperial-local.jpg" alt="Imperial College London logo">
        <div>
          <p class="exp-title">Imperial College London</p>
          <p class="exp-text">BEng in materials science with strong thermodynamics, microstructure, and mechanics fundamentals.</p>
          <p class="exp-meta">2012-2015 | London, UK</p>
        </div>
      </article>
      </div>
    </div>
  </div>
</div>
