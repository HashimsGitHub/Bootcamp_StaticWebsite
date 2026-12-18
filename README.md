# APERTURE | Nature in Focus

## High School Summer Training — Build and Publish a Website

In this activity, you will customize a small business photography website and publish it on the internet using Microsoft Azure Blob Storage.

You will learn how HTML, CSS and JavaScript work together, how cloud storage can host a simple website, and how a custom domain can display your website.

## What is included?

APERTURE is a responsive, single-page nature photography website featuring:

- A large photographic hero banner.
- Three landscape images displayed in a carousel.
- Three portrait and square images displayed as cards.
- A working search bar that filters photographs by title and description.
- About and Contact sections with sample business contact details.
- HTML, CSS and JavaScript in a single file.

No backend, database, login, web server or additional software packages are required.

## 1. Project files

Rename the provided `APERTURE_Small_Business.html` file to `index.html`.

```text
aperture/
├── index.html
└── README.md
```

The HTML file contains three main parts:

| Technology | Purpose |
| --- | --- |
| HTML | Defines the website content and structure. |
| CSS | Controls colours, fonts, layout and responsive design. |
| JavaScript | Makes the carousel and search bar interactive. |

All photographs are already hosted in Azure Blob Storage, so no local images folder is needed.

## 2. Open and test your website

1. Open the project folder in Visual Studio Code or another text editor.
2. Double-click `index.html` to open it in your web browser.
3. Select the navigation links and try the carousel arrows.
4. Search for words such as `ocean`, `winter`, `autumn` or `heather`.
5. Click **Clear search** to restore the complete collection.
6. Resize your browser window to see how the website adapts to a smaller screen.

You need an internet connection to display the cloud-hosted photographs.

## 3. Customize your website

Open `index.html` in your text editor and try making the following changes:

- Change the business name and hero headline.
- Modify the colours and fonts in the `<style>` section.
- Edit the photograph titles and descriptions.
- Update the About section.
- Replace the sample contact details with fictional business information for your training project.

Save the file and refresh the browser after each change. Do not publish your personal address, private telephone number or other sensitive information.

### Photograph collection

The existing images use the following Azure Blob Storage folder:

```text
https://aiwebcontent.blob.core.windows.net/staticwebsite/images/
```

| Filename | Title | Display |
| --- | --- | --- |
| HeroImage.webp | The northern lights | Hero banner |
| image1.webp | Coastal Serenity | Landscape carousel |
| image5.webp | Where the Ocean Meets the Land | Landscape carousel |
| image6.webp | Winter Stillness | Landscape carousel |
| image2.webp | The Solitary Tree | Portrait card |
| image3.webp | Autumn Reflections | Portrait card |
| image4.webp | A Field of Heather | Square image card |

You may use these existing images or replace them with your own photographs that you have permission to publish.

## 4. Publish your website to Azure Blob Storage

For this training activity, the website will be hosted directly inside a normal Azure Blob Storage container. There is no need to enable the Azure Static website feature or configure additional hosting services.

### Step 1 — Create a Storage Account

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Open **Storage accounts**.
3. Create a Storage Account, or select the account provided by your instructor.
4. Choose a unique account name using lowercase letters and numbers.

### Step 2 — Allow public access to the website

1. Open the Storage Account.
2. Under **Settings**, open **Configuration**.
3. Enable **Allow Blob anonymous access**, if permitted by your instructor.
4. Save the settings.

Use an account dedicated to public training website files. If your school or organization blocks public access, ask your instructor for assistance rather than changing security policies. Never upload private documents or credentials to a public container.

### Step 3 — Create a container

1. Under **Data storage**, select **Containers**.
2. Select the option to add a new container.
3. Give it a name such as `aperture` or the project name assigned by your instructor.
4. Set its anonymous access level to **Blob** (public read for individual blobs only).
5. Create the container.

With Blob-level anonymous access, visitors may read files when they know the file URL, but cannot anonymously list the contents of the container.

If your instructor has already created a suitable public container, use that container and continue to Step 4.

### Step 4 — Upload index.html

1. Open the container you created.
2. Select **Upload**.
3. Choose your customized `index.html` file.
4. Upload the file.
5. Open the uploaded blob and check its properties. The **Content-Type** should be `text/html`. If the browser downloads the file instead of displaying it, check the content type and ensure the content disposition is not set to download as an attachment.

### Step 5 — Open your live website

Copy the blob URL displayed in the Azure portal. Your website URL will follow this format:

