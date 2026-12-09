/* ============================================================
   SHAD'S CHRISTMAS LIST — GIFT DATA
   To add a gift: copy one line, paste it at the end, edit it.
   Fields: name, store, price, url, image, note, options, inspo
   - store, price, url, image, note and options are optional:
     use "" to leave out. No url = no button.
   - image is a file in the images/ folder (400x400 JPEG).
   - inspo is optional: a list of style photos in images/.
     With no image, they show large across the card.
   ============================================================ */
window.GIFTS = [
  { name: "RIDGE Magnetic Power Bank (10,000mAh, MagSafe)", store: "Amazon", price: "$69", url: "https://a.co/d/0fxnXTJs", image: "images/charger.jpg", note: "A slim magnetic battery pack.", options: "Color: Matte Olive" },
  { name: "ChainsHouse Stainless Steel Cuban Link Bracelet", store: "Amazon", price: "$16.99", url: "https://www.amazon.com/gp/product/B0BQBPXG7B/?smid=A2L1BLOK8UKHQQ&psc=1", image: "images/amazon-item.jpg", note: "", options: "Silver · 5mm wide · 7.5\" (19cm) length" },
  { name: "BASED Sea Salt Spray", store: "Amazon", price: "$18", url: "https://www.amazon.com/BASED-BODYWORKS-Volumizes-Texturizes-Non-Greasy/dp/B0DCWLLKRS", image: "images/based-sea-salt-spray.jpg", note: "Sea salt hair spray for volume and texture with a natural, non-greasy finish.", options: "8.5 oz bottle" },
  { name: "Premium Ultra-Soft Cotton Fitted Tank 3 Pack", store: "Haus", price: "$35", url: "https://gohaus.com/products/signature-fitted-tank-3-pack?variant=43976448704685", image: "images/haus-tank-3-pack.jpg", note: "", options: "Black/White/Grey · Size S" },
  { name: "Dr. Squatch Natural Lip Balm (4-Pack)", store: "Amazon", price: "$22", url: "https://www.amazon.com/Dr-Squatch-NEW-Natural-Balm/dp/B0H6KKC9DL", image: "images/dr-squatch-lip-balm.jpg", note: "", options: "Caramel & Cider" },
  { name: "Baggy Jeans", store: "", price: "", url: "", image: "", note: "Get jeans that look like the photo.", options: "Size: 30W × 32L", inspo: ["images/jeans-inspo-1.jpg", "images/jeans-inspo-2.jpg", "images/jeans-inspo-3.jpg", "images/jeans-inspo-4.jpg"] },
];
