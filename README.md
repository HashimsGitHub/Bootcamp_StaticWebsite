# APERTURE | Nature in Focus

APERTURE is an elegant, responsive single-page photography website for a small business. It showcases six original nature photographs, with a northern-lights hero banner, a landscape carousel, a collection of portrait and square photographs, and basic business information.

The entire website consists of one HTML file with embedded CSS and vanilla JavaScript. Photographs are hosted in Azure Blob Storage.

## Features

- Single-page navigation to Portfolio, About and Contact sections.
- Full-width hero banner with responsive layout.
- Landscape carousel with previous/next controls, position indicators, keyboard arrow controls and mobile swipe support.
- Responsive photograph cards for portrait and square images.
- Descriptive titles, captions and alternative text for each photograph.
- Navigation search bar that filters photograph titles, descriptions and alternative text across both collections.
- Generic business address, telephone, email and business hours.
- No Bootstrap, external JavaScript libraries, backend, contact form, authentication, database, payments or shopping cart.

## Project structure

```text
aperture/
├── index.html    # Complete website (HTML, CSS and JavaScript)
└── README.md     # Setup, customization and deployment instructions
```

The delivered website file is named `APERTURE_Small_Business.html`. Rename it to `index.html` for deployment, or configure the hosting service to use its original filename.

There is no local images folder required. All seven images (including the hero banner) are loaded from the existing Azure Blob Storage URLs.

## Photograph collection

Image base URL:

```text
https://aiwebcontent.blob.core.windows.net/staticwebsite/images/
```

| Image filename | Title | Display |
| --- | --- | --- |
| HeroImage.webp | The northern lights | Hero banner |
| image1.webp | Coastal Serenity | Landscape carousel |
| image5.webp | Where the Ocean Meets the Land | Landscape carousel |
| image6.webp | Winter Stillness | Landscape carousel |
| image2.webp | The Solitary Tree | Portrait card |
| image3.webp | Autumn Reflections | Portrait card |
| image4.webp | A Field of Heather | Square image card |

The original Azure images are retained. No additional photographs need to be downloaded or uploaded if the existing URLs remain accessible.

## Run locally

### Option 1: Open the HTML file

Open `index.html` (or `APERTURE_Small_Business.html`) directly in a web browser. Internet access is needed for the Azure-hosted photographs.

### Option 2: Serve the website locally

From the project directory, run:

```bash
python3 -m http.server 8000
```

Visit <http://localhost:8000/> after renaming the website file to `index.html`. If you retain the original filename, open <http://localhost:8000/APERTURE_Small_Business.html>.

No package installation or build process is required.

## Using the website

- Click Portfolio, About or Contact to navigate to the relevant section.
- Use the carousel arrows or indicators to view the three landscape photographs. On touchscreens, swipe left or right. When a carousel control has keyboard focus, the left and right arrow keys also work.
- Scroll down to view the portrait and detail collection.
- Enter a term such as `winter`, `ocean`, `autumn` or `heather` in the search field. Search is case-insensitive and updates the available photographs as you type. Press Search to jump to the filtered gallery, or Clear search to restore the collection.

## Customize

All changes can be made in the single HTML file using a text editor such as Visual Studio Code.

| What to change | Where to edit |
| --- | --- |
| Business name, page title and description | Header, navigation, About section, footer and HTML metadata |
| Colours, typography and responsive styling | Embedded `<style>` section |
| Hero image and headline | `#home` section |
| Images, titles, captions and alternative text | `#landscapeCarousel` and `#portraits` sections |
| Generic business contact details | `#contact` section |
| Carousel and search behavior | Embedded `<script>` section |

### Update contact information

Replace the sample address, email, telephone number and business hours in the Contact section with your own business information. The contact details are informational; the site does not send enquiries or store customer data.

### Use your own Azure Storage Account for images

1. Create or select an Azure Storage Account and a container for your public website images.
2. Upload the seven WebP files using the original filenames, or rename them and update the corresponding image URLs in the HTML.
3. Ensure each image URL is publicly readable for site visitors. For a normal blob container, use the appropriate public read configuration if permitted; alternatively, serve public images from a static website's public endpoint.
4. Replace the image base URL in all seven `src` attributes with your own image folder URL.
5. Check every image in a private browser window before publishing.

Example:

