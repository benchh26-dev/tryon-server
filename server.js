const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json({ limit: '15mb' }));

const GENLOOK_KEY = "gk_LAK0DgjX5USajCt7VYLEU71yIcwnTGnflL3EYUcdL4w";

app.post('/tryon', async (req, res) => {
  const { personImage, garmentImage } = req.body;

  if (!personImage || !garmentImage) {
    return res.status(400).json({ error: "Потрібні personImage і garmentImage" });
  }

  try {
    const response = await fetch('https://api.genlook.app/tryon/v1/try-on/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': GENLOOK_KEY
      },
      body: JSON.stringify({
        products: [{
          externalId: "item-" + Date.now(),
          title: "Clothing item",
          description: "Try-on item",
          images: [{ source: { url: garmentImage } }]
        }],
        person: { image: { source: { url: personImage } } }
      })
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Сервер запущено на порту', PORT));
