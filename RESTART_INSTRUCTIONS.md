# 🔄 RESTART INSTRUCTIONS

## The invisible text issue is caused by cached CSS. Follow these steps:

### Step 1: Restart Frontend Dev Server
1. Go to your frontend terminal window (where `npm run dev` is running)
2. Press `Ctrl+C` to stop the server
3. Wait for it to fully stop
4. Run this command again:
   ```bash
   npm run dev
   ```
5. Wait for "ready in..." message

### Step 2: Hard Refresh Browser
1. Go to your browser with `localhost:3001` open
2. Press `Ctrl+Shift+R` (Windows) or `Ctrl+F5`
   - This clears the CSS cache
3. Or you can:
   - Press F12 to open DevTools
   - Right-click the refresh button
   - Select "Empty Cache and Hard Reload"

## ✅ After restart, you should see:

- **Navbar**: Blue gradient with white text
- **Quote icon**: Blue square badge with white quote marks icon
- **Quote text**: Black/dark gray text (fully visible)
- **Author name**: Black with dashes (— Author Name)
- **Category badge**: Blue pill with white text
- **Get New Quote button**: Blue button with white text
- **All quote cards**: White backgrounds with blue badges

## 🔍 If still not working:

Run these commands in the frontend directory:
```bash
# Clear node modules and reinstall
rm -rf node_modules
npm install

# Clear build cache
rm -rf dist
rm -rf .vite

# Start fresh
npm run dev
```

## 📝 Current Colors (for reference):
- Background: White/Light gray
- Text: Dark gray (#111827)
- Buttons/Badges: Blue (#0284c7)
- Button Text: White
