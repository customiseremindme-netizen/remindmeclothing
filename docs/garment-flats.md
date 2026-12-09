# Garment technical flats

The ten drawings in `public/flats/` are tech-pack style front views: black line
art, traced to SVG, and coloured by the site theme through a CSS mask.

How they were made:

1. Generated as black-on-white line art with GPT Image 2.6 (Higgsfield, 1024 × 1024, quality *high*), using the shared prompt below plus one garment block.
2. Made perfectly symmetrical by mirroring the left half, then centred so the drawing's longer side fills 900 of 1000 units.
3. Traced to SVG (potrace, lines thickened slightly so seams stay legible at card size).

## Replacing or adding a drawing

1. Generate with the shared prompt and the garment's block. Check the result: front view only, symmetrical, no text, no shading, nothing touching the edges.
2. Trace it (Illustrator Image Trace: Black and White, Threshold 128, Paths 75, Corners 75, Noise 10, Ignore White on, then Expand).
3. Export an SVG with a **1000 × 1000** artboard: drawing centred, about 50 units clear on every side, black fill, transparent background.
4. Save it as `public/flats/<shape>.svg`, keeping the file name: `tee`, `oversized`, `polo`, `hoodie`, `sweatshirt`, `romper`, `kidsTee`, `joggers`, `jersey`, `tank`.
   A new garment type also needs its own entry in `src/data/guides.ts` and its name added to the `GarmentShape` type.

The numbered markers in `src/components/diagrams/TeeAnatomy.tsx` and the brand overlay in
`src/components/sections/BrandingSupport.tsx` use coordinates on `tee.svg` and `oversized.svg`.
Re-check them if either of those two drawings changes.

## Shared prompt

Replace `[GARMENT]` with the garment name and `[SHAPE AND DETAILS]` with its block below.

```text
Technical fashion flat sketch (tech-pack CAD flat) of [GARMENT], FRONT VIEW ONLY, laid perfectly flat and drawn straight-on with no perspective, perfectly mirror-symmetrical about a vertical centre line.

STYLE: pure solid black #000000 line art on pure solid white #FFFFFF, monochrome only. Clean vector-clean contour lines with hard razor-crisp edges; every line fully opaque solid black. Line weights: bold continuous outer silhouette about 6 px wide; interior seam lines about 3 px wide; topstitching drawn as short evenly spaced dashes about 3 px wide, running parallel to its seam about 10 px inside the edge. White gaps between any two parallel lines at least 8 px wide so nothing clogs when traced. Medium-low detail: construction lines only.

[SHAPE AND DETAILS]

COMPOSITION: the single garment alone, centred, its larger dimension filling about 80% of the canvas, equal empty white margins of at least 8% on every side, nothing touching the edges. Plain fabric: no texture, no wrinkles, no folds, no shading, no shadow. No body, mannequin, hanger or hands. No text of any kind.

Square 1:1 canvas, 1024 x 1024 px, ultra sharp, print-grade linework, high contrast.

NEGATIVE PROMPT — avoid entirely: hatching, cross-hatching, stippling, shading, shadow, grey, greyscale, faded lines, gradient, blur, anti-aliased fading, coloured background, photorealistic, 3D render, perspective, raster texture, fabric texture, noise, soft edges, feathered lines, pixelated, compression artefacts, grey halo, washed out, wrinkles, folds, mannequin, body, hanger, hands, back view, side view, second garment, asymmetry, enclosing border box, frame, text, letters, numbers, measurements, arrows, callouts, logo, watermark.
```

## Garment blocks

### tee — a regular-fit short-sleeve crew-neck T-shirt

```text
GARMENT SHAPE: straight regular-fit body slightly longer than it is wide; gently sloping shoulders; 2 short set-in sleeves angled down and outward at about 40 degrees from horizontal, ending above the elbow, each sleeve opening cut square across the sleeve; straight bottom hem; straight side seams from underarm to hem.

DETAILS (exact counts):
- 1 crew-neck rib collar on the front neckline: a band of 2 parallel curved lines about 22 px apart
- 1 row of dashed topstitching just below the collar band
- the inside back neck visible above the front collar: 1 curved back-neck edge line and 1 small blank woven neck label at centre back, a plain rectangle about 40 x 22 px with nothing written on it
- 2 shoulder seams, each a short straight line from the collar edge to the shoulder point
- 2 armhole seams, each a smooth curve from the shoulder point down to the underarm
- 2 sleeve hems, each with 1 row of dashed topstitching parallel to the sleeve opening
- 1 bottom hem with 1 row of dashed topstitching parallel to the hem
- 0 pockets, 0 buttons, 0 zips, 0 prints, 0 logos
```

### oversized — an oversized boxy drop-shoulder streetwear T-shirt

