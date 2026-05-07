# Deployment Guide

## 🚀 Quick Deploy Options

### Option 1: GitHub Pages (Recommended)

**Pros**: Free, fast, automatic HTTPS, custom domain support
**Time**: 5 minutes

#### Steps:
1. **Create GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: CodeLearn v1.0"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/codelearn.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings
   - Click "Pages" in sidebar
   - Under "Source", select `main` branch and `/ (root)` folder
   - Click Save
   - Wait 1-2 minutes

3. **Access your site**
   - URL: `https://YOUR_USERNAME.github.io/codelearn/`
   - Share this URL with anyone!

4. **Optional: Custom domain**
   - Add CNAME file with your domain
   - Configure DNS settings
   - Enable HTTPS in GitHub Pages settings

---

### Option 2: Netlify

**Pros**: Drag-and-drop, instant deploy, free SSL, form handling
**Time**: 2 minutes

#### Steps:
1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Drag the entire `codelearn` folder onto Netlify
4. Done! Your site is live at `random-name.netlify.app`
5. Optional: Change site name in settings
6. Optional: Add custom domain

#### Or via Git:
1. Push to GitHub (see Option 1, step 1)
2. In Netlify, click "New site from Git"
3. Connect to GitHub
4. Select repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: (leave empty or `/`)
6. Click "Deploy site"

---

### Option 3: Vercel

**Pros**: Fast CDN, automatic HTTPS, preview deployments
**Time**: 2 minutes

#### Steps:
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Deploy settings:
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
6. Click "Deploy"
7. Done! Live at `codelearn.vercel.app`

---

### Option 4: Cloudflare Pages

**Pros**: Global CDN, unlimited bandwidth, free
**Time**: 3 minutes

#### Steps:
1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Sign up/login
3. Click "Create a project"
4. Connect to GitHub
5. Select repository
6. Build settings:
   - Build command: (leave empty)
   - Build output directory: `/`
7. Click "Save and Deploy"

---

### Option 5: Local Server (Development)

**For testing only, not public**

#### Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Visit: `http://localhost:8000`

#### Node.js:
```bash
# Install http-server globally (once)
npm install -g http-server

# Run server
http-server
```
Visit: `http://localhost:8080`

#### PHP:
```bash
php -S localhost:8000
```
Visit: `http://localhost:8000`

---

## 📋 Pre-Deployment Checklist

