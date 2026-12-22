# Production Format Guide

For designers and AI agents working with print posters, flyers and social media adaptations. Use [format-registry.json](./format-registry.json) for machine-readable dimensions and verification status.

## Print posters and flyers

All dimensions are trim sizes. Raster dimensions use 300 PPI. Actual printer requirements take precedence. Add bleed only when specified. A common example is 0.125 in (3.175 mm) per edge; 3 mm is a separate common metric setup. Keep essential content inside the printer’s safe margin. Check effective PPI at placed size, color profile, bleed, trim and export format before claiming print readiness.

| Format | Inches (approx. for ISO) | Millimetres | Pixels at 300 PPI |
|---|---|---|---|
| Letter / Flyer | 8.5 × 11 | 216 × 279 | 2550 × 3300 |
| Tabloid / Small Poster | 11 × 17 | 279 × 432 | 3300 × 5100 |
| Medium Poster (ARCH C) | 18 × 24 | 457 × 610 | 5400 × 7200 |
| Large Poster (ARCH D) | 24 × 36 | 610 × 914 | 7200 × 10800 |
| Movie Poster (One-Sheet) | 27 × 40 | 686 × 1016 | 8100 × 12000 |
| Research / Display Poster | 36 × 48 | 914 × 1219 | 10800 × 14400 |
| A4 | 8.268 × 11.693 | 210 × 297 | 2480 × 3508 |
| A3 | 11.693 × 16.535 | 297 × 420 | 3508 × 4961 |
| A2 | 16.535 × 23.386 | 420 × 594 | 4961 × 7016 |
| A1 | 23.386 × 33.11 | 594 × 841 | 7016 × 9933 |
| A0 | 33.11 × 46.811 | 841 × 1189 | 9933 × 14043 |

## Social media design presets

These dimensions are starting canvases for design work. Device cropping, paid and organic placements, account types and app updates can change output requirements. The registry records source links and verification status per entry. Verify current platform documentation for the intended placement before final export.

