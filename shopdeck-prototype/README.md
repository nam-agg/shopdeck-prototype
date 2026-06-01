# ShopDeck Demo Prototype

A clickable React prototype of a self-serve demo and onboarding flow for ShopDeck.

## Run it locally (optional)

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

## Put it online with Vercel

You've done this before with the calorie tracker, so it's the same shape.

### Step 1 — Put the code on GitHub
1. Create a new repository on github.com (e.g. `shopdeck-prototype`). Keep it public or private, either works.
2. On your computer, unzip this folder, open a terminal inside it, and run:

```bash
git init
git add .
git commit -m "ShopDeck demo prototype"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shopdeck-prototype.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username (`nidhiiiiihere`).

### Step 2 — Deploy on Vercel
1. Go to vercel.com and sign in with GitHub.
2. Click **Add New → Project**, then **Import** the `shopdeck-prototype` repo.
3. Vercel auto-detects Vite. Leave every setting as is:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Click **Deploy**.

After about a minute you'll get a public link like
`https://shopdeck-prototype.vercel.app` that anyone can open. That's the
link to share with the evaluator.

## What's inside

- `src/App.jsx` — the entire prototype (one file)
- `src/main.jsx` — mounts the app
- `index.html`, `vite.config.js`, `package.json` — standard Vite setup

Built with React 18, Vite, and lucide-react. No backend, no environment
variables, nothing else to configure.