```text
https://YOUR-ACCOUNT.blob.core.windows.net/YOUR-CONTAINER/index.html
```

For example:

```text
https://studentstorage123.blob.core.windows.net/aperture/index.html
```

Replace the example account and container names with your actual names.

Paste the full URL into a private browser window and check that the website opens without an Azure sign-in prompt.

**Important:** Include `index.html` in the URL. A normal blob container does not automatically load an index page when you visit the container URL.

Congratulations! Your website is now hosted in the cloud and can be accessed using its public blob URL.

## 5. Optional — Upload your own images

If you want to use your own photographs:

1. Upload the image files to your public container, optionally using an `images` folder.
2. Copy each image's public blob URL.
3. Replace the corresponding image `src` value in `index.html`.
4. Save and upload the updated HTML file to the same container, replacing the old file.

Example:

```html
<img
  src="https://YOUR-ACCOUNT.blob.core.windows.net/YOUR-CONTAINER/images/image1.webp"
  alt="A beautiful coastal landscape">
```

## 6. Optional — Custom domain using masked URL forwarding

Instead of sharing the long Azure Blob Storage URL, you can use an existing GoDaddy domain with **Forward with masking**. Visitors will see your custom domain in their browser's address bar while the forwarding service displays your Azure-hosted webpage.

For example:

```text
Your custom domain:
https://www.yourdomain.com

Forwarding destination:
https://YOUR-ACCOUNT.blob.core.windows.net/YOUR-CONTAINER/index.html
```

### Configure GoDaddy forwarding

1. Sign in to [GoDaddy](https://www.godaddy.com) using the domain owner's account.
2. Open the domain in your Domain Portfolio.
3. Go to **DNS**, then **Forwarding**.
4. Add forwarding for the domain or for a subdomain such as `www`.
5. Choose HTTPS for the destination and enter the full Azure Blob Storage URL, including `index.html`.
6. Select **Forward with masking** as the forwarding type.
7. Continue and enter the requested website details, for example:
   - **Title:** APERTURE | Nature in Focus
   - **Description:** A student-created nature photography website.
   - **Keywords:** photography, nature, landscape, student project
8. Save the forwarding settings.
9. Allow time for DNS changes to propagate, which may take up to 48 hours.
10. Open the custom domain and verify that it displays your website and that the browser address bar retains the custom domain. Check HTTPS and test the carousel and search.

If the domain already hosts a website or email service, ask the domain owner or instructor before changing domain settings or nameservers.

Masked forwarding is suitable for a simple training demonstration, but it does not turn the custom domain into the actual Azure hosting endpoint. The webpage is displayed through the forwarding service, which can affect search engine visibility and compatibility. Some destinations do not support masking. If it does not display correctly, use the original direct Azure URL (or standard forwarding without masking, which displays the Azure destination URL).

## 7. Final checklist

- [ ] My website has a customized business name and content.
- [ ] My website works on a desktop and mobile screen.
- [ ] The carousel and search bar work.
- [ ] All images load correctly.
- [ ] I have uploaded `index.html` to a normal public Azure Blob container.
- [ ] The complete public Azure blob URL opens without signing in.
- [ ] I have not published private personal information or secrets.
- [ ] If using a custom domain, I have tested masked forwarding.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Azure URL shows 403 or an authorization error | Verify that the instructor permits public blob access at the storage account level and that the container uses Blob-level anonymous read access. |
| Azure URL shows 404 | Check the account name, container name and exact filename, including `index.html`. |
| Browser downloads the HTML file | Confirm the uploaded blob's Content-Type is `text/html` and its content disposition is not attachment. |
| Images do not appear | Open the image URL directly and check the filename and public access. |
| My changes are not visible | Replace the old HTML blob and refresh the browser. |
| Custom domain does not work | Check the forwarding destination, DNS propagation and HTTPS. Test the original Azure URL separately. |

## Helpful links

- [Microsoft Learn — Allow anonymous read access to Azure blobs](https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-configure)
- [GoDaddy — Forward my domain](https://www.godaddy.com/help/forward-my-godaddy-domain-12123)
- [GoDaddy — Understand domain forwarding types](https://www.godaddy.com/en-au/help/what-forwarding-types-are-available-2376)
- [Azure pricing calculator](https://azure.microsoft.com/en-us/pricing/calculator/)

Azure Storage usage may incur charges. Use the resources provided by your instructor and remove unneeded training resources after the course.
