# Debug - Nothing Showing in Browser

Follow these steps:

## Step 1: Check Browser Console

1. Open your browser (Chrome/Edge/Firefox)
2. Go to http://localhost:5173/
3. Press **F12** to open Developer Tools
4. Click on the **Console** tab
5. Look for any **RED error messages**
6. Take a screenshot or copy the error messages

Common errors you might see:
- "Failed to load module"
- "Cannot find module"
- "Failed to resolve import"
- White screen with errors in console

## Step 2: Check Network Tab

1. In Developer Tools, click **Network** tab
2. Refresh the page (F5)
3. Look for any files marked in **RED** (failed to load)
4. Check if files like `main.jsx`, `index.css` are loading

## Step 3: Try These Fixes

### Fix 1: Hard Refresh
Press **Ctrl + Shift + R** (or **Ctrl + F5**) to clear cache and reload

### Fix 2: Check if Files Exist
Make sure these files exist:
- `src/main.jsx`
- `src/App.jsx`
- `src/index.css`
- `index.html`

### Fix 3: Restart Dev Server
1. In terminal, press **Ctrl + C** to stop the server
2. Run `npm run dev` again
3. Refresh browser

### Fix 4: Try Different Browser
- Try Chrome
- Try Edge
- Try Firefox

### Fix 5: Check Terminal for Errors
Look at the terminal where `npm run dev` is running - any errors there?

## Step 6: Share the Error
Copy and share:
1. Any error messages from Console tab
2. Any error messages from terminal
3. Screenshot if possible

