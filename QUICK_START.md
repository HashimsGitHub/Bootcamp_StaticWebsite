# 🚀 Quick Start: Deploy to Azure + GoDaddy in 15 Minutes

## What You Have Now
✅ Single `index.html` file (~13KB) with your entire website  
✅ No external CSS or JS dependencies (everything embedded)  
✅ Client-side routing (Portfolio → Services → About Us)  
✅ Mobile-responsive  

## The Fastest Path to Live

### ⏱️ Minute 1-5: Create Azure Account & Storage
```bash
# Option A: Use Azure Portal (easiest)
1. Go to https://portal.azure.com
2. Click "Create a resource" → "Storage account"
3. Fill in details:
   - Resource group: Create new
   - Storage account name: yoursitename (lowercase, no dashes)
   - Region: Pick one close to you
4. Click "Review + create" → "Create"
5. Wait for deployment (usually <1 minute)
```

### ⏱️ Minute 6-8: Enable Static Website & Upload
```
1. Find your storage account
2. Left menu → "Static website" (under "Data management")
3. Click "Enabled"
4. Index document: index.html
5. Error document: index.html ⚠️ IMPORTANT!
6. Click "Save"
7. Click "$web" container
8. Click "Upload" → Select your index.html
9. Done! You now have a URL like: https://yoursitename.z5.web.core.windows.net
```

### ⏱️ Minute 9-12: Create CDN
```
1. Storage account → "Azure CDN" (left menu)
2. Create new CDN profile:
   - Name: aperture-cdn
   - Pricing tier: Standard Microsoft
3. Click "Create"
4. Wait 2-3 minutes for provisioning
5. Go to CDN Endpoint → Copy the hostname (yoursitename.azureedge.net)
```

### ⏱️ Minute 13-15: Connect GoDaddy Domain
```
1. GoDaddy.com → My Products → Domain → DNS
2. Find "CNAME Records"
3. Add or edit:
   - Name: www
   - Value: yoursitename.azureedge.net (from step above)
   - TTL: 3600
4. Save
5. Wait 24 hours for DNS propagation
```

---

## Testing It Works

### Immediate (Before GoDaddy DNS updates)
```
Test: Visit https://yoursitename.z5.web.core.windows.net
Expected:
  ✅ Portfolio page loads
  ✅ Click "Services" → page switches
  ✅ Click "About Us" → page switches
  ✅ Carousel works
  ✅ Search works
```

### After 24 Hours (After GoDaddy DNS updates)
```
Test: Visit https://www.yourdomain.com
Expected:
  ✅ Website loads
  ✅ All navigation works
  ✅ HTTPS shows green lock
  ✅ Navigation uses fragments such as #services (no separate .html pages)
```

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Cannot find yoursitename" | Use lowercase name without dashes |
| 404 error on homepage | Verify error document = index.html in Static website settings |
| Services/About page broken | Clear browser cache (Ctrl+Shift+Delete) |
| Domain doesn't work after 24h | Verify CNAME in GoDaddy points to CDN hostname |
| No HTTPS lock icon | Wait 15 min for SSL cert, then enable HTTPS in CDN |

---

## Cost Breakdown

| Service | Cost |
|---------|------|
| Azure Storage Account | $0.02/month |
| Azure CDN (first few GB free) | ~$0.08/GB |
| GoDaddy Domain | ~$10/year |
| **TOTAL** | **~$1-2/month** |

---

## What Was Changed from Your Original Site?

**Before**: 3 files + separate CSS/JS
```
index.html (homepage)
services.html (services page)
aboutus.html (about page)
style.css (styling)
script.js (functionality)
data.js (product data)
```

**After**: 1 single file
```
index.html (everything - 13KB)
```

**How it works**: JavaScript switches between sections without reloading the page

---

## Next Steps After Going Live

1. **Monitor performance**: Azure Portal → Application Insights
2. **Update content**: Edit index.html locally, re-upload to `$web` container
3. **Custom branding**: Replace APERTURE with your brand, update content
4. **Analytics**: Consider adding Google Analytics (optional)

---

## Need Help?

📖 Full guide: See `AZURE_GODADDY_SETUP.md`  
✅ Deployment checklist: See `DEPLOYMENT_CHECKLIST.md`  
🔗 Azure docs: https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website  

---

**You're ready! Good luck! 🎉**
