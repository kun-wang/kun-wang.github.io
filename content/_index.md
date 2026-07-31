---
title: ""
summary: "Kun Wang's academic website"
date: 2024-01-18
type: landing

sections:
  - block: resume-biography-3
    id: about
    content:
      username: admin
      text: ""
      headings:
        about: Biography
    design:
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

  - block: resume-experience
    id: experience
    content:
      username: admin
    design:
      date_format: "Jan 2006"
      is_education_first: false

  - block: focus-areas
    id: research
    content:
      title: Research
      subtitle: Four connected directions toward reliable and scalable quantum information processing
      text: "My work combines rigorous quantum information theory with methods designed for realistic devices and distributed platforms."
      items:
        - name: Photonic Quantum Computing
          description: Photonic algorithms and computational methods for graph problems, Hamiltonian analysis, and scalable quantum information processing.
          icon: hero/sparkles
          gradient: from-sky-500 to-cyan-500
        - name: Quantum Characterization, Verification, and Validation
          description: Efficient protocols for certifying quantum states, code spaces, processes, measurements, and computing platforms.
          icon: hero/check-badge
          gradient: from-cyan-500 to-blue-600
        - name: Distributed Quantum Estimation
          description: Sample-efficient methods for comparing states and channels held on separate quantum platforms using practical randomized measurements.
          icon: hero/globe-alt
          gradient: from-blue-500 to-violet-600
        - name: Quantum Information Theory
          description: Operational foundations of quantum communication, entanglement, resource theories, and quantum error processing.
          icon: hero/academic-cap
          gradient: from-violet-500 to-indigo-600
    design:
      layout: cards

  - block: news-list
    id: news
    content:
      title: Recent News
      file: content/news-list.dat
      count: 5
      archive_url: /news/

  - block: collection
    id: featured
    content:
      title: Research Highlights
      text: "A curated selection spanning quantum communication, verification, error mitigation, distributed estimation, and photonic algorithms."
      count: 6
      filters:
        folders:
          - publication
        featured_only: true
    design:
      view: article-grid
      columns: 2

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
      columns: 2

  - block: collection
    id: posts
    content:
      title: Recent Posts
      count: 5
      filters:
        folders:
          - posts
    design:
      view: article-grid
      columns: 2
---
