PLANTOASIS — CLOUDFLARE PAGES DEPLOY PACKAGE
===========================================

This is the website deployment package. It includes index.html, style.css, script.js and optimized assets/images WebP files. The original photos are supplied separately in PlantOasis-Original-Photos-Backup.zip.

DEPLOY
------
1. Keep a backup of the currently live Cloudflare Pages site before replacing anything.
2. Upload/deploy the CONTENTS of this ZIP to the same Cloudflare Pages project.
3. index.html must remain at the deployment root.
4. Keep assets/images/ in its current location.
5. After deployment, test the homepage, every plant card, photo galleries, mobile menu and WhatsApp enquiry form.

IMAGE REPAIR
------------
The uploaded source archive did not include the assets/images/ directory expected by its HTML/CSS/JavaScript. This package creates that directory, generates WebP files from the supplied photos, and updates the galleries to show only photographs that were actually supplied. A few unavailable Wax Palm/Coconut Palm large variants use the closest supplied category photo; no new plant photographs were fabricated.

ADMIN DASHBOARD
---------------
This package does not yet include a live admin dashboard. The current website is static HTML. A secure mobile admin that changes content for all visitors needs server-side storage and authentication, such as Cloudflare Pages Functions + D1/R2, or a CMS. It cannot safely be achieved with localStorage or a front-end-only password. Cloudflare project/account setup and a private admin authentication method must be configured before that stage. Do not put API secrets in public JavaScript.
