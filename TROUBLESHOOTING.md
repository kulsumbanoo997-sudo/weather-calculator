# Troubleshooting - Blank Screen

If you see nothing after running the app, check these:

## 1. Install Dependencies
First, make sure you've installed all packages:
```bash
npm install
```

## 2. Check Browser Console
Open browser DevTools (F12) and check the Console tab for errors.

Common errors:
- "Cannot find module" → Dependencies not installed
- "API key" errors → Need to create .env file (see step 3)
- CSS not loading → Tailwind not configured properly

## 3. Create .env File
Create a `.env` file in the root directory with your API key:
```
VITE_WEATHER_API_KEY=your_api_key_here
```

Get free API key from: https://openweathermap.org/api

## 4. Make Sure Dev Server is Running
Run:
```bash
npm run dev
```

You should see something like:
```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:5173/
```

## 5. Check if You See the Header
Even without an API key, you should see:
- "Weather App" title
- Search bar
- "check the weather anywhere" text

If you see NOTHING at all:
- Check browser console for JavaScript errors
- Make sure you're opening the URL from terminal (usually http://localhost:5173)
- Try a different browser
- Clear browser cache (Ctrl+Shift+Delete)

## 6. If Still Nothing
Check if node_modules folder exists. If not, run `npm install` again.

