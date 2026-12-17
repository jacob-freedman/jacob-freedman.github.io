---
title: "Example note: math and front matter"
date: 2026-12-17
tags: [example]
draft: true
summary: "A placeholder note showing the front matter and math syntax. Delete it when you write a real one."
---

This is an example note. It is marked `draft: true`, so it appears in local
preview (`npm run dev`) and does not appear on the public site.

Inline math works as in LaTeX: the cavity amplitude obeys
$\dot a = (i\omega_0 - \gamma) a + \sqrt{2\gamma_e}\, s_\text{in}$ with
$\gamma = \gamma_e + \gamma_i$.

Display math uses double dollar signs on their own lines:

$$
s_\text{out} = -s_\text{in} + \sqrt{2\gamma_e}\, a .
$$

The essay [Example essay](/essays/example-essay) names this note in its
`grownFrom` field, so the essay page links back here.