```text
GARMENT SHAPE: wide boxy body almost as wide as it is long; nearly horizontal shoulder line; shoulder seams dropped well below the natural shoulder so each sleeve starts low on the upper arm; 2 wide short sleeves, longer than a regular T-shirt and reaching the elbow, angled down and outward at about 25 degrees from horizontal, each sleeve opening cut square across the sleeve; straight bottom hem; straight side seams.

DETAILS (exact counts):
- 1 wide crew-neck rib collar on the front neckline: a band of 2 parallel curved lines about 30 px apart
- 1 row of dashed topstitching just below the collar band
- the inside back neck visible above the front collar: 1 curved back-neck edge line and 1 small blank woven neck label at centre back, a plain rectangle about 40 x 22 px with nothing written on it
- 2 shoulder lines, each a straight line from the collar edge out to the dropped shoulder point
- 2 dropped armhole seams, each a near-vertical gently curved line on the upper arm from the shoulder point down to the underarm
- 2 sleeve hems, each with 1 row of dashed topstitching parallel to the sleeve opening
- 1 bottom hem with 1 row of dashed topstitching parallel to the hem
- 0 pockets, 0 buttons, 0 zips, 0 prints, 0 logos
```

### polo — a short-sleeve pique polo shirt

```text
GARMENT SHAPE: regular straight body slightly longer than it is wide; gently sloping shoulders; 2 short set-in sleeves angled down and outward at about 40 degrees from horizontal, ending above the elbow; straight bottom hem; straight side seams.

DETAILS (exact counts):
- 1 flat-knit polo collar lying flat around the neck, with 2 pointed collar tips meeting at the top of the placket; draw the collar's outer edge and its collar-stand line
- the inside back neck visible behind the collar as 1 curved line
- 1 centre-front button placket about 150 px long: a narrow vertical rectangle with a square bottom end, with 1 row of dashed topstitching around it
- 2 buttons on the placket, one above the other, each a small plain circle about 16 px across
- 2 shoulder seams, each a short straight line from the collar to the shoulder point
- 2 armhole seams, each a smooth curve from the shoulder point down to the underarm
- 2 flat-knit sleeve bands, each a band of 2 parallel lines about 22 px apart across the sleeve opening
- 1 bottom hem with 1 row of dashed topstitching parallel to the hem
- 2 side vents, each a short vertical slit about 40 px tall at the bottom of a side seam
- 0 pockets, 0 zips, 0 prints, 0 logos
```

Add to the negative line: `chest pocket, embroidered logo`.

### hoodie — a pullover hooded sweatshirt (hoodie)

```text
GARMENT SHAPE: regular pullover body; gently sloping shoulders; 2 long set-in sleeves hanging down and slightly outward close to the body, ending in rib cuffs; rib waistband at the hem; 1 hood shown standing up as when worn, its rounded outline rising above the shoulders, the hood opening framing the neck with its 2 front edges crossing over at the centre-front neckline.

DETAILS (exact counts):
- 1 hood with its opening edged by a facing band of 2 parallel lines
- 2 small round metal eyelets on the hood opening, one each side of centre front, each a small circle about 14 px across
- 2 flat drawcords hanging straight down from the eyelets to mid-chest, each ending in 1 small aglet tip
- 1 kangaroo pouch pocket on the lower front: a wide trapezoid with 2 slanted side hand openings, each opening edged with 1 row of dashed topstitching
- 2 shoulder seams
- 2 armhole seams, each a smooth curve from the shoulder point down to the underarm
- 2 rib cuffs, each a band of 2 parallel lines about 40 px apart
- 1 rib waistband, a band of 2 parallel lines about 50 px apart
- 0 zips, 0 prints, 0 logos
```

Add to the negative line: `head, face, zip`.

### sweatshirt — a crew-neck fleece sweatshirt

```text
GARMENT SHAPE: regular relaxed body; gently sloping shoulders; 2 long set-in sleeves hanging down and slightly outward close to the body, ending in rib cuffs; rib waistband at the hem.

DETAILS (exact counts):
- 1 crew-neck rib collar on the front neckline: a band of 2 parallel curved lines about 26 px apart
- the inside back neck visible above the front collar as 1 curved line
- 1 small V-shaped rib insert just below the centre-front collar, outlined by 2 lines forming a V about 50 px tall
- 2 shoulder seams, each a short straight line from the collar to the shoulder point
- 2 armhole seams, each a smooth curve from the shoulder point down to the underarm
- 2 rib cuffs, each a band of 2 parallel lines about 40 px apart
- 1 rib waistband, a band of 2 parallel lines about 50 px apart
- 0 pockets, 0 hood, 0 zips, 0 prints, 0 logos
```

Add to the negative line: `hood, pocket`.

### romper — a baby short-sleeve bodysuit (onesie)

