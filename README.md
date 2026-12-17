# APERTURE | Photography Website

A simple, responsive single-page website template for a small business. Everything (HTML, CSS, JavaScript) lives in one `index.html` file, built with Bootstrap 5.

- Client-side navigation between Portfolio, Services, and About Us
- No `.html` extensions in URLs
- Mobile responsive
- Works with Azure Blob Storage static hosting and GoDaddy custom domains
- HTTPS ready
- Informational only (no payments or shopping cart)

## Run locally

Open `index.html` in your browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. Click each navigation link, try the search box in Services, and test on mobile (F12 → Toggle device toolbar).

## Customize

Edit `index.html`:

- Business name and title (top of the file)
- Navigation links and section headings
- `PRODUCTS` array (bottom of the file) for your services (3–6 items work best)
- Footer contact details and hours
- Hero background image

## Deploy to Azure + GoDaddy

1. **Create an Azure Storage Account** (name: lowercase, no dashes).
2. **Enable static website hosting**:
   - Index document: `index.html`
   - Error document: `index.html` (required for SPA routing)
3. **Upload `index.html`** (and optionally `404.html`) to the `$web` container. Upload `images/` only if you use local images.
4. **Create an Azure CDN** (Standard Microsoft pricing tier) for HTTPS and a custom domain.
5. **Update GoDaddy DNS**: add a CNAME record `www` → `yoursitename.azureedge.net`.
6. **Wait for DNS propagation** (up to 24 hours).

Expected result: https://www.yourdomain.com loads the Portfolio page, navigation works, and the HTTPS lock is shown.

Do not upload old multi-page files (`services.html`, `aboutus.html`, `style.css`, `script.js`, `data.js`); they are no longer used.

### Estimated cost

| Component | Cost/Month |
|-----------|-----------|
| Azure Storage | $0.02 |
| Azure CDN | $0.08 (first GB often free) |
| GoDaddy domain | ~$0.83 (from ~$10/year) |
| **Total** | **~$1–2** |

## Deployment checklist

Before uploading:

- [ ] Open `index.html` locally and click all navigation links
- [ ] Try the search box on the Services page
- [ ] Test on mobile layout

After uploading:

- [ ] Visit the Azure endpoint (`https://yoursitename.z5.web.core.windows.net`) and verify all pages and features
- [ ] After 24 hours, visit your domain and verify HTTPS (green lock)
- [ ] Test on multiple browsers

## Troubleshooting

- **404 on homepage**: confirm the error document is set to `index.html` in the static website settings.
- **Blank Services/About page after an update**: clear the browser cache (Ctrl+Shift+Delete) or use an incognito window.
- **Domain not working after 24 hours**:
  1. Confirm the GoDaddy CNAME points to the CDN endpoint.
  2. Check propagation with `nslookup www.yourdomain.com`.
  3. Wait another 24 hours, then try a different browser.
- **No HTTPS lock**:
  1. Confirm the custom domain is added to the CDN.
  2. Wait 15+ minutes for certificate provisioning.
  3. Enable HTTPS in the CDN custom domain settings.

## Resources

- [Azure Static Website hosting](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website)
- [Azure CDN custom domains](https://learn.microsoft.com/en-us/azure/cdn/cdn-map-content-to-custom-domain)
- [GoDaddy: add a CNAME record](https://www.godaddy.com/help/add-a-cname-record-19236)
- [Bootstrap 5 docs](https://getbootstrap.com/docs/5.3/)
- [Picsum Photos](https://picsum.photos/) (placeholder images)
