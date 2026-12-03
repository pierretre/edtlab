---
# Please respect these sections and template for good integration in the web site
title: "Improving Sustainability in the Physical-to-Digital Twin Continuum: A Middleware Framework for Adaptive Deployment" # Avoid accents in title
type: "PhD"  # Options (Limited): "PostDoc", "PhD", "Engineer", "Intern"
pc: PC3
location: "Lille & Rennes, France"
expectedStartDate: "Fall 2026"  # Expected start date - flexible format: "Spring 2025", "Q2 2025", "2025-06-01", etc.
publishedDate: 2026-04-09  # Date when job offer was published in YYYY-MM-DD format
filled: true  # Position availability status: true if position is filled, false if still available
researcher:
  name: "Kellian Leveque"
  email: "kellian.leveque@inria.fr"
supervisors:
  - name: "Romain Rouvoy"
    org: "University of Lille, Spirals"
    role: "director"
  - name: "Quentin Perez"
    org: "INSA Rennes, DiverSE"
    role: "co-supervisor"
funding: "EDT"
host: "University of Lille"
startDate: 2026-11-02
researchStatus: "ongoing"
description: "PhD position in the area of sustainable middleware for digital twins." # Brief summary of the position (2-3 sentences) for list summary printing. The detailed description goes in the Body section below.
requirements: ["Master degree in relevant field", "Experience with digital twins", "Programming skills", "Language requirements"] # Some requirements in a list
contacts: ["romain.rouvoy@univ-lille.fr", "quentin.perez@irisa.fr"]  # Array of contact emails for this position
---

## Context

Digital twins are virtual representations of real-world products, systems, or processes, enabling simulation, integration, testing, monitoring, and maintenance [1-4]. They play a pivotal role in optimizing complex systems across a wide range of domains, from industrial manufacturing and energy to environmental monitoring and healthcare.

Digital twins are commonly used in various industries, including manufacturing, healthcare, transportation, and more. Digital twins are increasingly being used to model anthropogenic systems and climate change. By mimicking the real-world entity in a digital space, one can interact with and manipulate the digital twin to understand and improve the associated system or object. Digital twins are complex objects linked to a physical representation of a system called a physical twin. This complexity makes it difficult to analyze the life cycle and environmental impacts associated with the variability of twin types and the components they integrate [5].

The Engineering Digital Twin [EDT program](https://edtlab.fr/en/), funded by the France 2030 investment plan, is a national initiative aimed at advancing the foundations of digital twin engineering in France and Europe. By bringing together leading academic and industrial partners, EDT seeks to strengthen the bases for the design, use, and deployment of digital twins, addressing key open challenges in model hybridization, composability, development methodologies, digital coupling, and human–twin interaction.

## Thesis Objectives

This thesis aims to explore the sustainability of physical and digital twins, with a particular focus on the lifecycle analysis and energy consumption. Several scientific challenges are related to the sustainability of digital twins, including:

- The size or precision of the models used in digital twins: Digital twins rely on models to create a virtual representation of the physical system. These models can vary in precision and, consequently, in energy consumption. Selecting the right models on a Pareto front between precision and energy consumption remains a challenging task.
- The devices executing these models: Some digital twins can be deployed across a variety of devices, this would also extend the lifespan of certain IT devices by adapting the deployment of the twin. Dynamically adapting the digital twin deploiment on the basis of sustainability issues to have an optimal execution is a challenge.
- The deployment platform for the models: Computations can be performed on centralized high-performance infrastructures or decentralized at the edge, closer to the user.
- The lifecycle analysis: the environmental cost for desiging, implementing and maintaining a digital twin is a new challenge due to their inherent complexity.

In this thesis, we aim to investigate these factors and their related variability to create a middleware reasoning framework for optimizing the energy consumption of digital twins. The main objectives of this thesis are as follows:

1) Observe and familiarize yourself with the tools (design, use, deployment) of digital twins and the various components they incorporate (models, communication gateways, data, etc.) [6]. The infrastructure (peripherals, servers, physical twin hardware, etc.) on which the physical and digital twins are based is also an element to be observed. A state-of-the-art review of LCA methods for software, and more specifically digital twins, will also be carried out.
2) Based on the familiarization and state-of-the-art analysis carried out previously, the implementation of methods for measuring and quantifying the environmental costs of digital twins will be conducted. Experiments related to the variability of digital twin configurations will be carried out to find potentially optimal configurations in terms of sustainability [7,8]
3) The results collected previously will be used to create middleware connected to the Artemis platform to assist digital twin engineers, users, and researchers.

## Work Environment

The PhD candidate will be co-supervised by [Prof. Romain Rouvoy](https://romain.rouvoy.fr) (Univ. Lille) and Dr. [Dr. Quentin Perez](https://qperez.github.io) (INSA Rennes) within the [Spirals](https://team.inria.fr/spirals/) and [DiverSE](https://www.diverse-team.fr) project-teams.

## What You Will Gain from This PhD

This PhD offers the opportunity to:

- Develop highly sought-after skills in system modeling, real-time data processing, and collaborative innovation.
- Collaborate with leading partners (Inria, CEA, CNRS, etc.) and validate your research on real-world industrial use cases.
- Join a network of PhD candidates within the EDT program, fostering collaboration, peer support, and interdisciplinary exchanges.
- Contribute to an open-source platform (Artemis) and publish in international conferences and journals.
- Gain recognition in a rapidly growing field, with career prospects in academic research, industrial R&D, or entrepreneurship.

Upon completion, you will be positioned as a recognized expert in a key domain for industry and research, with diverse professional opportunities in France and internationally.

## References

[1] W. Kritzinger, M. Karner, G. Traar, J. Henjes, W. Sihn: Digital Twin in manufacturing: A categorical literature review and classification. IFAC-PapersOnLine, 51(11), 2018

[2] Mihai, Stefan, Mahnoor Yaqoob, Dang V. Hung, William Davis, Praveer Towakel, Mohsin Raza, Mehmet Karamanoglu et al. “Digital twins: A survey on enabling technologies, challenges, trends and future prospects.” IEEE Communications Surveys & Tutorials (2022).

[3] R. Eramo, F. Bordeleau, B. Combemale, M. van den Brand, M. Wimmer, A. Wortmann: Conceptualizing Digital Twins. In: IEEE Software, 2021.

[4] Barricelli, B. R., Casiraghi, E., & Fogli, D. (2019). A survey on digital twin: Definitions, characteristics, applications, and design implications. IEEE access, 7, 167653-167671.

[5] Ferko, E., Bucaioni, A., & Behnam, M. (2022). Architecting digital twins. IEEE Access, 10, 50335-50350.

[6] Eramo, R., Bordeleau, F., Combemale, B., van Den Brand, M., Wimmer, M., & Wortmann, A. (2021). Conceptualizing digital twins. IEEE Software, 39(2), 39-46.- Benoît Combemale, Pascale Vicat-Blanc, Arnaud Blouin, Hind Bril El Haouzi, Jean-Michel Bruel, et al.. Engineering Digital Twins: A Research Roadmap. EDTconf 2025 - 2nd International Conference on E>

[7] Guégain, É., Quinton, C., & Rouvoy, R. (2021, September). On reducing the energy consumption of software product lines. In Proceedings of the 25th ACM International Systems and Software Product Line Conference-Volume A (pp. 89-99).

[8] Simon, T., Rust, P., Rouvoy, R., & Penhoat, J. (2023, June). Uncovering the environmental impact of software life cycle. In 2023 International Conference on ICT for Sustainability (ICT4S) (pp. 176-187). IEEE.