### Instagram

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 320 × 320 | 1:1 | Working preset, unverified |
| feed portrait recommended | 1080 × 1350 | 4:5 | [within documented photo range](https://srt.facebook.com/help/instagram/1631821640426723/) |
| feed grid native | 1080 × 1440 | 3:4 | [within documented photo range](https://srt.facebook.com/help/instagram/1631821640426723/) |
| feed square | 1080 × 1080 | 1:1 | [within documented photo range](https://srt.facebook.com/help/instagram/1631821640426723/) |
| feed landscape | 1080 × 566 | 1.91:1 | [within documented photo range](https://srt.facebook.com/help/instagram/1631821640426723/) |
| story and reel | 1080 × 1920 | 9:16 | Working preset, unverified |

### Facebook

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 320 × 320 | 1:1 | [documented minimum recommendation](https://en-gb.facebook.com/business/learn/lessons/facebook-creator-page) |
| page cover photo | 851 × 315 | 851:315 | [documented recommendation](https://en-gb.facebook.com/business/learn/lessons/facebook-creator-page) |
| event cover photo | 1920 × 1080 | 16:9 | Working preset, unverified |
| group cover photo | 1640 × 856 | 1.91:1 | Working preset, unverified |
| feed portrait | 1080 × 1350 | 4:5 | Working preset, unverified |
| feed square | 1080 × 1080 | 1:1 | Working preset, unverified |
| link preview | 1200 × 630 | 1.91:1 | Working preset, unverified |
| story and reel | 1080 × 1920 | 9:16 | Working preset, unverified |

### X / Twitter

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 400 × 400 | 1:1 | [documented recommendation](https://help.x.com/en/managing-your-account/how-to-customize-your-profile) |
| header banner | 1500 × 500 | 3:1 | [documented recommendation](https://help.x.com/en/managing-your-account/how-to-customize-your-profile) |
| in stream landscape | 1600 × 900 | 16:9 | Working preset, unverified |
| in stream square | 1080 × 1080 | 1:1 | Working preset, unverified |
| link card | 1200 × 628 | 1.91:1 | Working preset, unverified |

### Linkedin

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 400 × 400 | 1:1 | Working preset, unverified |
| personal cover banner | 1584 × 396 | 4:1 | [documented recommendation](https://www.linkedin.com/help/linkedin/answer/a568217) |
| company cover banner | 1512 × 256 | 5.9:1 | [documented recommendation](https://www.linkedin.com/help/lms/answer/a570368) |
| company cover banner legacy | 1128 × 191 | 5.9:1 | [legacy supplied preset](https://www.linkedin.com/help/lms/answer/a570368) |
| feed square | 1200 × 1200 | 1:1 | Working preset, unverified |
| feed portrait | 1080 × 1350 | 4:5 | Working preset, unverified |
| link preview | 1200 × 627 | 1.91:1 | Working preset, unverified |

### Tiktok

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 200 × 200 | 1:1 | Working preset, unverified |
| video and photo post | 1080 × 1920 | 9:16 | [working preset ad ratio supported](https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads) |

### Youtube

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 800 × 800 | 1:1 | Working preset, unverified |
| channel banner | 2560 × 1440 | 16:9 | [documented recommendation](https://support.google.com/youtube/answer/10456525) |
| video thumbnail hd | 1280 × 720 | 16:9 | [alternative working preset](https://support.google.com/youtube/answer/72431) |
| video thumbnail 4k | 3840 × 2160 | 16:9 | [documented recommendation](https://support.google.com/youtube/answer/72431) |
| shorts | 1080 × 1920 | 9:16 | Working preset, unverified |
| community post | 1080 × 1080 | 1:1 | Working preset, unverified |

### Pinterest

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 165 × 165 | 1:1 | Working preset, unverified |
| standard pin | 1000 × 1500 | 2:3 | [documented ad recommendation](https://help.pinterest.com/en-gb/business/article/promoted-pins-overview) |
| square pin | 1000 × 1000 | 1:1 | Working preset, unverified |
| idea pin story | 1080 × 1920 | 9:16 | Working preset, unverified |

### Threads

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 400 × 400 | 1:1 | Working preset, unverified |
| feed square | 1080 × 1080 | 1:1 | Working preset, unverified |
| feed portrait | 1080 × 1350 | 4:5 | Working preset, unverified |
| vertical video | 1080 × 1920 | 9:16 | Working preset, unverified |

### Snapchat

| Placement | Pixels (width × height) | Nominal ratio | Evidence |
|---|---|---|---|
| profile photo | 320 × 320 | 1:1 | Working preset, unverified |
| story and spotlight | 1080 × 1920 | 9:16 | Working preset, unverified |

## Safe zones and adaptations

- For a 1080 × 1920 design, the supplied working margin is 250 px from the top and 350 px from the bottom. This is a composition heuristic. Check placement-specific overlays and side margins using live previews.
- YouTube documents 1235 × 338 px safe area at the minimum 2048 × 1152 banner canvas. At 2560 × 1440, a proportional estimate is 1544 × 423 px; device crops vary.
- Maintain artwork integrity across aspect ratios. Recompose for each channel; avoid stretching or destructive cropping without permission.
- For motion and advertising, verify duration, codec, file size, caption and platform-specific rules separately. This module concerns design dimensions.

## Sources (checked 2026-12-22)

- [instagram](https://srt.facebook.com/help/instagram/1631821640426723/)
- [facebook](https://en-gb.facebook.com/business/learn/lessons/facebook-creator-page)
- [x](https://help.x.com/en/managing-your-account/how-to-customize-your-profile)
- [linkedin page](https://www.linkedin.com/help/lms/answer/a570368)
- [linkedin profile](https://www.linkedin.com/help/linkedin/answer/a568217)
- [tiktok](https://ads.tiktok.com/resources/help/article/tiktok-auction-in-feed-ads)
- [youtube banner](https://support.google.com/youtube/answer/10456525)
- [youtube thumb](https://support.google.com/youtube/answer/72431)
- [pinterest](https://help.pinterest.com/en-gb/business/article/promoted-pins-overview)

Not every user-supplied preset has been independently verified. Platform-specific requirements may change.
