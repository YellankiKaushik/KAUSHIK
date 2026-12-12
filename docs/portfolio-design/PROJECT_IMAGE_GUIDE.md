# Adding real project screenshots

Export the actual application view at 1600×900 or 1280×720 after reviewing its contents and reuse rights. Place the cleared file under `public/projects/`. Add its relative filename, useful alternative text and any required caption to the project’s `media` array in `featuredProjects.ts` or `projectCatalog.ts`. The names below are suggested for the existing homepage set.

| Homepage order | Slug | Filename inside `public/projects/` |
| --- | --- | --- |
| 1 | agroguia-ai | agroguia-ai.png |
| 2 | youtube-review | youtube-review.png |
| 3 | hazlo | hazlo.png |
| 4 | ai-crowd-intelligence | ai-crowd-intelligence.png |
| 5 | sistemaa-electoral | sistemaa-electoral.png |
| 6 | gym-membership | fitzone-gym-membership.png |

The project media helper prepends Vite's `BASE_URL`. The showcase requests only listed assets that the build found in `public/projects/`. Restart or rebuild the preview after adding files. Screenshots use lazy loading and reserved dimensions. Cards use their text layout when an image is unavailable, and detail galleries omit missing or failed images. Include a caption and an exact event slug for a capture reused in a challenge narrative. Preserve engineering figures alongside the screenshots.
