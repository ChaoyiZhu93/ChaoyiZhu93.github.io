---
layout: archive
title: "CV"
excerpt: "Curriculum vitae of Chaoyi Zhu, Hardware System Reliability Engineer at Apple and former Tesla Sr. Metrology Systems Engineer."
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

## Summary

{{ site.data.selected_work.introduction }}

{% include selected-work.html %}

## Education

* Ph.D., M.S. in Materials Science and Engineering, UC San Diego, 2019
* B.Eng. in Materials Science and Engineering, Imperial College London, 2015

## Work experience

* Jun 2025 – Present: Hardware System Reliability Engineer
  * Apple, Culver City, CA
  * Led system reliability for a consumer electronics program and supported other home hardware programs.

* Sep 2022 – Jun 2025: Sr. Metrology Systems Engineer
  * Tesla, Fremont, CA
  * 4680 Cell Engineering
  * Developed and scaled metrology prototypes for in-line battery thickness measurement and defect inspection.

* Nov 2021 – Sep 2022: Scientist
  * Eurofins EAG Laboratories, Sunnyvale, CA
  * Applied U-Net segmentation to battery images to help customers isolate active material and reconstruct its 3D structure.

* Aug 2021 – Nov 2021: Postdoctoral Scholar
  * University of California, Berkeley, Berkeley, CA
  * Supervisors: Professor [Andrew Minor](https://foundry.lbl.gov/about/staff/andrew-minor/) and Professor [Peter Hosemann](https://nuc.berkeley.edu/people/peter-hosemann/)
  * Funding source: ONR and EPRI

* Aug 2019 – Jul 2021: Research Associate
  * Carnegie Mellon University, Pittsburgh, PA
  * Supervisor: Professor [Marc De Graef](https://www.cmu.edu/engineering/materials/people/faculty/bios/de_graef.html)
  * Funding source: ONR (VBFF)
  * Supervised Ph.D. researchers working on CNN-assisted diffraction orientation indexing with physics-based simulation.

* Oct 2015 – Jun 2019: Graduate Student Researcher
  * UC San Diego, San Diego, CA
  * Supervisor: Professor [Kenneth Vecchio](https://sites.google.com/eng.ucsd.edu/kennethvecchioresearchgroup/)
  * Funding sources: UCSD Fellowship/GSR/TA/DOE
  * Built an in-situ mechanical test setup and evaluated computer vision-based strain mapping against digital image correlation and extensometer readings. [Strain-mapping study](https://doi.org/10.1088/1361-6501/ab65d9)

* Oct 2014 – Jul 2015: Undergraduate Researcher
  * Imperial College London, London, UK
  * Supervisor: Professor [Ben Britton](https://www.expmicromech.com/)

* Jul 2014 – Sep 2014: Research Internship
  * Max-Planck-Institute for Iron Research GmbH, Düsseldorf, Germany
  * Supervisor: Professor [Cem Tasan](https://tasan.mit.edu/research/) (now at MIT)
  * Funding source: DAAD RISE scholarship
  * Final Presentation: [Download](/files/mpie-presentation.pdf)
                                                                                                                   
  
## Skills

* System Design:
  * Optical system
  * Vacuum system
  * Vibration analysis 
  * System block diagram, DFMEA
* Reliability Engineering:
  * PFMEA
  * Weibull analysis
  * Accelerated life testing
  * Life stress models
* Materials Characterization:
  * OLM/SEM/TEM/FIB
  * EBSD/EDS/XRD/ECCI
  * FTIR/UV-vis/Raman/XPS/XRF
  * IR imaging
* Mechanical Testing:
  * Vickers hardness/ Nanoindentation
  * Tensile test/In-situ tensile test
  * Fracture toughness test
  * Digital image correlation
* Programming:
  * Matlab/Python/Fortran/SQL
  * Git, CMake, VScode, Anaconda, LaTeX, scikit-learn, TensorFlow, Jupyter Notebook
  * OS: macOS/Windows/Linux
* Scientific software:
  * Abaqus
  * LAMMPS
  * Mathematica
  * COMSOL
  * DAMASK (Crystal Plasticity Modeling)
  * Zemax
* Other software:
  * MS Office (Word, PowerPoint, Excel)
  * Adobe (PS, Lightroom, Illustrator)
  * Grafana, InfluxDB

## Awards

* 2022 TMS - AIME CHAMPION H. MATHEWSON AWARD
* Dissertation Year Fellowship
* EBSD 2018 Travel Grant / GSR Travel Grant
* Acta Student Award 2018 Finalist
* Charles Salter Prize 
* DAAD RISE scholarship
* Engineering Dean’s List (2012-2015)
* Winner of Imperial College Festive Photo Competition
  
## Talks

<ul class="cv-list">
{% for post in site.talks reversed %}
  {% include archive-single-talk-cv.html %}
{% endfor %}
</ul>
  
## Teaching

<ul class="cv-list">
{% for post in site.teaching reversed %}
  {% include archive-single-cv.html %}
{% endfor %}
</ul>
