# Flying Colours Integrative Media

This is a Vite and Three.js multi-page advertising studio site. The production build pre-renders 30 pages (including /portfolio as an alternate address for /work) and a separate 404 page. The homepage loads Three.js on interaction and uses local posters until a successful render. Drag the megaphone or use the arrow keys. Home and double-click reset it.

## Development

Use Node 22.12+ or 24 and run these commands from the project root.

```sh
npm ci
npm run dev
npm run build
node tools/verify.mjs
npm run preview -- --host 0.0.0.0 --port 3000 --strictPort
```

Serve the build over HTTP with extensionless HTML routing. The included Vercel configuration enables clean URLs. The default public origin is https://new-fcim.vercel.app. When changing domains, set SITE_URL before building to update canonical URLs, structured data, sharing images, robots.txt and the sitemap. Edit src/seo.js for page titles, descriptions and project search terms.

## Editing

- src/content.js holds the projects, PDFs, services, job listings, client names, testimonials and legal text.
- src/views.js contains the page templates, studio details and navigation. The form actions live in src/main.js.
- src/model.js defines the custom procedural megaphone and lighting. src/controls.js and src/viewer.js handle input and rendering. The stills in public match the three finishes.
- src/artwork.js defines the crop, paper angle and background for each portfolio thumbnail. src/gallery.js handles pointer tilt and the full-size viewer. Project enquiries prefill the service and a message naming the selected project.
- public/reel.mp4 is an original 20-second, 24 fps showreel. The optional tools/reel.py script uses Pillow, NumPy, SciPy and FFmpeg with libx264 and AAC. Move the existing MP4 aside before rerendering. The script protects the existing file from overwrites.
- The project includes local artwork and documents. A typical source download is around 75 MB. PDFs are only downloaded when visitors open them.

## Forms

The homepage quote dialog and the /quote page open a WhatsApp draft addressed to +91 98468 93091. Contact inquiries open a draft to info@fcim.in. Visitors confirm delivery in their messaging app.

Applications default to an email draft. To use a Supabase application inbox, set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY for an authorised project and rebuild. Only use a browser-safe publishable key. The REST endpoint expects the job_applications table with full_name, email, phone, role, years_experience, portfolio_url and message columns. Enable row-level security and allow only intended inserts from the public form. Keep reads private. The form offers an email fallback if the insert fails.

## Content and rights

The public references at https://fcim.in/ and https://flying-colours-universe.vercel.app/ supplied the studio information, identity, client logos, case studies, artwork, brochure PDFs and legal text. These assets remain the property of the studio and respective rights holders. Confirm usage rights and current openings before a public launch. The procedural model and soundtrack were created for this redesign. Inter is distributed under the SIL Open Font License in public/inter-license.txt. Three.js is MIT licensed. See public/three-license.txt.

## Reconciliation notes

- The burgundy logo in the header and the white version in the footer and reel are the original butterfly wordmarks from fcim.in. The favicon shows its butterfly. The layout, product model, interactive controls and reel are custom work. Neither site’s decorative hero artwork is used.
- All 32 client files and the 18 numbered portfolio artwork files matched the fcim.in files byte for byte. Both brochure lists have the same 19 filenames. The full catalogue contains 19 distinct projects, including the Veggio app entry. The fcim.in portfolio listed AJFAN twice. Design 5 shows Vedha coconut oil, so it appears under Vedha. Veggio uses the client identity from the Universe reference.
- The four homepage testimonial credits on fcim.in conflict with its full Testimonials page. The six names and roles in the redesign follow the dedicated Testimonials page, including the unusual first credit “Cosmos, CEO, Praseeth”. Verify those four credits with the studio before public release.
- Case study descriptions have been consolidated and edited for accuracy. Text about food websites on motorcycle, ceramic and motor oil projects was excluded in favour of the actual artwork. Search and category filters cover the distinct types of work represented. Empty source filters were omitted.
- The job application database is optional. No keys, production submissions or customer data are included in this archive.

## Butterfly entrance

On the homepage, the butterfly follows a curved path from the right edge to the original header mark. The flight lasts 2.7 seconds on desktop and 2.15 seconds on compact screens. The wing paths and timing are in `src/entrance.js`. The full static logo is restored when the flight ends, on user input, or when the viewport changes. Reduced motion skips the flight. No animation service or external artwork is required.

## Motion and poster studio

Select the waveform in the header or footer to pause decorative motion across pages. The site remembers this setting in local storage and respects the device's reduced motion preference. Select the logo at the top of the homepage to replay the butterfly. Internal page links use a two-layer curtain on desktop and mobile. The reduced motion and pause settings skip it. Downloads, external links, same-page anchors and quick quote dialogs retain their own interactions.

The home print shelf supports keyboard arrows, swipe, drag and selection of adjacent covers. The PDF opens on demand. The poster studio uses SVG shapes and live text, with a downloadable animated SVG and an 1800 × 2250 PNG. Headline editing and export happen in the browser. Edit src/editions.js for the shelf order, src/playground.js for the shelf interactions and src/motion.js for the site-wide motion controls.


## Inside pages

The openings in src/openings.js use FCIM's existing print work and original CSS layouts. The animation and interaction code lives in src/inside.css, src/inside.js and src/curtain.js. The quote brief mirrors selected fields on the device. Only a same-site destination path is held temporarily in session storage for the curtain transition.

The design research used the public galleries at MotionSites, Header Design, SceneAI, Lafys and AnimatedWebs for composition and motion references. No third-party template code or gallery previews are included.

## Design tools

The poster studio lives at /#studio. Edit src/atelier.js for the SVG designs and src/poster.js for live controls, mirrored drawing and flat SVG/PNG export. The box is a six-sided CSS 3D mockup. Its faces use the same artwork and headline as the flat design. The studio keeps up to 25 strokes in the current page and supports undo, clear and reset. The speed slider controls the animated SVG independently of the on-site motion preference.

The colour studies in src/collections.js are hand-picked visual interpretations of each project. They are not official brand colour standards. Each link sends five hex values to the poster studio. Moodboards store project slugs locally, with a PNG export generated entirely on device. Only project titles or the selected service indices travel to the quote page, where visitors can edit the message before sending it. The Vedha walkthrough is an editorial interpretation of the designs in the portfolio.

## Colour, print and reading

The homepage coast changes with the light selector. Each footer contains a wave study with pointer and arrow key controls. The wallpaper button renders a 1920 × 1080 PNG locally. The quote, contact and application forms also support local text previews and downloads. Previewing a draft does not send it.

Every project has an interactive ink study at #ink. The four layers in src/press.js are a screen simulation derived from an RGB image. The exported PNG is for exploration and does not provide a colour-calibrated press proof.

The reader at /work#print uses JPEG previews in public/pages. It loads the selected page on demand and keeps the original PDF link. After changing a brochure, check the page count in src/content.js, remove the corresponding b{index}-*.jpg files and run `node tools/print-previews.mjs` with Poppler's pdftoppm installed. If the order changes, regenerate all previews. Run `npm run build && node tools/verify.mjs` before publishing.
