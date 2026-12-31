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
Gravitational lensing is the bending of light from a distant object as it passes by a massive celestial body (like a galaxy, star, or a black hole) on its way to Earth. When the foreground galaxy is massive enough and closely aligned with the background source, it causes **strong gravitational lensing**. This regime produces highly visible distortions, wrapping the background light into distinct arcs or complete rings, or even splitting it into multiple images. Since it requires a direct alignment of three objects: the background source galaxy, the foreground lens galaxy and the observer, this phenomenon is extremely rare to observe. In contrast, weak gravitational lensing occurs when the alignment is less precise. Instead of dramatic arcs, weak lensing only slightly distorts the shapes of background galaxies, a subtle effect that  cannot be seen in individual images and must be detected statistically across large samples.

## Euclid Data Release 1 {#euclid-dr1}

I'm a member of *Euclid*'s strong lensing science working group (SL-SWG). In its first data release, comprising ~900 million objects, the SL-SWG team discovered more than 15,000 strong-lens candidates, thereby creating the largest catalogue of lens candidates to date. The entire pipeline consisted of multiple stages: machine learning, citizen science, expert inspection, and modelling. This is summarised in the following set of ECLIPSE papers (*Euclid* Lens Identification Pipeline and Scientific Exploration).

**A. Strong lens catalogue overview** by N.E.P Lines et al. ([arXiv:2611.15883](https://arxiv.org/abs/2611.15883))

**B. Discovery pipeline overview** by P. Holloway et al. ([arXiv:2611.15886](https://arxiv.org/abs/2611.15886))

**C. Lens modelling pipeline overview** by J.W. Nightingale et al. ([arXiv:2611.15888](https://arxiv.org/abs/2611.15888))

**D. Photometric Redshifts & Galaxy Census** by A. Nersesian et al. ([arXiv:2611.15877](https://arxiv.org/abs/2611.15877))

I am a co-author on this work. [Read the UBC Science article](https://science.ubc.ca/news/2026-11/dark-matter-hunting-satellite-reveals-record-number-cosmic-magnifying-glasses).

## Zernike polynomials {#zernikepol}

[Zernike polynomials](https://en.wikipedia.org/wiki/Zernike_polynomials) (ZPs) are a complete set of two-dimensional complex orthogonal polynomials. They are defined on a unit circle ($$x^2+y^2\leq 1$$)and consist of two indices *p* and *q*. I'm trying to extract important features from *Euclid* VIS images of strong lenses.

<figure class="figure">
  <img class="light-only" src="/assets/images/research/polynomials-light.webp" alt="Zernike polynomials from p=0 to p=5">
  <img class="dark-only" src="/assets/images/research/polynomials-dark.webp" alt="Zernike polynomials from p=0 to p=5">
  <figcaption>Zernike polynomials from <em>p</em>=0 to <em>p</em>=5.</figcaption>
</figure>

<figure class="figure right">
  <img src="/assets/images/research/altieri_lens.jpg" alt="Altieri's lens discovered by Euclid">
  <figcaption>A coloured image of Altieri's lens discovered by <em>Euclid</em>. (Image credit: ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre, T. Li)</figcaption>
</figure>
*Euclid* has two cameras: VIS (Visible) and NISP (Near-Infrared Spectrometer and Photometer). VIS has a single filter, while NISP consists of three filters. One can create coloured images using a combination of these multiple filters. However, a grayscale image from one of these filters is sufficient for usual science purposes. Hence, I'm using the VIS image of strong lenses because it has a higher resolution of $0.1^{\prime\prime}$, as compared to $0.3^{\prime\prime}$ of NISP. This ensures the arcs are clearly visible in the images.

I am using these Zernike polynomials to extract features from these images to train a neural network-based model to distinguish lenses from non-lenses. The idea is to decompose an image into different Zernike polynomials

$$
I = a_0^0 {\rm ZP}_0^0 + a^{-1}_1 {\rm ZP}^{-1}_1 + a^1_1 {\rm ZP}^1_1 + ...
$$

Some of these $a$s are expected to have higher values than the others, implying they store more information than the other moments. Hence, these can be used to discriminate between lenses and non-lenses and, by extension, used to identify the former by a few numbers, as opposed to thousands of numbers (the total pixels in an image). The dependence of strong lenses on the $q$-moments can be seen from the following figure:

<figure class="figure">
  <iframe class="paper" src="/assets/images/research/q_moment_picker.html" title="The dependence of Altieri's lens on individual Zernike moments" height="430" loading="lazy"></iframe>
  <figcaption>Left: magnitude of each Zernike moment. Right: Altieri's lens rebuilt from the chosen $q$-moments.</figcaption>
</figure>

Hopefully, these features will perform their job as well as the computationally complex models used these days. This idea has shown immense promise, but it is still under development. [Read my MSc thesis for more information.](https://dx.doi.org/10.14288/1.0457012)

## Spectroscopic follow-up of lenses {#follow-up}

I am also following up on strong lens candidates discovered by *Euclid*, using ground-based telescopes to determine their redshifts. I've secured time on the Gemini telescopes in the North (Hawaii) and South (Cerro Pachón) to observe lenses in both hemispheres. Redshifts are important for determining the actual distances to the central galaxy and the arcs, thus confirming the candidates and using them to map the dark matter in the lens. The idea is to use GMOS long-slit spectroscopy to find the relevant emission lines. 
