# LeadForge 🎯

Find local businesses without websites, generate custom hero pages, and pitch them a website — all from one tool.

## What it does

1. **Searches** for businesses by keyword within 25 miles of your location
2. **Filters** out businesses that already have websites (leaving only your leads)
3. **Generates** a unique, professionally-designed HTML hero page for each business
4. **Drafts** a personalized outreach email you can copy or open in Mail

## Setup

### 1. Get a Google Places API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select an existing one)
3. Go to **APIs & Services → Library**
4. Search for and enable **"Places API"**
5. Go to **APIs & Services → Credentials**
6. Click **Create Credentials → API Key**
7. Copy your key

### 2. Restrict your API key (recommended)

In the API key settings:
- Under **API restrictions**, select "Restrict key" → choose "Places API"
- Under **Website restrictions**, add your Netlify domain (e.g., `your-app.netlify.app/*`)

### 3. Run locally

```bash
npm install
npm start
```

### 4. Deploy to Netlify

**Option A — Drag & Drop:**
1. Run `npm run build`
2. Drag the `build/` folder to [netlify.com/drop](https://app.netlify.com/drop)

**Option B — Git:**
1. Push to GitHub
2. Connect repo in Netlify dashboard
3. Build command: `npm run build`
4. Publish directory: `build`

## Notes

- Your API key is stored locally in the browser (localStorage) and never sent anywhere except Google's API
- Free tier: ~100 searches/day. Enable billing in Google Cloud for higher volume
- The Places API has a $0 free tier for small usage; see [Google's pricing](https://mapsplatform.google.com/pricing/)
- For production use, consider proxying API calls through a serverless function to fully hide your key

## Tech Stack

- React 18
- Google Places JavaScript API
- Pure CSS (no UI library)
- Netlify (hosting)
