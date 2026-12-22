# Harshita & Nikhil  •  30–31 January 2027
## Local preview
Extract the entire ZIP first. Open dist/index.html in Chrome or Safari. For a server preview run `python -m http.server 8080 --directory dist` from this folder. Open http://localhost:8080 on that computer. All fonts, photos, animation frames, the Hindi folio and calendar are local. Only the Maps link needs the network.

## Editing guide
- dist/index.html contains the English copy with Hindi alternatives in data-hi, all controls, and the welcome section. The two parent names and the original NH artwork come from the supplied invitation. The opening art is a new interpretation of the couple.
- dist/invitation.js contains the nine programme records in IST, address, guest salutation, countdown target, gallery, paper door transition and scratch interaction. Use the same order as the animation tracks. If the wedding time changes, also update deadline, the cover and printed art. If dates move outside January 2027 also adapt the day formatter and calendar generator.
- dist/stage.js maps each programme to a grid and playback order. Sheet names, columns, zero-based frame IDs and duration per frame are defined in reels. Keep the frames inside uniform square cells. The small scale overscan hides seams. Adjust anchors as a percentage of image dimensions when replacing an illustration. Each artwork has a full-size fallback still named 0.webp through 8.webp.
- dist/paper.css contains the paper, frame, font and responsive rules. Change --wine and --pine for brand colors. Keep the font licenses in dist/fonts when redistributing.
- To rebuild the nine start-only calendar entries after an edit, run `node calendar.cjs` in the extracted folder. The code converts explicit India offsets to UTC. No end times have been assumed. An import may open a calendar app, download a file or require a separate import depending on the phone. Replacing the web file cannot change previously imported calendar events.
- To replace the Google Maps search, set mapURL to the verified venue entrance link. The English spelling in the project is transliterated from the Hindi card.
- Guest-Links.html is a separate host utility. Open locally, paste your approved guest-facing URL, add the family name, choose a language and generate a link. Hindi example suffix `?lang=hi#guest=Mehta+Parivaar`. A URL fragment is not an access control. The tool never sends an invite or uploads a guest list.
- No address book, RSVP database, tracking or public telephone numbers are included. Confetti and light effects are local interactions.
- `dist/access.js` adds a browser-side preview gate (`Harshita` / `Nikhil`) and a visible `Harshita · PRIVATE COPY` watermark. This is only a sharing deterrent: the credentials are present in the downloaded JavaScript, and it cannot prevent link forwarding, screenshots, downloads or browser-source access. Do not use this static gate for confidential content; real access control requires authentication at the hosting/server layer.

## Delivery
Deploy only dist as a static directory after the client approves the audience, artwork, event order and photos. No build step, package install or API keys. This archive includes private photos and names. Keep it with the hosts and production team. A private preview does not give guests access.

## Review before distribution
Check the hotel entrance pin, English name spellings and guest-visible photos with the families. Illustrations are artistic interpretations. Family members and architecture do not establish the appearance of real guests or the venue. Mehndi is a decorative photo reveal only.
Test the final guest link in WhatsApp on iOS and Android, including low-data mode. Open without signing into the production account. Confirm both languages, calendar import at 11:45 PM IST on January 31, the exact map entry point, muted start, and the alternative tap reveal. No device-wide speed guarantees are implied.
