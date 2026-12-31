# Updates — automatic photo folders

- Added fixed photo-folder mappings for all nine portfolio projects.
- Added automatic detection for JPG, JPEG, PNG and WebP files using fixed filenames; no JavaScript editing is required when adding photos.
- Added a cover slot and eight optional gallery slots for every project.
- Preserved the two portrait assets and both supplied After-Dinner Joke backstage photographs using the new naming convention.
- Assigned the IMG_4436 photograph to the `Letter to the Landscape` project cover after the project was confirmed.
- Set project-detail galleries to show the full image without cropping; cover and portrait frames preserve aspect ratio while cropping only to fill their designed frames.
- Updated the Persian and English photo instructions.

- Connected the four Belly Dance Society photographs to the existing extracurricular experience entry (not counted as a tenth project).
- Moved the two Otley Lido illustrations into the existing `otley-lido` project cover/gallery slots.
- Added the supplied Otley Lido project PDF as an opening link in the project details, with English and Persian labels.
- Updated both photo guides to describe the two new folders and removed the outdated note that the Letter to the Landscape image was unassigned.

- Inspected the archived project photographs visually and connected previously unreferenced images in Antigone, Dream House, Dead Man Rising and The After-Dinner Joke to their matching project galleries.
- Normalized JPEG files that had `.PNG` names to `.jpg`, so file extensions match the actual image data and the browser's image requests.
- Expanded the project gallery from eight to nine optional photographs so all ten supplied After-Dinner Joke images (one cover and nine gallery images) remain available.
- Updated the exact display title of `Letter to the Landscape – Script as Score: A Tale of Two Films` and synchronized the photo guides.


## UI refinement — 30 December 2026

- Reworked project cards to use the real project cover photographs in square, cleanly framed image areas.
- Increased project title, period, summary and contribution text legibility.
- Replaced the oversized decorative project-detail sidebar with the real project cover image; the image rail becomes a horizontal image header on small screens.
- Kept a graceful visual fallback when a project cover is unavailable.
- Updated the Persian image guide with the cover-image convention.


## Editorial project detail redesign
- Reworked project details into a full-bleed real-photo backdrop with a clean white editorial content sheet aligned to the right.
- Removed the decorative left-side icon treatment.
- Distributed project photos between the overview, role/contribution, and tools sections.
- Added cover-to-photo-01 fallback when a project has no cover image.
- Made the Back to Top footer link explicitly scroll the page to the true top and reset the project dialog to its top when opened.


## Dialog motion and image reliability
- Added smooth 380–420 ms project dialog open/close motion with a reduced-motion fallback.
- Escape, close button, and backdrop dismissal now share the same animated close path.
- Added an explicit manifest of the actual image files and their real extensions for all project folders.
- Project cards and dialog backdrops now use the cover image, or the first available project image as fallback.
- Gallery sections are generated only from existing photo files, preventing empty or broken image frames.


## Dialog animation correction
- Replaced the ineffective CSS-transition attempt with explicit Web Animations API sequences for opening and closing the project dialog.
- The dialog now animates independently of the stylesheet's reduced-motion/transition overrides.
- Escape, close button, and backdrop click use the same animated close handler; reduced-motion users still get immediate dismissal.


## Shared-scroll background fix and Association card
- Changed the project-detail backdrop from viewport-fixed positioning to an absolutely positioned layer that stretches with the full dialog content, keeping it aligned while scrolling.
- Added a bilingual Association card with the three user-supplied photographs.
- Corrected the project index denominator to calculate from the actual number of cards (10).
- Added an image-folder note to the Persian upload guide.


## Modal background scroll and motion refinement
- Reworked project dialog so the dialog viewport itself is locked (overflow hidden) and the background photograph is stationary.
- Only the white project-details panel scrolls vertically; wheel/touch interaction over the photograph does not scroll the content panel.
- Replaced the restrained open/close motion with a more expressive sheet entrance: lateral glide, subtle overshoot, scale and blur-to-sharp reveal; background image gently settles into place.
- Close motion now glides the sheet away with a short blur/fade. Escape, close button and backdrop dismissal remain supported.


## Imagining Otley Lido PDF callout
- Replaced the low-visibility inline PDF link with a prominent bilingual document callout card.
- Added a clear PDF icon, stronger heading, short explanatory line and high-contrast primary action.
- Improved hover/focus affordance and mobile layout; the existing PDF path and new-tab behavior are preserved.


## Letter to the Landscape timeline correction
- Corrected the project period to June – August 2026 in the shared project data, which feeds both the project card and detail view.
- Updated the Persian date to ژوئن تا اوت ۲۰۲۶.


## Hero sticker removal
- Removed the floating “Curiosity in progress” sticker and its decorative flare icon from the homepage hero.
- Removed the unused sticker translation entry and related desktop/mobile CSS rules.


