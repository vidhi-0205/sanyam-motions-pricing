# Sanyam Motions website

A one-page portfolio and price list. Plain HTML, no build step.

- `index.html`: the whole page (text, prices, styles and contact details)
- `nate.mp4`, `nate.jpg`: sample reel and its cover
- `coffee.mp4`, `coffee.jpg`: coffee product edit and its cover
- `slide-1.jpg` to `slide-7.jpg`: sample carousel

Work is grouped by type above the prices: podcast edits, product edits, carousels. To add an edit, put another `<figure>` in the matching group and add `many` to that section's class.

To change prices or contact details, edit `index.html`. Prices appear in the price cards, the `P` list near the bottom, and the carousel section.

Sample reel footage: Nate Soares on The Diary Of A CEO. Sam Altman photo: Village Global, CC BY 2.0, cut out and made black and white.

## Christmas offer

Every price is halved until the end of 31 December 2026, then the normal prices come back by themselves. To stop it early, set `const SALE=false;` in `index.html`. Always write the normal prices in the file, because the offer is worked out from them.
