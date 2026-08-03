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
      education_intro: |
        I received my bachelor's degree and Ph.D. from Nanjing University in 2013 and 2019, respectively,
        under the supervision of Prof. [Fangmin Song](https://cs.nju.edu.cn/58/24/c2639a153636/page.htm).

        In 2018, I visited the Southern University of Science and Technology
        under the supervision of Prof. [Masahito Hayashi](https://mhayashi.info/),
        supported by the Program B for Outstanding Ph.D. Candidate of Nanjing University.

        In 2017, I visited the University of Technology Sydney under the
        supervision of Prof. [Runyao Duan](https://profiles.uts.edu.au/Runyao.Duan),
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