## Brand palette refresh
- Applied the supplied five-colour palette across the site's shared design tokens and existing purple/lilac UI accents: Ink #291B30, Plum #70466F, Mauve #B99AB9, Lilac #E2D2E0, and Paper #F6F1F5.
- Re-mapped primary/secondary/tertiary, text, surface, border, focus, shadow, card, navigation, button, modal, and decorative accents to the new palette while retaining semantic status colours where appropriate.
- Updated browser theme colour and favicon to match the new palette.
- Preserved page content, project data, images, bilingual behavior, and existing interactions.


## Contact section interaction and Gmail compose
- Changed the email contact destination from a generic mailto link to Gmail's new-message composer with Shilan's email address prefilled.
- Redesigned all three contact destinations as high-contrast, visibly clickable cards using the current five-colour brand palette.
- Added concise action labels for Gmail, Instagram and LinkedIn, plus a short contact instruction.
- Added clear hover, keyboard-focus, arrow affordance and mobile-responsive states.
- Localized new labels and accessible link names in English and Persian.


## Selected project card refinement
- Converted each “Read project” control into a full-width, high-contrast footer action bar with a circular arrow affordance.
- Kept the project metadata, title, summary and role information within the card body; the action is now visually separated from the descriptive text.
- Increased horizontal and vertical gaps between project cards and strengthened card borders and shadows to make each project group easier to distinguish.
- Updated desktop, tablet and mobile spacing while retaining the current five-colour palette.


## Editorial covers for projects without photographs
- Added three original, non-photorealistic SVG artworks for Inner Child, Musical Theatre Performance and A Feminist Reimagining of Lady Macbeth only.
- Each artwork is concept-led and uses the existing five-colour brand palette.
- The same artwork appears in the project card and the project-detail backdrop.
- Projects with supplied photographs continue to use their real images without changes.
- Added a note to the Persian image guide explaining how to replace an artwork with a real cover later.


## Editorial cover refinement (print-poster direction)
- Replaced the first abstract SVG experiments with tactile editorial poster artwork for Inner Child, Musical Theatre Performance and A Feminist Reimagining of Lady Macbeth.
- Added separate landscape card crops for desktop, complete poster compositions for mobile, and wide backdrops for the project detail view.
- Kept the artwork limited to the three projects without original photographs; all photo-backed project covers and galleries remain unchanged.
- Removed superseded SVG and draft cover files, and updated the Persian image guide with the new asset paths.


## Editorial cover fit correction
- Fixed the three designed project covers (Inner Child, Musical Theatre Performance and Lady Macbeth) that were being zoom-cropped inside card frames.
- Cards now use the complete square poster canvas at every viewport size with object-fit: contain, preserving every title and line of poster text.
- Removed the viewport-dependent image source switching and superseded cropped card variants.
- Kept the matching project-detail backdrops unchanged.


## True full-bleed square poster covers
- Rebuilt the Inner Child, Musical Theatre Performance and Lady Macbeth card poster assets as true 1200×1200 square images.
- Removed the poster-on-matte presentation that left visible side gutters inside the card image area.
- Updated the card image fit to cover; because the artwork files now match the card's square aspect ratio, the full composition fills the frame without the previous zoom/crop issue.
- Retained separate wide backdrops for the project detail views.


## Project cover edge-to-edge correction
- Removed the unintended pale left-side matte embedded in the Musical Theatre Performance and Lady Macbeth square cover images.
- Re-exported both as full-bleed 1200×1200 WEBP assets while preserving the original poster typography and textures; the Inner Child cover was verified and retained.
- Kept card CSS on object-fit: cover so the corrected square artwork fills the entire cover viewport.


## Dead Man Rising photo replacement
- Replaced images/projects/dead-man-rising/cover.jpg with the user's higher-resolution first image (1561×1007).
- Replaced images/projects/dead-man-rising/photo-01.jpg with the user's higher-resolution second image (1608×978).
- Preserved filenames, gallery order and existing project markup so the cover and first gallery photo continue to resolve through the existing image loader.
- Saved as high-quality progressive JPEG (quality 96, 4:4:4 chroma); no crop or framing changes were applied.


## Selective project-cover quality pass (v24)
- Dream House: isolated the single upper rehearsal frame from the old duplicated two-frame composite and removed its dark separators.
- Dead Man Rising: removed the black letterbox bands from the replacement cover and first gallery photo while preserving image content and filenames.
- Otley Lido: enlarged the existing line-art cover to 2× dimensions with conservative contrast/sharpening; no new map details were generated.
- Left all other project and activity covers unchanged after the audit.


