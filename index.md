---
permalink: /
title: ""
layout: home
page_size: 3
redirect_from:
  - /about/
  - /about.html
---

{% for block in site.data.home.sections %}
<section id="{{ block.id }}" class="home-section" aria-labelledby="heading-{{ block.id }}">
  <h2 class="section-title" id="heading-{{ block.id }}"><svg class="icon" aria-hidden="true"><use href="#i-{{ block.icon }}"></use></svg>{{ block.name | escape }}</h2>
  {% assign partial = 'home/' | append: block.file | append: '.html' %}
  {% include {{ partial }} %}
</section>
{% endfor %}

<script>
{% include inline/pagination.js %}
</script>
