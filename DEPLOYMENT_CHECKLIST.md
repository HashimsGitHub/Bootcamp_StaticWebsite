# Deployment Checklist for Single-Page Website

## 📋 Before Deployment to Azure

### Local Testing
- [ ] Open `index.html` in a browser
- [ ] Click "Portfolio" link - page should switch to portfolio
- [ ] Click "Services" link - page should switch to services  
- [ ] Click "About Us" link - page should switch to about page
- [ ] Try searching for a photo in Services (e.g., "wedding")
- [ ] Verify navigation changes only the URL fragment (for example, #services)
- [ ] Test on mobile device or use browser DevTools (F12 → Toggle device toolbar)

### Files to Deploy
You ONLY need to deploy:
- **index.html** ← Your entire website (13KB)

You DON'T need:
- ~~aboutus.html~~ (old file, no longer needed)
- ~~services.html~~ (old file, no longer needed)
- ~~data.js~~ (data now embedded in index.html)
- ~~script.js~~ (scripts now embedded in index.html)
- ~~style.css~~ (styles now embedded in index.html)

## 🚀 Deployment Steps

### Step 1: Create Azure Storage Account (5 minutes)
1. Azure Portal → Create Storage Account
2. Name: `yoursitename` (lowercase, no spaces)
3. Region: Close to your users
4. Click Create

### Step 2: Enable Static Website Hosting (2 minutes)
1. Storage Account → Static website
2. Toggle **Enabled**
3. Index document: `index.html`
4. Error document: `index.html` ← **CRITICAL FOR SPA ROUTING!**
5. Save → Copy Primary endpoint URL

### Step 3: Upload index.html (1 minute)
1. Storage Account → $web container
2. Upload `index.html`
3. Done!

**Test**: Visit your Azure Primary endpoint URL (e.g., `https://yoursitename.z5.web.core.windows.net`)
- Portfolio page should load
- Click Services/About Us
- All navigation should work

### Step 4: Set Up CDN (5 minutes)
1. Storage Account → Azure CDN
2. Create new CDN profile
3. Pricing tier: Standard Microsoft
4. Wait for provisioning

### Step 5: Connect GoDaddy Domain (5 minutes)
1. GoDaddy DNS settings
2. Add CNAME: `www` → `yoursitename.azureedge.net`
3. Wait 24 hours for DNS propagation

### Step 6: Add Custom Domain to CDN (5 minutes)
1. CDN Endpoint → Custom domains
2. Add `www.yourdomain.com`
3. Wait for verification
4. Enable HTTPS

**Test**: Visit `https://www.yourdomain.com` after 24 hours

---

## ✅ Verification Checklist

After deployment:
- [ ] Can access website via Azure endpoint URL
- [ ] Can access website via GoDaddy domain
- [ ] URL bar shows domain (no .html extension)
- [ ] Portfolio page loads and carousel works
- [ ] Services page loads and search works
- [ ] About Us page loads
- [ ] Mobile layout is responsive
- [ ] HTTPS shows green lock icon
- [ ] Page load time is fast (<2 seconds)

---

## 🔧 Troubleshooting

### Website shows 404 error
**Solution**: Ensure error document is set to `index.html` in Storage Account → Static website

### Services/About pages show blank
**Solution**: 
1. Clear browser cache (Ctrl+Shift+Delete)
2. Try incognito window
3. Check browser console for errors (F12)

### Domain not working after 24 hours
**Solution**:
1. Verify CNAME in GoDaddy DNS points to CDN endpoint
2. Purge CDN cache
3. Clear browser cache
4. Wait additional 24 hours for full propagation

### HTTPS not available
**Solution**:
1. Ensure custom domain is added to CDN
2. Wait 15+ minutes for SSL certificate provisioning
3. Refresh CDN endpoint page

---

## 📊 Performance Tips

Your single-page site is super fast! To optimize further:

1. **Compress images**: Use online tools to reduce file sizes
2. **Monitor with Azure Insights**: Track page views and performance
3. **Enable CDN compression**: Automatically gzip your index.html
4. **Set cache headers**: Configure browser caching via Azure

---

## 🎉 You're Done!

Your website is now:
- ✅ Single index.html file (super simple)
- ✅ Hosted on Azure Blob Storage (reliable & affordable)
- ✅ Connected to your GoDaddy domain (professional!)
- ✅ HTTPS secured (green lock in URL bar)
- ✅ Globally distributed (fast via CDN)

**Cost**: ~$1-2/month total 🚀