## Complete project galleries and photo lightbox
- Added the project cover image to the first in-text gallery, intentionally repeating the same photo used as the modal backdrop.
- Expanded each project gallery to include all available photo-01 through photo-09 images from its own folder, distributed after the overview, role/contribution and tools sections.
- Kept missing image slots fail-safe: absent files are removed rather than leaving empty frames.
- Made every gallery image keyboard accessible and clickable, with a full-screen lightbox that shows the uncropped original, smooth opening/closing, close button, backdrop dismissal and Escape support.
- Preserved image files, ordering, project copy, background behavior and the three designed no-photo project artworks.


## Editorial contact section redesign
- Replaced the gradient contact banner and three rounded contact cards with an editorial two-column composition inspired by the supplied reference.
- Added the selected headline: “Let’s start a conversation.” with the supporting line “Or just say hello.”
- Added a large underlined Gmail compose link and minimal text-led Instagram / LinkedIn links with subtle arrow affordances.
- Introduced Cormorant Garamond for the English display typography; kept Vazirmatn for Persian and mirrored the layout for RTL.
- Removed decorative gradient, orbit/star motif, channel prompt and boxed contact-card styling from the active contact markup.
- Preserved the palette, email recipient, social destinations, bilingual language switching and accessibility labels.
- Tuned responsive typography and stacked layout for tablet and mobile widths.


## Instagram contact icon
- Replaced the generic camera symbol beside the Instagram contact link with a recognizable inline SVG Instagram outline mark.
- Matched the icon stroke and dot to the site's Plum palette and added a restrained hover response.
- Kept the Instagram URL, handle, bilingual text, accessible label and editorial layout unchanged.


## Mobile project detail redesign (version 28)
- Added a dedicated full-screen mobile project dialog for viewports up to 760px; the existing desktop stylesheet rules remain byte-for-byte unchanged.
- Converted the project image from a side/backdrop strip into a full-width hero at the top of the mobile detail view.
- Made only the white project content panel scrollable; the hero image and close control remain stationary.
- Restacked category/date metadata so long dates no longer clip on narrow screens.
- Improved mobile typography, line height, section spacing, RTL Persian alignment and safe-area padding.
- Changed project galleries to a single-column mobile layout, preserving each image's natural aspect ratio and existing zoom/lightbox behavior.
- Wrapped long tool tags and PDF actions to prevent horizontal overflow.
- Added a short vertical entrance/exit animation only for mobile; desktop animation keyframes and timing remain unchanged.
- Respected prefers-reduced-motion.


## Mobile artwork header and index rail correction (version 29)
- Fixed the three designed no-photo projects (Inner Child, Musical Theatre Performance and Lady Macbeth): mobile now loads each complete square poster (`artworkPath`) rather than the wide desktop backdrop (`artworkBackdropPath`).
- Set the designed mobile project hero to a square aspect ratio so the complete poster fills the available width with no blank side region.
- Replaced the oversized white vertical counter pill on mobile with a thin full-height inset rule and a stacked serif counter (current project number, slash, total count).
- Counter colour adapts to the light Inner Child poster and the dark Musical Theatre/Lady Macbeth posters.
- Kept desktop artwork source, desktop layout and desktop counter styling unchanged.


## Gallery zoom icon refinement (version 30)
- Replaced the Material Symbols `zoom_in` glyph with a standalone inline SVG magnifier-plus icon.
- Removed the possibility of the icon font rendering the literal fallback text “zoom”.
- Added a compact circular plum overlay with a clear white symbol, consistent on desktop and mobile.
- Preserved photo click, keyboard activation, lightbox animation and accessibility label behavior.


## Persian Pinar DS4 typography (version 31)
- Added the user's Pinar DS4 Medium, SemiBold and Bold WOFF2 files under `fonts/`.
- Added local `@font-face` declarations for weights 500, 600 and 700, with Persian/Arabic Unicode coverage.
- Switched the Persian body and Persian-specific headings, cards, project details, contact heading, UI text and numeral rail to Pinar DS4.
- Kept Latin glyphs on the existing DM Sans, Manrope and Cormorant Garamond font stack through Unicode-range matching.
- Removed the external Vazirmatn Google Fonts request; the Persian font now loads locally from the project package.
- Left the English locale and all desktop/mobile layout rules unchanged.


## Persian intro-band typography correction (version 32)
- Applied Pinar DS4 to the Persian intro-band statement and its small label.
- Explicitly overrode the component's Manrope font shorthand, which had prevented the Persian body font from inheriting.
- Kept the existing component colours and grid layout; adjusted only Persian typography, letter spacing and line height.
- English intro-band typography remains unchanged.


## Hero portrait overlay text removal (version 33)
- Removed the two overlaid hero-image captions (the small eyebrow and large headline) from the HTML.
- Removed the now-unused English and Persian translation keys for the image overlay.
- Removed the unused caption CSS rules while preserving the portrait image, image frame, hero layout and all other hero content.
- No image file was edited or replaced.
