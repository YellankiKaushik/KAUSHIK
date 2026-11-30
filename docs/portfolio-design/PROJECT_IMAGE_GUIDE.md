# Adding real project screenshots

Export the actual application view at 1600×900 or 1280×720. Remove private data from the capture. Put PNG files in `public/projects/` using these exact names. WebP also works if you update the filename in `src/data/projects.ts` and any matching screenshot references.

| Homepage order | Slug | Filename inside `public/projects/` |
| --- | --- | --- |
| 1 | agroguia-ai | agroguia-ai.png |
| 2 | youtube-review | youtube-review.png |
| 3 | hazlo | hazlo.png |
| 4 | ai-crowd-intelligence | ai-crowd-intelligence.png |
| 5 | sistemaa-electoral | sistemaa-electoral.png |
| 6 | gym-membership | fitzone-gym-membership.png |

The `projectImage()` helper prepends Vite’s `BASE_URL`. `ProjectMedia` only requests listed local assets that exist in the build’s file index. Run or rebuild the preview after adding files if the dev server has an older file index. Genuine screenshots use lazy loading, explicit 16:9 dimensions and `object-fit: contain`. Missing or failed media keeps the same space and displays “Project image coming soon.” The detail route omits missing gallery assets.
