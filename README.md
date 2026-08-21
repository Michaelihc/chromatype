# Chromatype

[简体中文](README.zh-CN.md)

Chromatype turns images into colored character art directly in the browser. Every sampled pixel chooses a character by brightness and keeps the color of the source image.

## Features

- Drag, browse, or paste an image
- Adjustable column density, contrast, and saturation
- Classic, block, and binary brightness ramps, ordered from dim to bright
- Exact-pixel tofu mode using nearest-neighbor scaling and solid squares
- Custom dark-to-light character ramps
- Source and live character-art previews
- Light and dark themes
- English and Simplified Chinese interface
- Fully client-side; images never leave the browser

## Export formats

- PNG
- Plain text
- Unity TextMeshPro rich text
- SCP: Secret Laboratory LabAPI hint C# (`Player.SendHint`)
- SCP: Secret Laboratory EXILED hint C# (`Player.ShowHint`)

TMP and hint exports quantize neighboring colors and group runs into `<color>` tags to reduce output size. Tofu exports preserve the sampled RGB values without quantization. The generated markup also includes centered alignment, fixed character spacing, font size, and line-height tags. For in-game hints, lower the density to roughly 40–60 columns if the generated message is too large for your server setup.

## Run locally

No build step or dependencies are required.

```powershell
python -m http.server 4173
```

Then open `http://127.0.0.1:4173`.

## Notes for SCP:SL

The LabAPI target follows the official `Player.SendHint(string text, float duration)` wrapper. The EXILED target generates the equivalent `Player.ShowHint` call. Both use TextMeshPro-compatible rich text, but the final appearance depends on the glyphs available in the game's TMP font asset. Tofu mode uses one `■` per sampled pixel, square canvas cells, nearest-neighbor image scaling, and exact unadjusted source colors.