```html
<img
  src="https://YOUR-ACCOUNT.blob.core.windows.net/YOUR-CONTAINER/images/image1.webp"
  alt="Rocky coastline and sea arch at sunset">
```

Use only public website assets in the public image container. Do not embed storage account keys, credentials or private access tokens in the HTML.

## Deploy to Azure Storage

1. Sign in to the Azure portal and create or select a Storage Account.
2. Open **Static website** under the storage account's data management settings.
3. Enable static website hosting and set **Index document name** to `index.html`.
4. Leave the error document unset unless you have created a separate custom error page. The website uses anchor links rather than client-side page routing, so an SPA fallback is not needed.
5. Save the settings. Azure creates a special container named `$web`.
6. Rename `APERTURE_Small_Business.html` to `index.html` and upload it to the root of the `$web` container.
7. Copy the Primary endpoint from the Static website settings and open it in a browser.

Example website URL:

```text
https://YOUR-ACCOUNT.zXX.web.core.windows.net/
```

Use the actual endpoint displayed in your Azure portal. The existing Blob Storage image URLs work independently of where the HTML is hosted, provided they are accessible.

### Optional: GoDaddy custom domain with HTTPS

The Azure-provided static website endpoint already supports HTTPS. A custom domain is optional.

For a new Azure-based custom-domain deployment with HTTPS, consider Azure Front Door Standard or Premium:

1. Create an Azure Front Door profile and endpoint.
2. Configure the Storage Account's **static website endpoint** as the origin, matching the origin host header to that endpoint.
3. Configure a route to the origin and verify that the Front Door endpoint displays the website.
4. Add your custom domain (for example, `www.yourdomain.com`) in Front Door.
5. In GoDaddy DNS, create the domain-validation record and CNAME record requested by Front Door. Use the exact DNS values shown in the Azure portal.
6. Associate the domain with the route and complete HTTPS certificate provisioning.
7. Verify that `https://www.yourdomain.com` loads correctly.

**Important:** Azure CDN Standard from Microsoft (classic) no longer supports new profiles or custom domain onboarding. Use the current Front Door documentation rather than creating a classic CDN profile for a new website.

### Cost considerations

- Azure Storage charges depend on storage consumption, requests and outbound data.
- A custom domain involves registrar fees.
- Azure Front Door has separate pricing and can substantially increase monthly costs. It is not required for hosting via the default Azure static website endpoint.
- Check the Azure pricing calculator for your region and anticipated usage instead of relying on a fixed monthly cost estimate.

## Deployment checklist

Before uploading:

- [ ] Rename the HTML file to `index.html`.
- [ ] Replace sample address, email, telephone and business hours.
- [ ] Confirm the existing image URLs are publicly accessible.
- [ ] Test all navigation links.
- [ ] Test carousel arrows, indicators and mobile swipe.
- [ ] Test search, including a term with no matches and clearing the search.
- [ ] Check desktop and mobile layouts.

After uploading:

- [ ] Verify the Azure static website endpoint.
- [ ] Confirm that the hero and six collection photographs load.
- [ ] Confirm the carousel, search and contact details work as intended.
- [ ] If a custom domain is configured, verify DNS resolution and HTTPS.
- [ ] Test on multiple browsers and mobile devices.

## Troubleshooting

| Issue | What to check |
| --- | --- |
| Homepage returns 404 | Confirm the exact index filename and that it is uploaded to the root of `$web`. Azure blob paths are case-sensitive. |
| Missing photographs | Open the image URL directly. Check the account, container, image path, filename case and public read access. |
| Search or carousel does not respond | Ensure JavaScript is enabled and the embedded script has not been removed or corrupted. Check the browser developer console for errors. |
| Changes are not visible | Refresh without cache or open a private window. If using Front Door caching, purge the updated content if needed. |
| Custom domain does not load | Check DNS validation, CNAME mapping, Front Door route association and DNS propagation. |
| Custom domain HTTPS fails | Check that the Front Door certificate is provisioned and associated with the domain. |

## References

- [Azure Storage static website hosting](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website)
- [Host a static website in Azure Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-static-website-how-to)
- [Azure Front Door custom domain setup](https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/how-to-add-custom-domain)
- [Azure Front Door and classic CDN migration FAQ](https://learn.microsoft.com/en-us/azure/frontdoor/migration-faq)
- [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/)
- [GoDaddy: Add a CNAME record](https://www.godaddy.com/help/add-a-cname-record-19236)
