---
title: ""
summary: "Kun Wang's research in quantum communication, verification and photonic quantum computing at NUDT."
date: 2024-01-18
lastmod: 2026-12-24
type: landing

sections:
  - block: resume-biography-3
    id: about
    content:
      username: admin
      text: ""
      education_intro: |
        I received my bachelor's degree and Ph.D. from Nanjing University in 2013 and 2019, respectively,
        under the supervision of Prof. Fangmin Song.

        In 2018, I visited the Southern University of Science and Technology
        under the supervision of Prof. [Masahito Hayashi](https://mhayashi.info/),
        supported by the Program B for Outstanding Ph.D. Candidate of Nanjing University.

        In 2017, I visited the University of Technology Sydney under the
        supervision of Prof. [Runyao Duan](https://en.zhiyuan.sjtu.edu.cn/en/faculty/425/detail),
        supported by the China Scholarship Council.

      headings:
        about: Biography
    design:
      spacing:
        padding:
          - "1rem"
          - "0"
          - "0"
          - "0"
      avatar:
        size: large
        shape: circle
      name:
        size: md
      background:
        gradient_mesh:
          enable: true
          style: orbs
          intensity: subtle

  - block: news-list
    id: news
    content:
      title: Recent News
      file: content/news-list.dat
      count: 5
      archive_url: /news/
    design:
      spacing:
        padding:
          - "3rem"
          - "0"
          - "0"
          - "0"

  - block: research-highlights
    id: research
    content:
      title: Research Highlights
      items:
        - title: Does entanglement always help communication?
          diagram: communication
          text: |
            An equal mixture of a singlet and white noise is entangled. Yet in one-way communication it cannot increase the classical capacity of any memoryless quantum channel. Other shared states can help, and a capacity formula quantifies the gain when the sender can permute the channel inputs.
          papers:
            - [The counterexample, 2026-wang-entanglement-communication]
            - [Capacity formulas, 2026-wang-assisted-capacity]
        - title: How can we test a state of light?
          diagram: photons
          text: |
            A light field can contain arbitrarily many photons. A first test checks how often the photon count exceeds a cutoff chosen from the target state. A second test uses fresh copies to check agreement with the target in a finite space. The source needs no assumed energy bound.
          papers:
            - [Two-stage verification, 2026-wang-two-stage-verification]
            - [Comparing optical devices, 2026-wang-cross-platform-cv]
        - title: Can longer experiments replace quantum memory?
          diagram: memory
          text: |
            To learn an unknown unitary operation, an experimenter can apply it many times in sequence. At high precision and without feedback, even very long sequences leave a gap in query cost. Closing that gap requires a memory whose dimension grows exponentially with the system dimension.
          papers:
            - [Unitary tomography, 2026-zheng-memory-tomography]
        - title: How can two labs compare quantum devices?
          diagram: comparison
          text: |
            Two laboratories can coordinate their experiments with shared random numbers and compare the measurement records. For quantum channels, this approach uses the fewest possible queries up to constant factors. For states, structured random circuits make similar comparisons possible on simpler hardware.
          papers:
            - [Comparing channels, 2025-zheng-channel-similarity]
            - [Comparing states, 2026-zheng-distributed-inner-product]
    design:
      spacing:
        padding: ["4rem", "0", "0", "0"]

  - block: collection
    id: publications
    content:
      title: Recent Publications
      count: 5
      filters:
        folders:
          - publication
        exclude_featured: false
      archive:
        enable: true
        text: See all publications
        link: publication/
    design:
      view: citation
      spacing:
        padding:
          - "4rem"
          - "0"
          - "0"
          - "0"

  - block: prospective-students
    id: students
    content:
      title: Prospective Students
      page: /posts/2026-08-01-graduate-applications
      text: |
        I welcome inquiries from prospective master's and PhD students interested in quantum information and photonic quantum computing at NUDT in Changsha. Please tell me which research question interests you and include your CV and transcript.
    design:
      spacing:
        padding: ["4rem", "0", "0", "0"]

  - block: collection
    id: software
    content:
      title: Software
      count: 5
      filters:
        folders:
          - softwares
    design:
      view: article-grid
      columns: 1
      spacing:
        padding:
          - "4rem"
          - "0"
          - "0"
          - "0"

  - block: collection
    id: posts
    content:
      title: Recent Posts
      count: 5
      filters:
        folders:
          - posts
        exclude_featured: true
    design:
      view: article-grid
      columns: 2
      spacing:
        padding:
          - "4rem"
          - "0"
          - "0"
          - "0"
---
