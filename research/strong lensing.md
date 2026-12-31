---
layout: default
title: Strong gravitational lensing
permalink: /research/strong-lensing/
math: true
---

[Research](/research/)

# Strong gravitational lensing

<figure class="figure right">
  <img src="/assets/images/research/lensing_real_960.gif" alt="A simulated example of strong gravitational lensing">
  <figcaption>A schematic of strong gravitational lensing showing the formation of an Einstein ring.</figcaption>
</figure>
Gravitational lensing is the bending of light from a distant object as it passes by a massive celestial body (like a galaxy, star, or a black hole) on its way to Earth. When the foreground galaxy is massive enough and closely aligned with the background source, it causes strong gravitational lensing. This regime produces highly visible distortions, wrapping the background light into distinct arcs or complete rings, or even splitting it into multiple images. n contrast, weak gravitational lensing occurs when the alignment is less precise. Instead of dramatic arcs, weak lensing only slightly distorts the shapes of background galaxies, a subtle effect that  cannot be seen in individual images and must be detected statistically across large samples.

## Euclid Data Release 1 {#euclid-dr1}

I'm a member of *Euclid*'s strong lensing science working group (SL-SWG). In its first data release, comprising ~900 million objects, the SL-SWG team discovered more than 15,000 strong-lens candidates, thereby creating the largest catalogue of lens candidates to date. The entire pipeline consisted of multiple stages: machine learning, citizen science, expert inspection, and modelling. This is summarised in the following set of ECLIPSE papers (*Euclid* Lens Identification Pipeline and Scientific Exploration).

**A. Strong lens catalogue overview** by N.E.P Lines et al. ([arXiv:2611.15883](https://arxiv.org/abs/2611.15883))

**B. Discovery pipeline overview** by P. Holloway et al. ([arXiv:2611.15886](https://arxiv.org/abs/2611.15886))

**C. Lens modelling pipeline overview** by J.W. Nightingale et al. ([arXiv:2611.15888](https://arxiv.org/abs/2611.15888))

**D. Photometric Redshifts & Galaxy Census** by A. Nersesian et al. ([arXiv:2611.15877](https://arxiv.org/abs/2611.15877))

I am a co-author on this work. [Read the UBC Science article](https://science.ubc.ca/news/2026-11/dark-matter-hunting-satellite-reveals-record-number-cosmic-magnifying-glasses).

## Zernike polynomials {#zernikepol}

Zernike polynomials (ZPs) are a complete set of two-dimensional complex orthogonal polynomials. They are defined on a unit circle ($$x^2+y^2\leq 1$$)and consist of two indices *p* and *q*. I'm trying to extract important features from *Euclid* VIS images of strong lenses.

<figure class="figure">
  <img class="light-only" src="/assets/images/research/polynomials-light.webp" alt="Zernike polynomials from p=0 to p=5">
  <img class="dark-only" src="/assets/images/research/polynomials-dark.webp" alt="Zernike polynomials from p=0 to p=5">
  <figcaption>Zernike polynomials from <em>p</em>=0 to <em>p</em>=5.</figcaption>
</figure>

<figure class="figure right">
  <img src="/assets/images/research/altieri_lens.jpg" alt="Altieri's lens discovered by Euclid">
  <figcaption>A coloured image of Altieri's lens discovered by <em>Euclid</em>. (Image credit: ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre, T. Li)</figcaption>
</figure>
I am using Zernike polynomials to extract features from *Euclid* VIS images to train a neural network-based model to distinguish lenses from non-lenses. The idea is to decompose an image into different Zernike polynomials
$$
I = \Sigma_{p=0}^{p_{\rm max}}\Sigma_{q=0}^{q_{\rm max}} a^q_p {\rm ZP}^q_p = a_0^0 {\rm ZP}_0^0 + a^{-1}_1 {\rm ZP}^{-1}_1 + a^1_1 {\rm ZP}^1_1 + ...
$$
. Some of these features store more information than the non-lenses

[Read my MSc thesis for more details.](https://dx.doi.org/10.14288/1.0457012)

## Spectroscopic follow-up of lenses {#follow-up}

I am also following up on discovered strong lens candidates using ground-based telescopes to find their redshifts. I am using the Gemini telescope for the same.
