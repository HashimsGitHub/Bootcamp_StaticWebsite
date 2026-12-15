# Azure Blob Storage + GoDaddy Domain Setup Guide

Your website is now a **single `index.html` page** that works perfectly with Azure Blob Storage static website hosting!

## ✅ What Changed
- **Before**: 3 separate HTML files (index.html, services.html, aboutus.html)
- **Now**: 1 single index.html with JavaScript-based page navigation
- **Result**: Clean URLs without `.html` extensions + perfect for Azure hosting

---

## 🚀 Step 1: Set Up Azure Blob Storage

### 1.1 Create a Storage Account
1. Go to [Azure Portal](https://portal.azure.com)
2. Click **Create a resource** → Search for **Storage account**
3. Configure:
   - **Subscription**: Your Azure subscription
   - **Resource Group**: Create new or use existing
   - **Storage account name**: `yoursitename` (must be lowercase, no dashes)
   - **Region**: Choose closest to your users
   - **Performance**: Standard
   - **Redundancy**: Locally-redundant storage (LRS) is fine for static sites
4. Click **Review + Create** → **Create**

### 1.2 Enable Static Website Hosting
1. Once created, go to your Storage account
2. Left sidebar → **Data management** → **Static website**
3. Click **Enabled**
4. Configure:
   - **Index document name**: `index.html`
   - **Error document path**: `index.html` (this redirects 404s to index.html, essential for SPA routing!)
5. Click **Save**

You'll see your **Primary endpoint URL** (e.g., `https://yoursitename.z5.web.core.windows.net`)

---

## 📤 Step 2: Upload Your Website Files to Azure

### Option A: Azure Portal (Easy for beginners)
1. In Storage account → **Data management** → **Containers**
2. Click **$web** container (auto-created by Static website)
3. Click **Upload**
4. Upload **only** `index.html` (you don't need the other .html files anymore!)
5. Optionally upload `images/` folder if you have local images

### Option B: Azure CLI (Faster for future updates)
```bash
# Install Azure CLI if you haven't: https://learn.microsoft.com/en-us/cli/azure/install-azure-cli

# Login to Azure
az login

# Upload files (replace with your storage account name)
az storage blob upload-batch \
  -d '$web' \
  -s . \
  --account-name yoursitename

# Or upload just index.html
az storage blob upload \
  -c '$web' \
  -n 'index.html' \
  -f 'index.html' \
  --account-name yoursitename
```

### Option C: Azure Storage Explorer (GUI)
1. Download [Azure Storage Explorer](https://azure.microsoft.com/en-us/features/storage-explorer/)
2. Connect to your storage account
3. Navigate to **$web** container
4. Drag & drop your `index.html` file

---

## 🌐 Step 3: Connect Your GoDaddy Domain

### 3.1 Get Your Azure CDN Endpoint (Recommended for custom domains)

**Why CDN?** Azure Blob Storage doesn't directly support HTTPS with custom domains. Use Azure CDN:

1. In Storage account → **Security + networking** → **Azure CDN**
2. Click **Create new CDN profile**
   - **Name**: `aperture-cdn` (or your site name)
   - **Pricing tier**: Standard Microsoft (cheapest)
3. Click **Create**
4. Once created, go to **CDN profile** → **Endpoints**
5. Copy your **Endpoint hostname** (e.g., `yoursitename.azureedge.net`)

### 3.2 Configure DNS on GoDaddy

1. Go to [GoDaddy.com](https://www.godaddy.com) → **My Products** → **Domain**
2. Click **DNS** next to your domain
3. Find **CNAME Records** section
4. Add or edit a CNAME:
   - **Name**: `www` (or leave blank for root domain)
   - **Value**: Your Azure CDN hostname (`yoursitename.azureedge.net`)
   - **TTL**: 3600 (default)
5. Click **Save**

### 3.3 Add Custom Domain to Azure CDN

1. Back in Azure CDN → Your endpoint
2. Left sidebar → **Settings** → **Custom domains**
3. Click **Add custom domain**
4. Enter your domain (e.g., `www.yourdomain.com`)
5. Click **Add**
6. Azure will verify the CNAME
7. Once verified, enable **HTTPS** (Azure handles the SSL certificate automatically!)

---

## 🔒 Step 4: Enable HTTPS

Your domain should auto-enable HTTPS within 24 hours of custom domain setup. To check:

1. CDN endpoint → **Custom domains**
2. Click your domain
3. Toggle **HTTPS** to **On** if available
4. Wait for provisioning (usually 5-15 minutes)

---

## ✨ How the Single-Page Website Works

Your new `index.html` uses **JavaScript-based client-side routing**:

```
User clicks "Services" 
  → JavaScript hides portfolio section
  → JavaScript shows services section  
  → URL changes to yourdomain.com/#services
  → No page reload needed!
```

**Benefits:**
- Lightning-fast navigation (no server requests)
- Single file = cheaper hosting
- Perfect SEO-friendly setup
- Mobile-friendly with Bootstrap

---

## 🛠️ Maintenance & Updates

### Upload New Content
```bash
# Update index.html
az storage blob upload \
  -c '$web' \
  -n 'index.html' \
  -f 'index.html' \
  --account-name yoursitename \
  --overwrite
```

### Purge CDN Cache (after updates)
```bash
# Wait 5-10 minutes for changes to propagate, or force purge:
az cdn endpoint purge \
  --resource-group yourresourcegroup \
  --profile-name aperture-cdn \
  --name yoursitename \
  --content-paths "/*"
```

---

## 📊 Estimated Costs

| Service | Cost | Notes |
|---------|------|-------|
| Azure Storage Account | ~$0.02/month | For tiny sites |
| Azure CDN (Standard) | ~$0.08/GB | First 1GB usually free tier |
| GoDaddy Domain | ~$10-15/year | Your existing domain |
| **Total** | **~$1-2/month** | Very affordable! |

---

## 🎯 Final Checklist

- [ ] Storage account created in Azure
- [ ] Static website hosting enabled
- [ ] `index.html` uploaded to `$web` container
- [ ] CDN profile created
- [ ] CNAME record added to GoDaddy DNS
- [ ] Custom domain linked to CDN endpoint
- [ ] HTTPS enabled
- [ ] Test: Visit `https://yourdomain.com` → Click through all pages
- [ ] Verify URL bar shows same domain (no .html extensions!)

---

## 🐛 Troubleshooting

### "My domain shows 404"
- Wait 24 hours for DNS propagation
- Check GoDaddy CNAME points to correct CDN hostname
- Clear browser cache (Ctrl+Shift+Delete)

### "HTTPS not working"
- Verify custom domain is added to CDN
- Wait 15+ minutes for SSL certificate provisioning
- Check Azure CDN endpoint status

### "Changes not showing"
- Purge CDN cache (see Maintenance section)
- Clear browser cache
- Try different browser/incognito window

### "Services/About page not loading"
- Ensure error document is set to `index.html` (critical for SPA routing!)
- Check browser console for JavaScript errors (F12 → Console tab)

---

## 📚 Additional Resources

- [Azure Static Website Hosting](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website)
- [Azure CDN Custom Domains](https://learn.microsoft.com/en-us/azure/cdn/cdn-map-content-to-custom-domain)
- [GoDaddy CNAME Setup](https://www.godaddy.com/help/add-a-cname-record-19236)

---

**Your site is now production-ready! 🎉**