```text
GARMENT SHAPE: small soft body with rounded shoulders; 2 short set-in sleeves angled down and outward at about 30 degrees from horizontal; the body narrows towards the bottom into a short crotch flap, with 2 leg openings curving up on each side like a swimsuit.

DETAILS (exact counts):
- 1 envelope (lap) shoulder neckline: at each shoulder the front and back layers overlap, shown as 1 short curved overlap line on each shoulder (2 in total)
- 1 neck binding: a band of 2 parallel curved lines about 16 px apart around the front neckline
- 2 sleeve hems, each with 1 row of dashed topstitching parallel to the sleeve opening
- 2 leg openings, each edged with a band of 2 parallel curved lines about 16 px apart
- 1 crotch flap with 3 snap fasteners in a horizontal row, each a small plain circle about 16 px across
- 0 pockets, 0 buttons other than the 3 snaps, 0 prints, 0 logos
```

Add to the negative line: `baby, legs on the garment, footed sleepsuit, long sleeves`.

### kidsTee — a children's two-piece summer set

This one shows two pieces, so its composition line differs: "the 2 pieces alone, stacked vertically with a clear white gap of about 40 px between them, the T-shirt slightly wider than the shorts, together filling about 84% of the canvas height". Replace `second garment` in the negative line with `third garment, overlapping pieces, child`.

```text
GARMENT SHAPES: T-shirt in kids proportions, a short slightly boxy body, gently sloping shoulders, 2 short set-in sleeves angled down and outward at about 40 degrees from horizontal, straight hem. Shorts with a straight elastic waistband, straight wide legs ending above the knee and a short crotch.

DETAILS (exact counts):
T-shirt:
- 1 crew-neck rib collar: a band of 2 parallel curved lines about 20 px apart
- the inside back neck visible above the front collar as 1 curved line
- 2 shoulder seams and 2 armhole seams
- 2 sleeve hems, each with 1 row of dashed topstitching
- 1 bottom hem with 1 row of dashed topstitching
Shorts:
- 1 elastic waistband: a band of 2 parallel horizontal lines about 30 px apart
- 1 drawcord: 2 short cord ends hanging from the centre front of the waistband, each ending in 1 small aglet tip
- 1 centre-front rise seam from the waistband down to the crotch
- 2 leg hems, each with 1 row of dashed topstitching
- 0 pockets, 0 prints, 0 logos on either piece
```

### joggers — jogger track pants

```text
GARMENT SHAPE: relaxed through the hip and thigh, tapering gradually to narrow ankles; 2 legs joined at a centre crotch about one third of the way down; straight elasticated waist.

DETAILS (exact counts):
- 1 wide elasticated waistband: a band of 2 parallel horizontal lines about 45 px apart, with 1 row of dashed topstitching along its middle
- 1 drawcord: 2 small round eyelets at the centre front of the waistband, with 2 cord ends hanging down about 90 px, each ending in 1 small aglet tip
- 2 slanted front side pockets: each pocket opening a single diagonal line from the waistband down to the side seam, with 1 row of dashed topstitching beside it
- 1 centre-front rise seam from the waistband down to the crotch
- 2 rib ankle cuffs, each a band of 2 parallel lines about 40 px apart
- 0 back pockets visible, 0 zips, 0 fly, 0 prints, 0 logos
```

Add to the negative line: `gathers, feet, shoes, jeans, fly zip, belt loops`.

### jersey — a short-sleeve raglan sports jersey with a V-neck

```text
GARMENT SHAPE: athletic regular-fit body slightly longer than it is wide; 2 raglan short sleeves angled down and outward at about 40 degrees from horizontal, ending above the elbow; straight bottom hem; there is no shoulder seam, each sleeve runs in one piece up to the neckline.

DETAILS (exact counts):
- 1 V-neck rib collar: a band of 2 parallel lines about 22 px apart meeting in a neat mitred point at the centre front
- the inside back neck visible above the collar as 1 curved line
- 2 raglan seams, each a straight diagonal line running from the neckline down to the underarm
- 2 side panels, each outlined by 1 gently curved line running from the underarm down to the bottom hem, set slightly in from the side edge
- 2 sleeve hems, each with 1 row of dashed topstitching parallel to the sleeve opening
- 1 bottom hem with 1 row of dashed topstitching parallel to the hem
- 0 numbers, 0 letters, 0 prints, 0 logos
```

Add to the negative line: `shoulder seam, crew neck`.

### tank — a sleeveless tank top (singlet)

```text
GARMENT SHAPE: straight body slightly longer than it is wide; narrow shoulder straps about 80 px wide; deep scooped armholes cut down to about one third of the body length; straight bottom hem; straight side seams.

DETAILS (exact counts):
- 1 scoop neckline with a binding: a band of 2 parallel curved lines about 18 px apart
- the inside back neck visible above the front neckline as 1 curved line
- 2 armhole bindings, each a band of 2 parallel curved lines about 18 px apart
- 2 shoulder seams, each a short straight line across a strap
- 1 bottom hem with 1 row of dashed topstitching parallel to the hem
- 0 sleeves, 0 pockets, 0 prints, 0 logos
```

Add to the negative line: `sleeves, racer back`.
