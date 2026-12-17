"""Regenerate the figures for this essay.

Run from this folder:  python make_figs.py
Writes fig-transmission.svg next to index.md.
"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

HERE = Path(__file__).parent

gamma_i = 1.0
detuning = np.linspace(-6, 6, 1201)  # Delta / gamma_i

fig, ax = plt.subplots(figsize=(5, 3.2))
for gamma_e, label in [(0.4, "under-coupled"), (1.0, "critical"), (2.5, "over-coupled")]:
    gamma = gamma_e + gamma_i
    t = -1 + 2 * gamma_e / (gamma + 1j * detuning)
    ax.plot(detuning, np.abs(t) ** 2, label=rf"{label}, $\gamma_e/\gamma_i = {gamma_e:g}$")

ax.set_xlabel(r"Detuning $\Delta/\gamma_i$")
ax.set_ylabel(r"$|t|^2$")
ax.set_ylim(-0.02, 1.05)
ax.legend(frameon=False, fontsize=8)
fig.tight_layout()
fig.savefig(HERE / "fig-transmission.svg")
