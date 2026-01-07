const express = require("express");
const app = express();

const API_KEY = "AIzaSyBIn9mNSnyVmhDTtCklo99kwupLZG3DONA";
const CX = "e5724dded9e1c4772";

app.use(express.static("public"));

app.get("/search", async (req, res) => {
    const q = req.query.q;

    // მხოლოდ ქართული საიტები
    const geQuery = `${q} site:.ge`;

    const url = `https://www.googleapis.com/customsearch/v1?key=${API_KEY}&cx=${CX}&q=${encodeURIComponent(geQuery)}&lr=lang_ka&gl=ge`;

    const response = await fetch(url);
    const data = await response.json();

    console.log("FULL GOOGLE RESPONSE:", JSON.stringify(data, null, 2));

    const items = (data.items || [])
  .slice(0, 12)
  .map(item => {
    const offer = item.pagemap?.offer?.[0];

    return {
      title: item.title,
      link: item.link,
      image: item.pagemap?.cse_image?.[0]?.src || null,
      price: offer?.price || null,
      currency: offer?.pricecurrency || "GEL"
    };
  })
  .filter(item => item.image);


    res.json({ items });
});

app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
