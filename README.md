# 📸 APERTURE | Professional Photography Website

A modern, responsive single-page website template for small businesses—now optimized for **Azure Blob Storage** and **GoDaddy domain hosting**!

> ✨ **100% Single-Page Application (SPA)** – All pages (Portfolio, Services, About Us) in ONE index.html file  
> 🚀 **Blazing Fast** – No page reloads, instant navigation  
> 💰 **Ultra Affordable** – Host on Azure for $1-2/month  
> ✅ **No .html Extensions** – URLs look professional with just your domain  
> 🔒 **HTTPS Ready** – SSL included automatically

> ⚠️ **This is an informational website template, NOT an e-commerce site.** No payment processing or shopping cart. Perfect for student projects with no PCI-DSS compliance required!

## 🚀 Deploy to Azure + GoDaddy (15 Minutes!)

**Your website is now ready to host on Azure Blob Storage!**

### Quick Links
- 📖 **[QUICK_START.md](QUICK_START.md)** – 15-minute setup guide
- 🏗️ **[ARCHITECTURE.md](ARCHITECTURE.md)** – How the SPA routing works
- 📋 **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** – Testing & verification
- 🔧 **[AZURE_GODADDY_SETUP.md](AZURE_GODADDY_SETUP.md)** – Detailed instructions

### What Makes This Special?

**Before (Multi-Page Website):**
```
index.html + services.html + aboutus.html + style.css + script.js + data.js
(6 separate files = complex hosting, slow navigation)
```

**After (Single-Page Application):**
```
index.html ONLY (13KB - everything included!)
(1 file = simple hosting, instant navigation)
```

### How URLs Work

```
✅ User visits: https://www.yourdomain.com
✅ Clicks "Services" → Section changes instantly, URL stays same
✅ Clicks "About Us" → Section changes instantly, URL stays same
✅ NO .html extensions EVER appear in URL bar

Result: Professional, clean URLs! 🎉
```

### Cost Comparison

| Hosting | Monthly Cost | Setup Time |
|---------|-------------|------------|
| Shared Hosting | $5-15 | 30 minutes |
| **Azure Blob Storage + CDN** | **$1-2** | **15 minutes** |
| VPS | $3-10 | 1 hour |

**You'll save money AND get faster performance!**

---

## 🎯 Quick Start Guide

### Step 1: Identify Your Business Content
- **Business Name** – What is your business called?
- **Tagline** – A short description of what you do
- **Services/Products** – What do you offer? (e.g., cakes, photos, services)
- **Contact Info** – Email and availability

### Step 2: Edit index.html

Since everything is now in ONE file, you only need to edit `index.html`. Open it in your text editor and find these sections:

#### Business Branding (Near the top)
```html
<title>APERTURE | Professional Photography</title>  <!-- Change this -->
<a class="navbar-brand fw-bold" href="#">📷 APERTURE</a>  <!-- Change this -->
```

#### Navigation Menu
```html
<li class="nav-item"><a class="nav-link" href="#" onclick="showPage('portfolio'); return false;">Portfolio</a></li>
<li class="nav-item"><a class="nav-link" href="#" onclick="showPage('services'); return false;">Services</a></li>
<li class="nav-item"><a class="nav-link" href="#" onclick="showPage('about'); return false;">About Us</a></li>
```

#### Portfolio Page (First section)
```html
<h1 class="display-4 fw-bold">APERTURE</h1>
<p class="lead col-lg-6">Capturing moments that matter...</p>
```

#### Services Page (Product data)
Find this section at the bottom:
```javascript
const PRODUCTS = [
  { name: "Image 1", description: "...", image: "https://..." },
  // Add or modify your products here
];
```

#### About Page
```html
<h1 class="display-4 fw-bold">About Us</h1>
<h2 class="mb-4">Our Story</h2>
<h3 class="mt-5 mb-3">Our Mission</h3>
<!-- Edit text, email, phone, address here -->
```

#### Footer
```html
<h5>📧 Email</h5>
<p><a href="mailto:hello@aperture.com">hello@aperture.com</a></p>  <!-- Change -->
<h5>📞 Phone</h5>
<p><a href="tel:+1234567890">+1 (234) 567-8900</a></p>  <!-- Change -->
```

### Step 3: Customize for Your Business Type

