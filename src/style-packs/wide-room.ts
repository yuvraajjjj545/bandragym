import type { SitePack } from "./types";

export const wideRoom: SitePack = {
  "label": "Wide Room",
  "previewColor": "#263a2e",
  "colors": [
    "#263a2e",
    "#f4eee4",
    "#f4c4a6",
    "#cdd8c1"
  ],
  "colorTokens": {
    "primary": "#263a2e",
    "primaryForeground": "#f4eee4",
    "background": "#f4eee4",
    "foreground": "#263a2e",
    "secondary": "#cdd8c1",
    "secondaryForeground": "#263a2e",
    "accent": "#e78b62",
    "accentForeground": "#263a2e",
    "muted": "#ebe3d6",
    "mutedForeground": "color-mix(in srgb, #263a2e 65%, transparent)",
    "card": "#f4eee4",
    "cardForeground": "#263a2e",
    "popover": "#f4eee4",
    "popoverForeground": "#263a2e",
    "destructive": "oklch(0.577 0.245 27.325)",
    "destructiveForeground": "#f4eee4",
    "border": "color-mix(in srgb, #263a2e 22%, transparent)",
    "input": "color-mix(in srgb, #263a2e 30%, transparent)",
    "ring": "#263a2e"
  },
  "font": {
    "heading": { "family": "Coconat", "url": null },
    "body": { "family": "Apfel Grotezk", "url": null }
  },
  "typeset": {
    "name": "coconat-apfel-grotezk",
    "category": "mixed",
    "basePx": 16,
    "maxPageWidth": "1440px",
    "roles": {
      "heading": { "family": "Coconat", "url": null, "weight": 400, "lineHeight": "1.06em", "letterSpacing": "-0.01em", "textTransform": "none" },
      "body": { "family": "Apfel Grotezk", "url": null, "weight": 400, "lineHeight": "1.4em", "letterSpacing": "0em", "textTransform": "none" },
      "meta": { "family": "Apfel Grotezk", "url": null, "weight": 500, "lineHeight": "1.3em", "letterSpacing": "0.06em", "textTransform": "uppercase" }
    },
    "scale": {
      "heading1": 6.1,
      "heading2": 4.24,
      "heading3": 2.39,
      "heading4": 1.75,
      "largeText": 1.5,
      "smallText": 0.88
    }
  },
  "corners": "soft",
};

export default wideRoom;
