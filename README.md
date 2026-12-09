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