### Required Files ✓
- [x] index.html
- [x] manifest.json
- [x] css/style.css
- [x] js/*.js (all core files)
- [x] js/content/*.js (all content files)
- [x] js/pages/*.js (all page files)
- [x] assets/icon.svg

### Testing ✓
- [x] Open test.html and verify all tests pass
- [x] Test on Chrome/Firefox/Safari
- [x] Test on mobile device
- [x] Test all pages load
- [x] Test code execution (JS, Python, SQL)
- [x] Test localStorage (export/import)
- [x] Test theme toggle
- [x] Test responsive design

### Optional Files
- [ ] README.md (documentation)
- [ ] QUICKSTART.md (user guide)
- [ ] LICENSE (if open source)
- [ ] .gitignore (if using Git)
- [ ] CNAME (if custom domain)

---

## 🔧 Configuration

### Custom Domain (GitHub Pages)

1. **Add CNAME file**
   ```bash
   echo "codelearn.yourdomain.com" > CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

2. **Configure DNS**
   Add these records at your domain registrar:
   ```
   Type: CNAME
   Name: codelearn (or @)
   Value: YOUR_USERNAME.github.io
   ```

3. **Enable HTTPS**
   - Go to GitHub Pages settings
   - Check "Enforce HTTPS"
   - Wait for certificate (5-10 minutes)

### PWA Configuration

Already configured! The app works as a PWA:
- manifest.json is present
- Can be installed on mobile
- Works offline (for cached pages)

To enhance offline support:
1. Add service worker (optional)
2. Cache all assets
3. Add offline fallback page

---

## 🌐 CDN Dependencies

The app uses these CDN libraries (loaded on-demand):

### Python Execution
- **Pyodide**: https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js
- **Size**: ~6 MB (first load only)
- **Fallback**: Show error if CDN unavailable

### SQL Execution
- **sql.js**: https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/sql-wasm.js
- **Size**: ~1 MB (first load only)
- **Fallback**: Show error if CDN unavailable

### Lua Execution
- **Fengari**: https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js
- **Size**: ~500 KB (first load only)
- **Fallback**: Show error if CDN unavailable

### Other Languages
- **Piston API**: https://emkc.org/api/v2/piston/execute
- **Rate Limit**: ~100 requests/minute
- **Fallback**: Show rate limit error

**Note**: JavaScript, HTML, and CSS run entirely client-side with no external dependencies.

---

## 📊 Performance Optimization

### Already Optimized ✓
- [x] No build step needed
- [x] Minimal file size (~180 KB total)
- [x] Lazy loading of CDN libraries
- [x] Efficient localStorage usage
- [x] CSS animations use GPU
- [x] Debounced search/filter

### Optional Enhancements
- [ ] Minify CSS/JS (reduces ~30%)
- [ ] Add service worker (offline support)
- [ ] Compress images (if adding more)
- [ ] Enable Brotli compression (server-side)
- [ ] Add resource hints (preconnect, prefetch)

### Minification (Optional)

If you want to minify:

```bash
# Install terser (JS minifier)
npm install -g terser

# Minify all JS files
find js -name "*.js" -exec terser {} -o {}.min.js \;

# Update index.html to use .min.js files
```

---

## 🔒 Security Considerations

### Already Secure ✓
- [x] No server-side code
- [x] No database
- [x] No user authentication
- [x] No sensitive data storage
- [x] Sandboxed code execution (iframe)
- [x] No eval() of user input
- [x] HTTPS (via GitHub Pages/Netlify/etc.)

### Best Practices
- ✅ All external scripts from trusted CDNs
- ✅ Content Security Policy compatible
- ✅ No inline scripts (except in test.html)
- ✅ localStorage only (no cookies)
- ✅ No tracking or analytics

---

## 📱 Mobile App (Optional)

Want a native mobile app? Options:

### Option 1: PWA (Easiest)
- Already works!
- Users can "Add to Home Screen"
- Looks like native app
- No app store needed

### Option 2: Capacitor
```bash
npm install @capacitor/core @capacitor/cli
npx cap init
npx cap add ios
npx cap add android
npx cap open ios
```

### Option 3: Cordova
```bash
npm install -g cordova
cordova create codelearn-mobile
cd codelearn-mobile
cordova platform add ios android
cordova build
```

---

## 🐛 Troubleshooting

### Site not loading
- Check all files are uploaded
- Check file paths are correct (case-sensitive on Linux)
- Check browser console for errors (F12)

### Code execution not working
- Check internet connection (CDN libraries)
- Check browser console for CORS errors
- Try different browser

### localStorage not persisting
- Check if in private/incognito mode
- Check browser settings (allow localStorage)
- Try different browser

### Styles not loading
- Check css/style.css exists
- Check path in index.html is correct
- Clear browser cache (Ctrl+Shift+R)

### GitHub Pages 404
- Wait 1-2 minutes after enabling
- Check branch is set to `main`
- Check folder is set to `/ (root)`
- Check repository is public

---

## 📈 Analytics (Optional)

Want to track usage? Add one of these:

### Google Analytics
```html
<!-- Add to index.html before </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Plausible (Privacy-friendly)
```html
<!-- Add to index.html before </head> -->
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

### Simple Analytics
```html
<!-- Add to index.html before </head> -->
<script async defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
```

---

## ✅ Post-Deployment Checklist

After deploying, verify:

- [ ] Site loads at public URL
- [ ] All pages accessible
- [ ] Navigation works
- [ ] Code execution works (JS, Python, SQL)
- [ ] Theme toggle works
- [ ] Mobile responsive
- [ ] localStorage persists
- [ ] Export/import works
- [ ] No console errors
- [ ] HTTPS enabled
- [ ] PWA installable (mobile)

---

## 🎉 You're Live!

Congratulations! Your CodeLearn site is now live and accessible to anyone.

### Share Your Site
- Tweet about it
- Post on Reddit (r/learnprogramming, r/webdev)
- Share on LinkedIn
- Add to your portfolio
- Submit to directories (Product Hunt, Hacker News)

### Next Steps
- Add more courses
- Improve existing content
- Add analytics (optional)
- Get user feedback
- Iterate and improve

---

**Need help?** Check the README.md or open an issue on GitHub.

**Happy deploying! 🚀**
