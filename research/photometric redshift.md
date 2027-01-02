---
layout: default
title: Photometric redshifts
permalink: /research/photometric-redshifts/
math: true
---

[Research](/research/)

# Photometric redshifts

I worked on this project with [Prof. Douglas Scott](https://phas.ubc.ca/users/douglas-scott) over a period of 12 weeks as a [MITACS Globalink Research Intern](https://www.mitacs.ca/our-programs/globalink-research-internship/) to obtain photometric redshifts of galaxies from their broadband photometry.

## Introduction
<figure class="figure right">
  <video src="/assets/images/research/redshift.mp4" autoplay loop muted playsinline></video>
  <figcaption>Light from a distant galaxy stretches as the Universe expands. (Credit: NASA/JPL-Caltech/R. Hurt (Caltech-IPAC))</figcaption>
</figure>

Edwin Hubble's discovery of an expanding Universe led to the concept of the cosmological redshift. Every electromagnetic wave (a broader or more physically meaningful term for *light*) has a specific wavelength. It can be stretched or squished, depending on the relative motion of the source as compared to the observer. In an expanding Universe, every object is moving away from each other, causing the light from distant galaxies to have a stretched wavelength. The increase in wavelength is also called **redshifting**, i.e., moving towards the red end of the spectrum.

Hubble's linear relationship between the receding velocity of galaxies and their radial distance makes *redshift* a powerful proxy for that distance. Since redshift is a direct observable, it has become a standard way to express cosmological distances to galaxies, quasars, etc. The redshift *z* is defined in terms of observed wavelength, $\lambda_{\rm observed}$ and actual intrinsic wavelength, $\lambda_{\rm emitted}$ of the light from the source galaxy as a ratio between the two.

$$
1+z = \frac{\lambda_{\rm observed}}{\lambda_{\rm emitted}}
$$

It ranges between $0$ and $\infty$. Time and distance are intertwined on cosmological scales: the farther an object is in space, the more the light has travelled from it to reach us, and thus, the further back in time it is. Thus, $z=0$ refers to the present time, and $z=\infty$ refers to the Big Bang.
### Spectroscopic redshift

<figure class="figure left">
  <img class="paper" src="/assets/images/research/spec_z.png" alt=" Comparison of spectra of Vega at different redshifts.">
  <figcaption>The spectrum of the star Vega ($\alpha$-Lyr) at three different redshifts. (Credit: ogrisel.github.io)</figcaption>
</figure>

A single source emits light across a range of wavelengths, producing what is known as a **spectrum**. A plot of the intensity of this light against its wavelength ($\lambda$) reveals an astonishing amount of information about the source. It would be hard to overstate how informative a tool it is in astronomy.

A spectrum has several important features. The first is the **continuum**, which describes the underlying, smoothly varying intensity of light across wavelengths. Superimposed on this continuum are two other important features: **absorption lines** and **emission lines**. The former appear as dips in the continuum, where light at certain wavelengths is diminished, while the latter appear as peaks, where light at particular wavelengths is enhanced.

<div style="clear: both"></div>

<figure class="figure right">
  <img src="/assets/images/research/galactic_redshift.png" alt=" 2d spectrum of a galaxy at different redshift">
  <figcaption>Comparison of galactic spectra at different redshifts. (Credit: UIowa Physics and Astronomy)</figcaption>
</figure>

These spectral lines are a direct window into the atomic and molecular composition, as well as the physical conditions, of the source. Atoms and molecules can occupy only certain discrete energy levels. When an atom or molecule absorbs a photon with precisely the right energy, it transitions to a higher energy state. Conversely, when it transitions to a lower energy state, it can release the excess energy as a photon. The energy difference between the two states determines the wavelength of this emitted or absorbed light. Since every atom and molecule has its own characteristic set of energy levels, these transitions produce a distinctive pattern of spectral lines. By identifying these patterns, astronomers can determine what a source is made of and learn about the physical processes taking place within it.

The absolute wavelengths of absorption and emission features of molecules are well known. So the observed position (wavelength) of these features can be used to determine the cosmological redshift of the source. Since it is obtained from a spectrum, it is also called the **spectroscopic redshift** of the source. It is considered the absolute ground-truth redshift of that specific source.

## Photometric redshift

Obtaining the spectra is an expensive task. The telescope needs to be pointed at the source for a long time to do so. It thus becomes infeasible and cost-inefficient to obtain spectroscopic redshifts, so we seek cost-effective alternatives. The idea is to estimate *z* using the brightness of the source in a few broadband filters. It has historically been done using multiple different methods:

- Direct Shift Measurement by [Baum(1962)](https://ui.adsabs.harvard.edu/abs/1962IAUS...15..390B/abstract)
- Color-Color Diagrams by [Koo(1985)](https://doi.org/10.1086/113748)
- Template Fitting by [Loh & Spillar (1986)](https://doi.org/10.1086/164062)
- Machine Learning

[You can read about these methods in detail here](https://ned.ipac.caltech.edu/level5/Glossary/Essay_photredshifts.html). Machine learning is a new approach for training a model using a few broadband photometry measurements to obtain their *photometric* redshifts. This research uses neural networks for the same.

### Multitask network

Deep neural networks have become increasingly prevalent across a wide range of fields, from image classification and pattern recognition to data mining and predictive modelling. Astronomy is no exception, with neural networks finding applications in everything from identifying galaxies to estimating their physical properties.

A conventional neural network typically consists of an input layer, several hidden layers and an output layer, each containing multiple interconnected nodes (or neurons). Information flows through these layers, with the network learning to identify patterns and relationships in the input data. In our work, we employ a specialised architecture known as a **multitask neural network**. Unlike a conventional network with a single output, a multitask network is designed to predict multiple quantities simultaneously, using two or more output branches that share the same underlying layers.

Our network takes broadband photometric data as its input and produces two outputs: the photometric redshift, which is our primary quantity of interest, and the corresponding narrowband photometric data. By training the network to learn both outputs simultaneously, we encourage it to capture features in the input data that are useful for more than one task. We find that this approach performs better than a conventional deep neural network trained solely to predict photometric redshifts.

<figure class="figure">
  <img class="paper" src="/assets/images/research/MTL network (1).png" alt=" Layout of our multitask neural network">
  <figcaption>Multitask neural network used in this research</figcaption>
</figure>

[Read my MITACS research report for more details (PDF).](/assets/MITACS_Project_Report__DL_in_Photometry (2).pdf){:target="_blank"}
