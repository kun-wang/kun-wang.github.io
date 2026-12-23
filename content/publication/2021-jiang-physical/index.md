---
# Documentation: https://wowchemy.com/docs/managing-content/

title: "Physical Implementability of Linear Maps and Its Application in Error Mitigation"
subtitle: ''
summary: "A computable measure of physical implementability quantifies the cost of simulating nonphysical linear maps and establishes fundamental sampling limits for quasiprobability-based quantum error mitigation."
authors:
- Jiaqing Jiang
- admin
- Xin Wang
author_notes:
- "Equal Contribution"
- "Equal Contribution"
- ""
hugoblox:
  ids:
    doi: "10.22331/q-2021-12-07-600"
topics: [Quantum error mitigation]
tags:
- quantum error mitigation
- quasiprobability decomposition
- physical implementability
categories: 
- research
date: '2021-12-07'
lastmod: '2021-12-07'
featured: true
draft: false


# Featured image
# To use, add an image named `featured.jpg/png` to your page's folder.
# Focal points: Smart, Center, TopLeft, Top, TopRight, Left, Right, BottomLeft, Bottom, BottomRight.
image:
  caption: ''
  focal_point: ''
  preview_only: false

# links:
links:
  - type: pdf
    url: "https://arxiv.org/pdf/2012.10959"
  - type: preprint
    label: arXiv
    url: "https://arxiv.org/abs/2012.10959"
# url_dataset: ''
# url_poster: ''
# url_project: ''
# url_slides: ''
# url_source: ''
# url_video: ''

# Projects (optional).
#   Associate this post with one or more of your projects.
#   Simply enter your project's folder or file name without extension.
#   E.g. `projects = ["internal-project"]` references `content/project/deep-learning/index.md`.
#   Otherwise, set `projects = []`.
publication:
  name: "Quantum 5, 600"
projects: []
publishDate: '2021-12-07'
publication_types:
- '2'
abstract: "Completely positive and trace-preserving maps characterize physically implementable quantum operations. On the other hand, general linear maps, such as positive but not completely positive maps, which can not be physically implemented, are fundamental ingredients in quantum information, both in theoretical and practical perspectives. This raises the question of how well one can simulate or approximate the action of a general linear map by physically implementable operations. In this work, we introduce a systematic framework to resolve this task using the quasiprobability decomposition technique. We decompose a target linear map into a linear combination of physically implementable operations and introduce the physical implementability measure as the least amount of negative portion that the quasiprobability must pertain, which directly quantifies the cost of simulating a given map using physically implementable quantum operations. We show this measure is efficiently computable by semidefinite programs and prove several properties of this measure, such as faithfulness, additivity, and unitary invariance. We derive lower and upper bounds in terms of the Choi operator's trace norm and obtain analytic expressions for several linear maps of practical interests. Furthermore, we endow this measure with an operational meaning within the quantum error mitigation scenario: it establishes the lower bound of the sampling cost achievable via the quasiprobability decomposition technique. In particular, for parallel quantum noises, we show that global error mitigation has no advantage over local error mitigation.
"
---
