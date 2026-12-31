---
layout: default
title: Dark energy
permalink: /research/dark-energy/
math: true
---

[Research](/research/)

# Dark energy

I worked on this research project for my Integrated MTech degree in Data Science, using Type Ia supernovae data to fit for dynamical dark energy models and compare the results with the standard $\Lambda$CDM.

## Introduction

<figure class="figure right">
  <img class="paper" src="/assets/images/research/hubble.jpg" alt="The Hubble diagram">
  <figcaption>Edwin Hubble's plot showing the expansion of the Universe. (Credit: Hubble, E.P.[1929])</figcaption>
</figure>
[Albert Einstein](https://en.wikipedia.org/wiki/Albert_Einstein) published his [General Theory of Relativity](https://en.wikipedia.org/wiki/General_relativity) in 1914 to explain gravity using his field equations. He introduced a parameter $\Lambda$ to account for a static Universe in 1917. It was referred to as the 'cosmological constant'. [Edwin Hubble](https://en.wikipedia.org/wiki/Edwin_Hubble) pointed his 100-inch Hooker telescope to measure distances to multiple galaxies between 1924 and 1928. When he plotted his results against [Humason's](https://en.wikipedia.org/wiki/Milton_L._Humason) speed data, he found a startling pattern: the farther a galaxy was, the faster it was receding! Thus, the Universe wasn't static, leading Einstein to discard his cosmological constant, calling it his *greatest blunder*. A linearly expanding Universe didn't need any extra term for consistency.

<div style="clear: both"></div>

<figure class="figure left">
  <img src="/assets/images/research/Universe_Pie_Chart.jpeg" alt="Constituents of our Universe">
  <figcaption>Constituents of our Universe. (Credit: NASA)</figcaption>
</figure>
In 1998, two teams of astrophysicists, [the Supernova Cosmology Project](https://en.wikipedia.org/wiki/Supernova_Cosmology_Project) and [the High-Z Supernova Search Team](https://en.wikipedia.org/wiki/High-Z_Supernova_Search_Team), carried out measurements on distant supernovae, which showed that the speed of galaxies' recession in relation to the Milky Way increases over time. It showed that the expansion of the Universe isn't just constant, but increasing with time. This accelerated expansion of the Universe needs an agent, coined as **dark energy** by the American theoretical cosmologist, [Michael Turner](https://en.wikipedia.org/wiki/Michael_S._Turner). The simplest candidate for the same was Einstein's discarded brainchild, $\Lambda$. Further observations of the cosmic microwave background (CMB) revealed that our Universe consists of $68\%$ dark energy, $27\%$ another mysterious substance, dark matter, and only $5\%$ visible matter, i.e., the stuff we see. This led to the standard model of cosmology: $\Lambda$CDM, i.e., a Universe consisting primarily of $\Lambda$ and cold dark matter.

<figure class="figure">
  <img src="/assets/images/research/accelerated expansion.jpg" alt="The expansion history of our Universe">
  <figcaption>The expansion history of our Universe. (Credit: NASA/WMAP Science Team)</figcaption>
</figure>

## Hubble Tension

<figure class="figure right">
  <img class="paper" src="/assets/images/research/hubble_tension_plot.png" alt="The Hubble Tension">
  <figcaption>Probability distribution of $H_0$ depicting Hubble tension.</figcaption>
</figure>
The Hubble constant refers to the present-day expansion rate of our Universe. The value of the Hubble constant, $H_0$, cannot be measured directly, but is derived from a combination of astronomical observations and model-dependent assumptions. Two major approaches to do the same are using late-time measurements, e.g., supernovae, and early-time measurements, i.e., the CMB. It has consistently been observed that the values of $H_0$ estimated by the two methods do not agree. This is referred to as the Hubble tension and is one of the biggest reasons hinting at a departure from constant dark energy to a time-varying one.

## Dark energy models

This research tests different dark energy models to verify if the dynamical ones fit better than the standard model

| **Model** | **Evolution** | **Source** |
|-----------|---------------|------------|
| $\Lambda$CDM | $w(z)=-1$ | [doi:10.1086/162425](https://doi.org/10.1086/162425)|
| $w$CDM | $w(z)=w_0$ | [doi:10.1038/377600a0](https://doi.org/10.1038/377600a0)|
| CPL | $w(z)=w_0+w_a\frac{z}{1+z}$ | [doi:10.1103/PhysRevLett.90.091301](https://doi.org/10.1103/PhysRevLett.90.091301) |
| GCG | $w(z)=-\frac{w_0}{w_0 + (1-w_0)(1+z)^{3(1+w_a)}}$ | [doi:10.1103/PhysRevD.66.043507](https://doi.org/10.1103/PhysRevD.66.043507) |
| BA | $w(z) = w_0 + w_a\frac{z(1+z)}{1+z^2}$ | [doi:10.1016/j.physletb.2008.08.012](https://doi.org/10.1016/j.physletb.2008.08.012) |
| JBP | $w(z) = w_0 + w_a\frac{z}{(1+z)^2}$ | [doi:10.1111/j.1745-3933.2005.08577.x](https://doi.org/10.1111/j.1745-3933.2005.08577.x) |
| 7CPL | $w(z) = w_0 + w_a \left(\frac{z}{1+z}\right)^7$ | [doi:10.1103/PhysRevD.97.043524](https://doi.org/10.1103/PhysRevD.97.043524) |
{:.table}

In the above table, $w_0$ and $w_a$ refer to the parameters that are fitted with the data, and $z$ refers to the cosmological redshift defined in terms of the scale factor, $a$, as

$$
1+z = \frac{a_0}{a(t)} 
$$

Redshift is thus used as an alias for time. It's used more commonly in astronomical calculations because it is a directly observable quantity. It can be inferred from shifts in the spectrum of light from a particular galaxy, etc.

## Bayesian evidence
Bayes theorem, given by Thomas Bayes, gives a mathematical rule for inverting conditional probabilities, allowing the probability of a cause to be found given its effect. It is widely used to calculate the posterior probability,

$$
p(\theta \mid D) = \frac{\mathcal{L}(D \mid \theta) \, \pi(\theta)}{\int \mathcal{L}(D \mid \theta) \, \pi(\theta) \, d\theta}
$$

- $p(\theta \mid D)$ refers to the probability of a model, given data, also called the posterior,
- $\mathcal{L}(D \mid \theta)$ refers to the probability of the data, given a particular model, also called the likelihood,
- $\pi(\theta)$ refers to the probability of the model, also called the prior.

The denominator of Bayes theorem is an extremely important quantity in data analytics. It is called **Bayesian Evidence**. This evidence is used to compare different models. A model with more number of parameters will naturally provide a better fit. However, due to the presence of the prior term, it prioritises a simpler model over a more complex one.

[Read my MTech thesis for more details (PDF).](/assets/Final_DDP_Report.pdf){:target="_blank"}
