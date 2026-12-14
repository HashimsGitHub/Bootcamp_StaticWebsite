# Business Static Website Template

A modern, responsive Bootstrap 5 website template for small businesses. Easily customize for any business type—photography studios, bakeries, plumbing services, consulting, or more.

> ⚠️ **This is an informational website template, NOT an e-commerce site.** It has no payment processing, shopping cart, or online ordering. Perfect for student projects—no PCI-DSS compliance required! To collect inquiries, customers see a "Learn More" button linking to your contact section.

## 🎯 Quick Start Guide

This template is designed to be AI-friendly and easy to customize. Here's how to adapt it for any business:

### Step 1: Identify Your Business Content
- **Business Name** – What is your business called?
- **Tagline** – A short description of what you do
- **Services/Products** – What do you offer? (e.g., cakes, photos, services)
- **Contact Info** – Email and availability

### Step 2: Update Core Files

#### `index.html` – Main Website Structure
1. **Title & Branding**
   - Line 6: Change `<title>` to your business name
   - Line 17: Update `<a class="navbar-brand">` with your business name and icon

2. **Navigation Menu**
   - Lines 22-26: Rename menu items (Portfolio, Gallery, Menu, etc.)
   - Update placeholder text in search box (line 27)

3. **Hero Section (Main Banner)**
   - Lines 36-40: Update headline and description
   - Line 41: Change button text ("View our services", "See the menu", etc.)

4. **Portfolio/Gallery Carousel**
   - Lines 45-70: Update carousel images, captions, and descriptions

5. **Services Section**
   - Line 76: Rename section title ("Photography Services", "Our Menu", etc.)

6. **Footer**
   - Lines 84-88: Update business name, email, and operating hours

#### `data.js` – Your Products/Services
Replace the `PRODUCTS` array with your offerings:

```javascript
const PRODUCTS = [
  { 
    name: "Service/Product Name", 
    description: "Brief description of what's included.", 
    image: "https://example.com/image.jpg" 
  },
  // Add more items...
];
```

**Note:** This template does *not* include pricing or e-commerce functionality. It's designed as an informational website for customers to learn about your services and contact you. No PCI-DSS compliance required! ✅

**Examples:**
- **Bakery**: Chocolate Layer Cake, Vanilla Cupcakes, Custom Cookies
- **Photography**: Wedding Photography, Portrait Sessions, Corporate Events
- **Consulting**: Business Strategy, Marketing Plan, Financial Review

#### `style.css` – Visual Branding
- Line 4: Change the hero background image URL
  - Replace `seed/photography` with your business type
  - Examples: `seed/bakery`, `seed/plumbing`, `seed/salon`, `seed/restaurant`
- Customize colors by modifying Bootstrap theme or adding CSS rules

### Step 3: Customize for Your Business Type

**For Bakery/Food Business:**
- Navigation: "Gallery", "Menu", "Contact"
- Hero text: "Baked fresh daily" or similar
- Services: Different cake types, cupcakes, bread, etc.
- Background image seed: `bakery`, `food`, `kitchen`

**For Photography:**
- Navigation: "Portfolio", "Services", "Contact"
- Hero text: "Capturing moments that matter"
- Services: Wedding, Portrait, Event, Family sessions
- Background image seed: `photography`, `camera`, `wedding`

**For Plumbing/Trades:**
- Navigation: "Services", "Gallery", "Contact"
- Hero text: "Expert plumbing solutions"
- Services: Pipe repair, Installation, Emergency service, etc.
- Background image seed: `tools`, `plumbing`, `construction`

**For Consulting/Professional Services:**
- Navigation: "Services", "About", "Contact"
- Hero text: "Expert guidance for your business"
- Services: Strategy consultation, Planning, Training, etc.
- Background image seed: `business`, `office`, `meeting`

## 📁 File Structure

```
Bootcamp_StaticWebsite/
├── index.html          # Main website page (customize branding & layout)
├── data.js             # Products/Services data (customize offerings)
├── style.css           # Styling (customize colors & hero background)
├── script.js           # Functionality (search, card generation - usually no changes needed)
├── images/             # Folder for custom images (optional)
└── README.md           # This file
```

## 🎨 Key Customization Areas

| Component | File | What to Change |
|-----------|------|-----------------|
| Business Name & Logo | `index.html` lines 6, 17 | Branding |
| Menu Items | `index.html` lines 22-26 | Navigation categories |
| Main Banner Text | `index.html` lines 36-40 | Headline & tagline |
| Carousel Photos | `index.html` lines 50-70 | Hero images & captions |
| Products/Services | `data.js` lines 2-8 | Your offerings & prices |
| Section Titles | `index.html` lines 45, 76 | "Gallery", "Menu", etc. |
| Background Image | `style.css` line 4 | Hero background theme |
| Contact Email | `index.html` line 86 | Business contact |
| Hours | `index.html` line 87 | Operating hours |

## 🛠️ Features

✅ **Responsive Design** – Works on mobile, tablet, and desktop  
✅ **Search Functionality** – Customers can filter services/products  
✅ **Image Carousel** – Showcase your best work  
✅ **Service Cards** – Display all offerings in an organized grid  
✅ **Bootstrap 5** – No build process needed, runs anywhere  
✅ **Easy to Customize** – All text changes in 2-3 files  
✅ **No E-Commerce** – Information-only site (no PCI-DSS compliance needed!)  
✅ **Free Placeholder Images** – Uses picsum.photos (replace with your own)  

## 🚀 Deployment

1. **Local Testing:**
   ```bash
   python3 -m http.server 8000
   ```
   Then visit: `http://localhost:8000`

2. **Free Hosting Options:**
   - GitHub Pages (free, unlimited)
   - Netlify (free tier available)
   - Vercel (free tier available)
   - Replit (free tier)

3. **Custom Domain:**
   Point your domain registrar to your hosting provider's nameservers

## 📝 Tips for AI-Assisted Customization

When working with an AI agent to customize this template:

1. **Be Specific About Your Business:**
   - "I run a wedding photography business"
   - "I sell homemade pastries and cakes"
   - "I offer bookkeeping and tax services"

2. **Provide Your Content:**
   - Business name, tagline, contact email
   - List of products/services and prices
   - Your availability/hours

3. **Ask for Specific Changes:**
   - "Update the data.js to include X, Y, Z services"
   - "Change the navigation to Portfolio, Services, Contact"
   - "Make the hero image photography-themed"

4. **Request Verification:**
   - "Review the site and check all links work"
   - "Make sure the data displays correctly on mobile"

## 📞 Support

- **Static files only** – No backend required
- **Bootstrap documentation:** https://getbootstrap.com/docs/5.3/
- **Image library:** https://picsum.photos/

## 📄 License

Free to use and modify for any business purpose.
