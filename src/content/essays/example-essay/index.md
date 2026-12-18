---
title: "Example essay: transmission past a side-coupled resonator"
date: 2026-12-17
tags: [example, coupled-mode theory]
draft: false
summary: "A placeholder essay showing a figure stored next to the text. Delete this folder when you write a real essay."
grownFrom: 2026-12-17-example-note
---

This example shows how an essay folder works. The text is in `index.md`.
The figure below is `fig-transmission.svg` in the same folder. It was made by
`make_figs.py`, which is also in the same folder.

## Steady state

Start from the coupled-mode equation

$$
\frac{da}{dt} = (i\omega_0 - \gamma)\,a + \sqrt{2\gamma_e}\, s_\text{in},
\qquad \gamma = \gamma_e + \gamma_i .
$$

Drive at frequency $\omega$, so $a$ and $s_\text{in}$ both vary as $e^{i\omega t}$.
Then $da/dt = i\omega a$, and solving for $a$ gives

$$
a = \frac{\sqrt{2\gamma_e}}{\gamma + i\Delta}\, s_\text{in},
\qquad \Delta = \omega - \omega_0 .
$$

Substituting into $s_\text{out} = -s_\text{in} + \sqrt{2\gamma_e}\,a$ gives the
transmission coefficient

$$
t(\Delta) = \frac{s_\text{out}}{s_\text{in}} = -1 + \frac{2\gamma_e}{\gamma + i\Delta}.
$$

On resonance $t(0) = (\gamma_e - \gamma_i)/(\gamma_e + \gamma_i)$, which is zero at
critical coupling, $\gamma_e = \gamma_i$.

![Power transmission for under-, critically and over-coupled resonators](./fig-transmission.svg)
