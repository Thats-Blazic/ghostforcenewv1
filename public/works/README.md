# public/works — OVDE IDU TVOJI RADOVI

Sve slike u ovom folderu su trenutno **placeholderi** (`thumb-01.svg`, `video-01.svg`...).

## Kako da ubaciš svoje radove

1. Iskopiraj sliku ovde, npr. `public/works/mrbeast-thumbnail.jpg`
   - Thumbnail-i i cover slike za video: **16:9** (preporuka 1920×1080 ili 1280×720)
   - Web dizajn: mockup slika u 16:9
   - Formati: JPG, PNG ili WebP (Next.js ih sam optimizuje i smanjuje)
2. Otvori `data/works.ts` i u polju `image` upiši putanju: `"/works/mrbeast-thumbnail.jpg"`
3. Popuni `client`, `title`, `result`, i po potrebi `videoUrl` (YouTube/Vimeo) ili `liveUrl` (sajt).

## Ostale slike

| Šta                         | Folder              | Gde se podešava    |
| --------------------------- | ------------------- | ------------------ |
| Pre / Posle primer          | `public/works/`     | `data/works.ts`    |
| Screenshot-ovi poruka       | `public/messages/`  | `data/reviews.ts`  |
| Fotografija (Ognjen Blažić) | `public/images/`    | `data/about.ts`    |

Placeholdere možeš ponovo generisati komandom `npm run placeholders`.
