# Sanyam Motions website

A one-page portfolio and price list. Plain HTML, no build step.

- `index.html`: the page text
- `style.css`: colours, sizes and layout
- `script.js`: prices, contact details and the Christmas offer
- `animations.js`: all movement (GSAP 3.13 and ScrollTrigger, loaded from jsDelivr). Delete this file's script tag to turn animations off.
- `nate.mp4`, `nate.jpg`: sample reel and its cover
- `coffee.mp4`, `coffee.jpg`: coffee product edit and its cover
- `slide-1.jpg` to `slide-7.jpg`: sample carousel

Work is grouped by type above the prices: podcast edits, product edits, carousels. To add an edit, copy a whole `<figure>` (with its video and button) inside the matching group and add `many` to that section's class.

To change reel prices or contact details, edit `script.js`. Prices for long videos, carousels and extras are written in `index.html`, so update the matching text in both files.

Videos play silently while on screen. The "Play with sound" button restarts them with sound. Visitors who ask their device for less motion get the still page with normal video controls.

Sample reel footage: Nate Soares on The Diary Of A CEO. Sam Altman photo: Village Global, CC BY 2.0, cut out and made black and white.

## Christmas offer

Every price is halved until the end of 31 December 2026, then the normal prices come back by themselves. To stop it early, set `const SALE=false;` in `script.js`. Always write the normal prices in the files, because the offer is worked out from them.

## Christmas theme and gift box

- `pine-left.webp`, `pine-right.webp`: pine and ornaments on the first screen
- `gift-box.webp`, `gift-lid.webp`: the gift, in two parts so the lid can lift

The pine, snow, wine red bar and gift box show only while the offer is on, so they also go away after 31 December 2026. Opening the gift shows "Your first reel is free.", changes the First reel card to "Free" and writes the order message for the visitor. The browser remembers that the gift was opened. The gift message is in `index.html` (search for `id="pop"`).
