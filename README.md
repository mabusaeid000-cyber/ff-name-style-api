# 🎮 FF Name Style API

Free stylish name generator API for **Free Fire** and gaming profiles. Convert any name into 24+ stylish Unicode styles — gothic, bold, script, frames and more. No API key needed.

🚀 **Live Demo:** https://ff-name-api.saeid9m.workers.dev/api/name?name=SAEID

🌐 Website: [freefirebio.pages.dev](https://freefirebio.pages.dev) — 650+ bio codes & 2,200+ name styles

## ✨ Features

- 10 font styles: gothic, bold, script, double-struck, mono, sans, small caps, circled, fullwidth, upside-down
- 12 gaming frames: `꧁༺NAME༻꧂`, `★彡NAME彡★`, `『NAME』` and more
- Random style + random Free Fire bio code endpoints
- CORS enabled — call it directly from any website or bot
- Runs free on Cloudflare Workers

## 🚀 Deploy (2 minutes, free)

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Worker**
2. Name it, e.g. `ff-name-api`, click **Deploy**
3. Click **Edit code**, delete everything, paste the code from [`worker.js`](worker.js), click **Deploy**
4. Your API is live at `https://ff-name-api.<your-subdomain>.workers.dev`

## 📖 API Endpoints

| Endpoint | Description |
|---|---|
| `GET /` | API info |
| `GET /api/name?name=SAEID` | All styles for a name |
| `GET /api/name?name=SAEID&style=gothic` | One style |
| `GET /api/styles` | List of style names |
| `GET /api/random?name=SAEID` | One random style |
| `GET /api/bio` | Random Free Fire bio code |
| `GET /api/check?uid=2519760429` | Free Fire UID → nickname check |

### Example response

```json
{
  "name": "SAEID",
  "count": 24,
  "styles": {
    "gothic": "𝔖𝔄𝔈ℑ𝔇",
    "bold": "𝐒𝐀𝐄𝐈𝐃",
    "frame1": "꧁༺SAEID༻꧂"
  }
}
```

### Use in JavaScript

```js
const res = await fetch("https://ff-name-api.<your-subdomain>.workers.dev/api/name?name=SAEID");
const data = await res.json();
console.log(data.styles.gothic);
```

More examples in the [`examples/`](examples/) folder (JavaScript + Python + Telegram bot).

## 📄 License

MIT — free to use, modify and share. A ⭐ star is appreciated!
