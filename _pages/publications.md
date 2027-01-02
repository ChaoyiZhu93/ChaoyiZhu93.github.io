---
layout: archive
title: "Publications"
excerpt: "Selected peer-reviewed publications by Chaoyi Zhu in electron diffraction, machine learning for materials science, and alloy mechanics."
permalink: /publications/
author_profile: true
---

{% include base_path %}

<p class="pub-intro">
  Selected peer-reviewed publications and dissertation (full list and live citation metrics on
  <a href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">Google Scholar</a>).
</p>

{% assign featured_pubs = site.data.publications | where: "featured", true %}
{% if featured_pubs.size > 0 %}
<section class="pub-section pub-section--featured" aria-labelledby="pub-highlights-heading">
  <h2 id="pub-highlights-heading" class="pub-section__heading">Selected Highlights</h2>
  <ol class="pub-list pub-list--featured">
    {% for pub in featured_pubs %}
      <li class="pub-item pub-item--featured">
        <div class="pub-item__title">
          <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">{{ pub.title | escape }}</a>
        </div>
        <div class="pub-item__authors">{{ pub.authors | escape | replace: "C Zhu", "<strong>C Zhu</strong>" }}</div>
        <div class="pub-item__meta">
          <span class="pub-item__venue">{{ pub.venue | escape }}</span>
          <span class="pub-item__year">({{ pub.year }})</span>
          <span class="pub-item__links">
            <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">{{ pub.link_label | default: "DOI" }}</a>
            {% if pub.scholar_url %}
              · <a href="{{ pub.scholar_url }}" target="_blank" rel="noopener noreferrer">Cited by</a>
            {% endif %}
          </span>
        </div>
      </li>
    {% endfor %}
  </ol>
</section>
{% endif %}

{% assign pubs_by_year = site.data.publications | group_by: "year" %}
{% for group in pubs_by_year %}
<section class="pub-section" aria-labelledby="pub-year-{{ group.name }}">
  <h2 id="pub-year-{{ group.name }}" class="pub-section__heading">{{ group.name }}</h2>
  <ol class="pub-list">
    {% for pub in group.items %}
      <li class="pub-item">
        <div class="pub-item__title">
          <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">{{ pub.title | escape }}</a>
        </div>
        <div class="pub-item__authors">{{ pub.authors | escape | replace: "C Zhu", "<strong>C Zhu</strong>" }}</div>
        <div class="pub-item__meta">
          <span class="pub-item__venue">{{ pub.venue | escape }}</span>
          <span class="pub-item__links">
            <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">{{ pub.link_label | default: "DOI" }}</a>
            {% if pub.scholar_url %}
              · <a href="{{ pub.scholar_url }}" target="_blank" rel="noopener noreferrer">Cited by</a>
            {% endif %}
          </span>
        </div>
      </li>
    {% endfor %}
  </ol>
</section>
{% endfor %}
