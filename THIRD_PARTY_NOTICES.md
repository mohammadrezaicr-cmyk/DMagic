# Third-Party Notices — DevMagic Site

The MIT license in `LICENSE` applies only to the original project source code. The following third-party materials keep their own licenses.

## Runtime libraries (installed by npm)

| Package | License / source |
|---|---|
| React and React DOM | MIT — https://github.com/facebook/react |
| Vite and @vitejs/plugin-react | MIT — https://github.com/vitejs/vite |
| Tailwind CSS and @tailwindcss/vite | MIT — https://github.com/tailwindlabs/tailwindcss |
| TypeScript | Apache-2.0 — https://github.com/microsoft/TypeScript |
| Lenis | MIT — https://github.com/darkroomengineering/lenis |
| Lucide React | ISC — https://github.com/lucide-icons/lucide |
| clsx | MIT — https://github.com/lukeed/clsx |
| tailwind-merge | MIT — https://github.com/dcastil/tailwind-merge |
| vite-plugin-singlefile | MIT — https://github.com/richardligteringen/vite-plugin-singlefile |
| GSAP 3.15.1 and ScrollTrigger | Standard “no charge” license — https://gsap.com/standard-license/ |

GSAP is not MIT-licensed. Its copyright and proprietary notices must remain intact. A copy of the license references is included in `licenses/GSAP-LICENSE.md`.

## Fonts

- **Vazirmatn** — SIL Open Font License 1.1. Copyright 2015 The Vazirmatn Project Authors. See `public/fonts/OFL-Vazirmatn.txt` and https://github.com/rastikerdar/vazirmatn
- **Syne** — SIL Open Font License 1.1. Copyright 2017 The Syne Project Authors. See `public/fonts/OFL-Syne.txt` and https://gitlab.com/bonjour-monde/fonderie/syne-typeface

The WOFF2 files are unmodified Google Fonts distributions and are served locally; the site does not call Google Fonts at runtime.

## Pexels images

The following localized images come from Pexels. Pexels license: https://www.pexels.com/license/

| Local file | Source |
|---|---|
| `public/images/work-3.jpg` | https://images.pexels.com/photos/285814/pexels-photo-285814.jpeg |
| `public/images/work-4.jpg` | https://images.pexels.com/photos/7191162/pexels-photo-7191162.jpeg |
| `public/images/showcase-1.jpg` | https://images.pexels.com/photos/36353282/pexels-photo-36353282.png |
| `public/images/showcase-2.jpg` | https://images.pexels.com/photos/12277020/pexels-photo-12277020.jpeg |
| `public/images/showcase-3.jpg` | https://images.pexels.com/photos/7195900/pexels-photo-7195900.jpeg |
| `public/images/blog-1.jpg` | https://images.pexels.com/photos/221043/pexels-photo-221043.jpeg |
| `public/images/blog-2.jpg` | https://images.pexels.com/photos/6638402/pexels-photo-6638402.png |
| `public/images/blog-3.jpg` | https://images.pexels.com/photos/18105/pexels-photo.jpg |

Images were resized/compressed for web delivery. Do not use identifiable people in an offensive way, imply endorsement, sell unaltered copies, or use the images as trademarks. Review the current Pexels license before redistribution.

## Pravatar avatars

Localized placeholder avatars in `public/images/avatars/` use IDs 5, 12, 32, 33, 44, 45, 47 and 53 from **Pravatar**, whose directory is titled “CC0 Avatar Placeholder”:

- Service: https://pravatar.cc/
- Image directory and individual source links: https://www.pravatar.cc/images
- CC0 1.0 reference: https://creativecommons.org/publicdomain/zero/1.0/

Example source pattern: `https://i.pravatar.cc/100?img=12`. The service-level label is documented here; the repository owner should still review the individual source pages for the exact avatar IDs before publication.

## Project images and demo content

The original source URLs and embedded license metadata for `hero.jpg`, `work-1.jpg` and `work-2.jpg` were not preserved in the workspace, so this package does **not** assert a verified license for those three demo images. Before public redistribution, confirm that you have the required rights or replace them with images you own or have licensed.

Names, projects, testimonials, prices, contact details and form submissions are demonstration content. Replace them with accurate information before production use. The contact form stores demo requests only in browser `localStorage`; it does not send data to a server.
