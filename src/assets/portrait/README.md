# Relief portrait

Jake's portrait in the style of a coin or medal portrait: a sculpted low relief
of his head and shoulders, with a curved bust truncation. It is made to appear
carved into the slate plaque, but it works on any surface.

To place it, use the component `src/components/ReliefPortrait.astro`:

```astro
import ReliefPortrait from '../components/ReliefPortrait.astro';

<ReliefPortrait />                                    <!-- raised relief in the plaque's own material -->
<ReliefPortrait mode="sunken" />                      <!-- cut into the surface instead -->
<ReliefPortrait fill="var(--plaque-rule-color)" />    <!-- gilded: filled with a colour (here the plaque's gold) -->
```

It fills the width of its container and keeps its aspect ratio (938 x 1348,
about 0.70 : 1). Size and position it from the outside with a wrapper, a class
or `style`. Any design values belong in `src/styles/global.css` as variables,
like the rest of the site.

## How it works (read before changing the plaque)

`portrait-relief-*.png` are **light layers**, not pictures. Each is grey: 50%
grey means "leave the surface as it is", lighter means "this part is lit" and
darker means "this part is in shadow". The component draws the layer with
`mix-blend-mode: hard-light`, so it lights and shades whatever is painted behind
it. The relief therefore always has the plaque's colour, and follows it if
`--plaque-background` changes.

Requirements for the blend:
- The plaque's background must be painted on an ancestor of the portrait (it is:
  `.plaque` has `background: var(--plaque-background)`).
- Nothing between the portrait and the plaque may create its own stacking
  context: no `opacity` below 1, `transform`, `filter`, `isolation: isolate`,
  `will-change`, or `position` together with `z-index`. Any of these makes the
  layer blend with a transparent backdrop, and it then looks like a grey
  rectangle-shaped picture instead of carving.
- On a very dark plaque the shadows go nearly black and the highlights go to a
  light grey. On a mid-tone surface the effect is gentler.

## Files

| File | What it is |
|---|---|
| `portrait-relief-raised.png` | Light layer, relief standing out of the surface (default). |
| `portrait-relief-sunken.png` | Light layer, relief cut into the surface. |
| `portrait-mask.png` | White with the portrait's silhouette in the alpha channel. Used to fill the portrait with a colour (`fill` prop). |
| `portrait-height.png` | 16-bit height map of the relief (0 = surface). The source for the light layers. |
| `portrait.json` | Size and the height scale of `portrait-height.png`. |
| `relight.py` | Regenerates the light layers from the height map. |

## Changing the lighting

The layers are lit from the upper left (azimuth 225, elevation 50), the same as
the gilded letter frames in `GildFilter.astro`. To match a different light, for
example the picture lamp directly above the plaque, regenerate them. This needs
Python with numpy and opencv-python:

```
cd src/assets/portrait
python relight.py --azimuth 270 --elevation 60
```

Other options: `--relief` (how steep the forms look), `--shadow` (cast-shadow
strength), `--occlusion` (darkening of creases), `--contrast` (overall
strength), `--mode raised|sunken|both`. Run `python relight.py --help`.

## Origin

Made from a photo of Jake (a party, Dec 2026) with the Depth Anything V2
monocular depth model for the broad forms, plus edge-preserving detail from the
photo for the eyes, beard, hair and tie. The source photo and the model are not
in the repo. Ask Jake if the portrait needs to be remade from a different photo.
