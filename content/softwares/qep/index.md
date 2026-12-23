---
title: Quantum Error Processing Toolkit
subtitle: ''

# Summary for listings and search engines
summary: 'QEP is an open-source toolkit for benchmarking quantum devices, characterizing noise, mitigating errors and simulating quantum error correction.'

# Link this post with a project
projects: []

# Date published
date: '2022-05-11'

# Date updated
lastmod: '2026-12-23'

# Is this an unpublished draft?
draft: false

# Show this page in the Featured widget?
featured: true

# Featured image
# Place an image named `featured.jpg/png` in this page's folder and customize its options here.
# Focal points: Smart, Center, TopLeft, Top, TopRight, Left, Right, BottomLeft, Bottom, BottomRight.
image:
  caption: ''
  focal_point: 'Center'
  placement: 2  # Control the size of the figure
  preview_only: false   # Control if the figure also appears in the main text

authors:
  - admin

tags:
  - quantum error processing
  - QCVV
  - software

categories:
  - software
---

I led the development of **Quantum Error Processing (QEP)** at the Institute for Quantum Computing, Baidu Research. The open-source Python toolkit helps researchers measure the performance of a quantum device and test ways to reduce the effects of noise.

[Source code and tutorials](https://github.com/baidu/QCompute/tree/master/Extensions/QuantumErrorProcessing) · [Python package on PyPI](https://pypi.org/project/qcompute-qep/)

## What QEP does

- **Benchmarking.** Estimate error rates with randomized, interleaved, cross-entropy and unitarity benchmarking. Compare states prepared on different devices with [cross-platform fidelity estimation](/publication/2024-zheng-cross/).
- **Characterization.** Reconstruct states, processes, detectors and gate sets from experimental data. QEP also supports spectral tomography.
- **Error mitigation.** Reduce gate errors with zero-noise extrapolation and correct readout errors using matrix inversion, least squares, iterative Bayesian unfolding or [truncated Neumann series](/publication/2023-wang-mitigating/).
- **Error correction.** Simulate stabilizer codes and compare how they perform under different noise models.

![Architecture of the QEP toolkit with its four families of error processing methods](qep-architecture.png)

## Release and team

We released QEP at Quantum Create 2022 in Beijing. The release was covered by [AnalyticDrift](https://analyticsdrift.com/baidu-unveils-its-first-superconducting-quantum-computer-qianshi/) and [PingWest](https://en.pingwest.com/a/10696).

Our engineers and 12 research interns contributed to the project. The 1.1.0 release included 32 core modules, about 26,000 lines of open-source code and 37 bilingual tutorials. The project drew on five research papers and more than 50 patent applications.
