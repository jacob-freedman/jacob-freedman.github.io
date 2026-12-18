"""Relight the relief portrait.

Turns the portrait's height map into a "light layer": a grey image in which
middle grey (128) means "no change", lighter means lit and darker means shadow.
Drawn over any surface with CSS `mix-blend-mode: hard-light`, the layer makes the
portrait look carved into that surface, whatever its colour.

Needs only numpy and opencv-python.

Examples (run from this folder):
    python relight.py                                  # both versions, light from the upper left
    python relight.py --azimuth 270 --elevation 60     # light from straight above (like the picture lamp)
    python relight.py --mode sunken --out my-layer.png

Light direction uses the same convention as the SVG feDistantLight in
GildFilter.astro: azimuth in degrees clockwise from "pointing right" on screen
(225 = from the upper left, 270 = from above), elevation in degrees above the
surface (90 = straight on).
"""
import argparse
import json
from pathlib import Path

import cv2
import numpy as np

HERE = Path(__file__).parent


def load():
    meta = json.loads((HERE / 'portrait.json').read_text())
    h16 = cv2.imread(str(HERE / 'portrait-height.png'), cv2.IMREAD_UNCHANGED).astype(np.float32)
    mask = cv2.imread(str(HERE / 'portrait-mask.png'), cv2.IMREAD_UNCHANGED)[..., 3].astype(np.float32) / 255  # alpha channel
    h = h16 / 65535 * meta['height_scale_px']
    return h, mask


def light_layer(h, mask, mode='raised', azimuth=225, elevation=50, relief=1.0,
                depth=0.25, shadow=0.6, occlusion=0.5, contrast=1.3):
    """Return (grey, alpha) float arrays in 0..1.

    mode       'raised' (bas-relief standing out of the surface, like a coin)
               or 'sunken' (cut into the surface: engraved)
    relief     how steep the modelled forms look (scales the shading)
    depth      physical height used for cast shadows, as a fraction of the height map
    shadow     strength of cast shadows, 0..1
    occlusion  darkening of creases and recesses, 0..1
    contrast   overall strength of the layer around middle grey
    """
    if mode == 'sunken':
        # forms carved below the surface: the highest point of the face is flush
        # with the surface and everything else is cut down from there
        z = 0.45 * np.where(mask > 0.02, h - h.max(), 0.0) * mask
    else:
        z = h
    a, e = np.deg2rad(azimuth), np.deg2rad(elevation)
    L = np.array([np.cos(a) * np.cos(e), np.sin(a) * np.cos(e), np.sin(e)])

    # surface normals and direct light
    zs = cv2.GaussianBlur(z * relief, (0, 0), 0.7)
    gy, gx = np.gradient(zs)
    # bas-relief compression: very steep slopes are flattened so edges do not go black
    g = np.hypot(gx, gy)
    k = np.where(g > 1.2, 1.2 * (g / 1.2) ** 0.5 / np.maximum(g, 1e-6), 1.0)
    gx, gy = gx * k, gy * k
    n = np.dstack([-gx, -gy, np.ones_like(zs)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    direct = np.clip(n @ L, 0, None) / L[2]            # flat surface = 1

    # cast shadows: walk from each pixel toward the light and see if the relief
    # rises above the ray
    zp = (z * depth).astype(np.float32)
    dx, dy = L[0], L[1]
    norm = np.hypot(dx, dy)
    lit = np.ones_like(z)
    if norm > 1e-3:
        dx, dy = dx / norm, dy / norm
        rise = np.tan(e)
        H, W = z.shape
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        excess = np.zeros_like(z)
        steps = int(min(400, (np.abs(zp).max() + 1) / max(rise, 0.05)))
        for t in range(1, steps + 1, 2):
            src = cv2.remap(zp, (xx + t * dx).astype(np.float32), (yy + t * dy).astype(np.float32),
                            cv2.INTER_LINEAR, borderValue=0)
            excess = np.maximum(excess, src - (zp + t * rise))
        lit = 1 - shadow * np.clip(excess / 3.0, 0, 1)
        lit = cv2.GaussianBlur(lit, (0, 0), 1.5)

    # ambient occlusion: creases and the floor of cuts receive less light
    # (measured on the carved forms themselves, so the outline cut of the sunken
    # version is not darkened all the way round)
    blur = cv2.GaussianBlur(h, (0, 0), 8)
    ao = 1 - occlusion * np.clip((blur - h) / (0.25 * (h.max() + 1e-6)), 0, 1) * (mask > 0.5)

    v = 0.5 * direct * lit * ao
    v = np.clip(0.5 + contrast * (v - 0.5), 0, 1)

    # where the layer does anything: the portrait plus the shadow it casts
    active = np.maximum(mask, (np.abs(v - 0.5) > 0.004).astype(np.float32))
    alpha = np.clip(cv2.GaussianBlur(cv2.dilate(active, np.ones((9, 9), np.uint8)), (0, 0), 3) * 1.5, 0, 1)
    v = v * alpha + 0.5 * (1 - alpha)
    return v, alpha


def save_layer(path, v, alpha):
    g = np.round(v * 255).astype(np.uint8)
    rgba = np.dstack([g, g, g, np.round(alpha * 255).astype(np.uint8)])
    cv2.imwrite(str(path), cv2.cvtColor(rgba, cv2.COLOR_RGBA2BGRA))


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('--mode', choices=['raised', 'sunken', 'both'], default='both')
    p.add_argument('--azimuth', type=float, default=225)
    p.add_argument('--elevation', type=float, default=50)
    p.add_argument('--relief', type=float, default=1.0)
    p.add_argument('--depth', type=float, default=0.25)
    p.add_argument('--shadow', type=float, default=0.6)
    p.add_argument('--occlusion', type=float, default=0.5)
    p.add_argument('--contrast', type=float, default=1.3)
    p.add_argument('--out', default=None, help='output file (only with a single --mode)')
    args = p.parse_args()
    h, mask = load()
    modes = ['raised', 'sunken'] if args.mode == 'both' else [args.mode]
    for mode in modes:
        v, alpha = light_layer(h, mask, mode, args.azimuth, args.elevation, args.relief,
                               args.depth, args.shadow, args.occlusion, args.contrast)
        out = Path(args.out) if (args.out and len(modes) == 1) else HERE / f'portrait-relief-{mode}.png'
        save_layer(out, v, alpha)
        print('wrote', out)