**For Bakery/Food Business:**
- Change "Portfolio" → "Menu", "Services" → "Gallery"
- Update products to: Chocolate Layer Cake, Vanilla Cupcakes, Sourdough Bread, etc.
- Change hero background: Replace `seed/photography` with `seed/bakery` or `seed/food`

**For Photography:**
- Keep: Portfolio, Services, About Us
- Update products to: Wedding Photography, Portrait Sessions, Corporate Events, etc.
- Hero text: "Capturing moments that matter" ✅ Already perfect!

**For Plumbing/Trades:**
- Change "Portfolio" → "Gallery", "Services" → "Services" (keep it)
- Update products to: Pipe Repair, Installation, Emergency Service, etc.
- Hero background: Replace with `seed/plumbing` or `seed/tools`

**For Consulting/Professional:**
- Keep: Portfolio → "Services", Services → "Solutions", About Us
- Update products to: Business Strategy, Marketing Plan, Financial Review, etc.
- Hero background: Replace with `seed/business` or `seed/office`

### Step 4: Deploy to Azure

👉 **Follow [QUICK_START.md](QUICK_START.md) for step-by-step deployment!**

It takes just 15 minutes:
1. Create Azure Storage Account (5 min)
2. Upload index.html (1 min)
3. Create Azure CDN (5 min)
4. Update GoDaddy DNS (2 min)
5. Wait for DNS propagation (24 hours, but test immediately!)



## 📁 File Structure

```
Bootcamp_StaticWebsite/
├── index.html                    # ✨ Your entire website (13KB - all-in-one!)
├── 404.html                      # Azure error page
├── images/                       # Optional: Local images folder
│
├── 📚 DOCUMENTATION (choose one):
├── QUICK_START.md               # 15-minute Azure setup guide
├── AZURE_GODADDY_SETUP.md       # Detailed setup with explanations
├── ARCHITECTURE.md              # How the single-page routing works
└── DEPLOYMENT_CHECKLIST.md      # Testing & verification checklist
```

**What You Deploy to Azure:**
- ✅ `index.html` (required - your website)
- ✅ `404.html` (optional but recommended)
- ✅ `images/` folder (only if you use local images)

**What You DON'T Upload:**
- ❌ ~~aboutus.html~~ (old file, no longer needed)
- ❌ ~~services.html~~ (old file, no longer needed)  
- ❌ ~~style.css~~ (embedded in index.html)
- ❌ ~~script.js~~ (embedded in index.html)
- ❌ ~~data.js~~ (embedded in index.html)

## 🎨 Key Customization Areas

| Component | Location in index.html | What to Change |
|-----------|------------------------|-----------------|
| Business Name & Icon | Top of file (navbar-brand) | "APERTURE" and emoji |
| Page Titles | Each section `<h1>` tag | "Portfolio", "About Us", etc. |
| Product/Service List | Bottom of file (PRODUCTS array) | Your offerings |
| Portfolio Carousel | First carousel section | Images & captions |
| Contact Email | Footer section | hello@aperture.com |
| Contact Phone | Footer section | +1 (234) 567-8900 |
| Business Address | Footer section | Full address |
| Hours | Footer section | Operating hours |
| Hero Background | Inside `<style>` tag | Photography-related URL |

**All in ONE file!** No need to edit multiple files anymore. 🎉

## 🛠️ Features

✅ **Single File Deployment** – Just index.html, nothing else needed!  
✅ **Client-Side Routing** – Portfolio → Services → About Us without page reloads  
✅ **Responsive Design** – Works on mobile, tablet, and desktop  
✅ **Search Functionality** – Customers can filter services/products  
✅ **Image Carousel** – Showcase your best work  
✅ **Service Cards** – Display all offerings in an organized grid  
✅ **Bootstrap 5** – Modern design framework (cached from CDN)  
✅ **Azure-Optimized** – Perfect for Blob Storage hosting  
✅ **HTTPS Ready** – SSL included automatically with CDN  
✅ **Lightning Fast** – <100ms page navigation (no server requests)  
✅ **No Backend Required** – Static file, no server code needed  
✅ **No E-Commerce** – Information-only site (no PCI-DSS compliance!)  
✅ **Professional URLs** – No .html extensions in browser bar  
  

## 🚀 Deployment

### Local Testing
```bash
# Open index.html in your browser
# Windows: Double-click index.html
# Mac/Linux: Right-click → Open with → Browser

# Or run a local server:
python3 -m http.server 8000
# Visit http://localhost:8000
```

