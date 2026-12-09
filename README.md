# Shad's Christmas List

A one-page wish list. Family opens one link, sees each gift, taps **View gift →**.

## How to add a gift

1. **Save a photo** of the product into `images/` (for example `images/headphones.jpg`).
   Any size works, but square, about 400×400, keeps the page fast.
2. **Add one line** at the end of the list in `gifts.js`:

   ```js
   { name: "Sony Headphones", store: "Amazon", price: "$99", url: "https://...", image: "images/headphones.jpg", note: "Short reason.", options: "Color: Black" },
   ```

   `price`, `note` and `options` can be `""` to leave them out.
   If the photo is missing, the card shows a 🎁 icon instead.

   Optional style photos: put them in `images/` and add
   `inspo: ["images/style-1.jpg", "images/style-2.jpg"]` to the line.
   They show as small tappable thumbnails on that card.
3. **Publish:**

   ```
   git add .
   git commit -m "Add headphones"
   git push
   ```

   GitHub Pages updates the same link within a minute or two.

To remove a gift, delete its line in `gifts.js` and push.

## Preview locally

Open `index.html` in a browser (double-click it).