### Deploy to Azure + GoDaddy (Recommended)
👉 **[Follow QUICK_START.md](QUICK_START.md)** – 15 minutes to live!

**What you get:**
- Custom domain with HTTPS (green lock 🔒)
- Global CDN for fast worldwide access
- 99.95% uptime
- Only $1-2/month

### Other Free Hosting Options
- **GitHub Pages** – Free, unlimited, no custom domain support
- **Netlify** – Free tier with custom domain support
- **Vercel** – Free tier optimized for SPAs
- **Replit** – Free tier for prototyping

## 🎓 Single-Page Application (SPA) Explained

**What makes it different:**

| Aspect | Traditional Website | Your SPA |
|--------|-------------------|----------|
| Files | 6+ (HTML, CSS, JS, etc) | 1 (index.html) |
| Navigation | Reloads entire page | Swaps sections instantly |
| URL bar | Changes (services.html, about.html) | Stays the same |
| Speed | 2-5 seconds per click | <100ms per click |
| File size | 20-50KB total | 13KB total |
| Hosting complexity | Medium | Simple |
| Cost to host | $5-15/month | $1-2/month |
| SEO | Good | Good |
| Mobile experience | Average | Excellent |

**How the magic works:**

```javascript
// When user clicks "Services":
function showPage(pageName) {
  // Hide all pages
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Show only the clicked page
  document.getElementById(pageName).classList.add('active');
  
  // No network request! All data already loaded.
  // No page reload! Instant switch!
}
```

All three pages (Portfolio, Services, About) are hidden in the HTML, and JavaScript switches between them. Users stay on the same URL the whole time!

## 📝 Tips for Customization

1. **Search & Replace in Your Editor:**
   - Find: `APERTURE` → Replace: Your Business Name
   - Find: `📷` → Replace: Your Business Emoji
   - Find: `hello@aperture.com` → Replace: Your Email
   - Find: `photography` → Replace: Your Industry
   - Find: `Professional Photography` → Replace: Your Tagline

2. **Product Data:**
   - Scroll to the bottom of `index.html`
   - Find the `PRODUCTS` array
   - Replace with your services (3-6 items work best)

3. **Images:**
   - For quick testing, use: https://picsum.photos/seed/yourtype/600/400
   - Replace `yourtype` with: `bakery`, `restaurant`, `salon`, `tools`, etc.
   - Later, upload your own images to `images/` folder and update URLs

4. **Testing:**
   - Open index.html in browser
   - Click each navigation link
   - Try the search box
   - Test on mobile (F12 → Toggle device toolbar)

## ✨ Examples: Before & After

### Photography Studio (Original)
```html
<title>APERTURE | Professional Photography</title>
📷 APERTURE
"Capturing moments that matter"
Services: Wedding, Portrait, Event, Family
Email: hello@aperture.com
```

### Bakery (Customized)
```html
<title>SWEET TREATS | Artisan Bakery</title>
🧁 SWEET TREATS
"Baked fresh daily with love"
Services: Layer Cakes, Cupcakes, Bread, Cookies
Email: orders@sweettreats.com
```

### Plumbing Company (Customized)
```html
<title>EXPERT PLUMBING | 24/7 Service</title>
🔧 EXPERT PLUMBING
"Fast, reliable, affordable"
Services: Pipe Repair, Installation, Emergency, Inspection
Email: service@expertplumbing.com
```

**The structure stays the same, only the text changes!**

## 📞 Getting Help

**Documentation Files:**
- 📖 [QUICK_START.md](QUICK_START.md) – 15-minute Azure setup
- 🏗️ [ARCHITECTURE.md](ARCHITECTURE.md) – How the routing works
- 📋 [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) – Testing guide
- 🔧 [AZURE_GODADDY_SETUP.md](AZURE_GODADDY_SETUP.md) – Detailed instructions
- 📝 [SUMMARY.txt](SUMMARY.txt) – Quick reference

**External Resources:**
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3/) – Component customization
- [Azure Static Website](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website) – Official guide
- [GoDaddy DNS Help](https://www.godaddy.com/help/add-a-cname-record-19236) – Domain setup
- [Picsum Photos](https://picsum.photos/) – Free placeholder images

## 📄 License

Free to use and modify for any business purpose. No attribution required.
