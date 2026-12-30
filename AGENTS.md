<!-- BEGIN:nextjs-agent-rules -->
# Multi-Version & Multi-Tenant E-Commerce Platform Implementation Guide (BD Dropship)

This project is a multi-version, multi-tenant e-commerce and dropshipping platform that is also provisioned per-client using `npm run new-client -- <slug> "<Store Name>"`. It customizes storefronts for different clients by selecting and combining versioned UI components (Navbars, Heros, Footers, Product Cards, Product Details, Auth Pages, and Splash Screens).

## 1. Project Architecture
- **Component Versioning:** The platform supports multiple versions of core UI components:
  - **Navbars:** `v1` – `v5`
  - **Heros:** `v1` – `v6` (`v6` = Coverflow Slider)
  - **Product Cards:** `v1` – `v6` (`v3` = Compact Plus-Icon Card with Share & Quick Update)
  - **Product Details:** `v1` – `v6` (`v6` = 1:1 Sticky Image, Micro-Zoom 3.0x, Left Vertical Thumbnails, Details/Reviews Tabs)
  - **Footers:** `v1` – `v5`
  - **Auth Pages (Login & Register):** `v1` (Classic Card), `v2` (Animated Photo Wall — single `uiTemplates.authPage` selector)
  - **Splash Screens:** `v1` – `v8` (`v8` = Flipping Petals, pure CSS, zero logo/branding overlay)
- **Registry Pattern:** Variations are registered and selected dynamically via `src/components/templates/Registry.tsx`, `ServerRegistry.tsx`, `AuthRegistry.tsx`, and `SplashScreenRegistry.tsx`. Always follow the established registration pattern when adding or modifying component versions.

## 2. Visual Identity & Styling
- **Dynamic Themes:** Always use CSS variables (defined in `src/app/theme.css`) for branding and styling. Do not hardcode hex codes or color names directly.
- **Strict Dynamic Theming & Typography:** No hardcoded static color classes (e.g., `bg-emerald-950`, `text-emerald-400`) or hardcoded fonts may be used in layout templates or component screens. All custom components and pages must reference theme-relative classes or variables (e.g. `bg-primary`, `text-primary-foreground`, `font-body`, `font-logo`) tied to `src/app/theme.css` so that the theme palette and body/logo typography can be changed dynamically by the `super_admin` from the System Design configuration panel.
- **Aesthetic Quality:** Maintain high-quality visual standards across all versions of the components.

## 3. Technical Stack & Tools
- **Framework:** Next.js (App Router, TypeScript).
- **Styling:** Tailwind CSS.
- **UI Components:** shadcn/ui.
- **Toasts:** Use **shadcn/ui Sonner** (`sonner`) for toast notifications.
- **Alerts:** Use **SweetAlert2** for all administrative confirmations and success/error notifications. Avoid native browser `alert()` or `confirm()`.
- **Icons:** Use `lucide-react`.
- **Database:** MongoDB (Mongoose).
- **Media Storage:** Cloudflare R2 (`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `NEXT_PUBLIC_R2_PUBLIC_URL`).

## 4. System Design Page Constraints
- **Preserve Functionality:** All existing functionalities of the System Design page (`/admin/system-design`) must remain completely unchanged and preserved in future updates.
- **Auto Super Admin & Client Admin Rule:** The email address `imranshuvo101@gmail.com` must be automatically registered/configured as `super_admin` in the system, and the client's `NEXT_PUBLIC_SUPPORT_EMAIL` (from `.env.<client>`) must be seeded/configured as `admin` in the `users` collection. This rule/configuration must never be modified or removed.
- **Admin Assignment Workflow:** Both `admin` and `super_admin` are permitted to assign the `admin` role to users using only their email address from the user management page.
- **Project Expiration Setting:** The `super_admin` must be able to set the project's expiration date from the System Design page (`/admin/system-design`), and this functionality must remain fully functional.

## 5. Client Provisioning & Seeding Rules (`npm run new-client`)
When provisioning or seeding any new client from `.env.<client>` (generated via `npm run new-client -- <slug> "<Store Name>"` using `.env.provisioner`):
- **Always Use Client `.env.<client>` URI:** Read `MONGODB_URI`, `R2_*`, `NEXT_PUBLIC_STORE_NAME`, `NEXT_PUBLIC_SUPPORT_EMAIL`, `NEXT_PUBLIC_SUPPORT_PHONE`, and `NEXT_PUBLIC_GUEST_EMAIL_DOMAIN` directly from the client's `.env.<client>` file — never seed into the wrong database.
- **Guest Email Domain Rule:** Guest checkout (`api/orders`), Manual Order (`ManualOrderDialog`), Abandoned Cart conversion, and Registration (`api/register` guest upgrade/merge) MUST use `NEXT_PUBLIC_GUEST_EMAIL_DOMAIN` (fallback `guest.<NEXT_PUBLIC_ROOT_DOMAIN>` or `guest.local`), never a hardcoded brand domain.
- **Category Seeding Limit:** Seed only **5 relevant categories** (with matching images from `public/assets/images`) instead of seeding a large number of categories/subcategories. Category names must be concise (**1–2 words** max, e.g. `Routers`, `Fiber Optic`, `Switches`, `Accessories`, `Power Backup`).
- **Product Seeding Standard:** Seed **6 products under each of the 5 categories (30 products total)** using relevant images from `public/assets/images`, with realistic titles, descriptions, SKUs, stock, and prices. Ensure `isMotherProduct: true` and `isApprovedByAdmin: true` on Mother Catalog products, and distribute them as:
  - **10** products in New Arrivals (`isNewArrival: true`)
  - **10** products in Featured Collections (`isFeatured: true`)
  - **10** products in Flash Sale (`isFlashSale: true` with discounted `salePrice`)
- **Default UI & Logo Configuration:** Seed `GlobalSettings.uiTemplates` with `layout: 'v1'`, `navbar: 'v1'`, `hero: 'v1'` (or `'v6'` if requested), `productCard: 'v3'`, `productDetail: 'v6'` (or `'v1'`), `authPage: 'v1'` (or `'v2'`), `splashScreen: 'v1'` (or `'v8'`), `logoFont: 'geist'`, `bodyFont: 'geist'`, and `logoShape: 'rounded'` (Rounded Logo Style ON).
- **Storefront Settings, Social Links & SEO Seeding:** Always seed `GlobalSettings` with the client's real business details:
  - `brandName` & `contact` (`phone`, `email`, `address`)
  - `socialLinks` (`whatsapp`, `facebook`, and any provided `instagram`, `youtube`, `messenger` URLs) + `floatingContact` (`showWhatsapp: true`, `showPhone: true`)
  - `footerDescription` & `marqueeText` tailored to the client's business niche
  - `metaTitle` & `metaDescription` (SEO-friendly title and description for the brand)
  - `deliveryChargeInsideDhaka`, `deliveryChargeOutsideDhaka`, and `freeDeliveryThreshold` (if provided)
- **Brands & FAQs Seeding:** Seed relevant `Brand` entries (matching the client's niche) and at least **5 realistic `FAQ` items** covering shipping, warranty/returns, payment, and order tracking.
- **Super Admin Note:** Always seed the full client `.env.<client>` file content into `GlobalSettings.superAdminNote`.
- **Banner Prompt Generation (`prompts.md`):** Whenever provisioning a new client, automatically write tailored, niche-specific AI banner prompts into `prompts.md`:
  - **3 Hero Banners** (`21:9` aspect ratio) and **2 Promo Banners** (`16:10` aspect ratio — Left & Right).
  - Every prompt MUST specify **100% full-bleed continuous edge-to-edge real-world editorial photography** with natural shallow depth of field (bokeh) — **no split-screen, no solid color side blocks, and no flat panels** — with crisp readable headline, subtitle, and Call-to-Action (CTA) button floating over the softly blurred part of the live scene.
- **Local Assets vs. Cloudflare R2 Upload Rule:**
  - **Local `public/assets/images` ONLY (No R2 Upload):** For all demo/seed categories, products, and default banners, ALWAYS pick **git-tracked** relative paths from `public/assets/images/...` (verified via `git ls-files public/assets/images`) and **NEVER upload them to Cloudflare R2**.
  - **Upload to Cloudflare R2 ONLY for External Client Assets (outside `public/assets/images`):**
    - **Logo:** Upload the client's provided logo image to Cloudflare R2 (`<client-slug>/logo.<ext>`) and save the public CDN URL in `GlobalSettings.logoUrl`.
    - **Hero Banners:** When the client provides generated hero banners (outside `public/assets/images`), upload them to Cloudflare R2 (`<client-slug>/hero-banner-1.webp`, etc.), replace the `banners` collection, and link every banner (`link` and `primaryBtnLink`) to `'/shop'`.
    - **Promo Banners:** When the 2 generated promo banners are ready, upload them to Cloudflare R2 (`<client-slug>/promo-banner-left.webp` and `<client-slug>/promo-banner-right.webp`) and save them in `GlobalSettings.promoBanners` (`left` & `right`) with `link: '/shop'` and `isActive: true`.
    - **Client Product Images:** Whenever the client provides real product photos from outside `public/assets/images`, upload them to Cloudflare R2 (`<client-slug>/<product-slug>.<ext>`) and seed those products with accurate Bengali/English titles, detailed descriptions, and realistic prices.
- **No Pre-Set Password for Seeded Client Admins:** When seeding a client `admin` user in MongoDB, **NEVER set a default `password` field** unless explicitly requested — leave `password` unset so the admin can log in directly and set their own password.
- **Custom Domain & Dedicated R2 Onboarding Rule (When Client Gives Domain Access):**
  Whenever a client provides custom domain access (`<domain>`, e.g. `bddropship.com`), automatically perform all of the following steps in order:
  1. **Update `.env` (`.env.<client>` / `.env.local`):**
     - `NEXT_PUBLIC_STORE_NAME=<Store Name>`
     - `NEXT_PUBLIC_ROOT_DOMAIN=<domain>`
     - `NEXTAUTH_URL=https://www.<domain>`
     - `NEXT_PUBLIC_API_URL=https://www.<domain>`
     - `NEXT_PUBLIC_APP_URL=https://www.<domain>`
     - `NEXT_PUBLIC_GUEST_EMAIL_DOMAIN=<slug>-guest.com`
     - `R2_BUCKET_NAME="<slug>-media"`
     - `NEXT_PUBLIC_R2_PUBLIC_URL="https://cdn.<domain>"`
     - `CLOUDFLARE_ZONE_ID=<domain Cloudflare Zone ID>`
  2. **Create Dedicated Cloudflare R2 Bucket, Custom Domain & CORS Policy (via API):**
     - Create R2 bucket `<slug>-media`.
     - Attach & enable custom domain `cdn.<domain>` on that bucket.
     - Apply the standard CORS policy: `[{"AllowedOrigins":["*"],"AllowedMethods":["GET","HEAD","PUT","POST","DELETE"],"AllowedHeaders":["*"],"ExposeHeaders":[],"MaxAgeSeconds":3600}]`.
  3. **Cloudflare Zone SSL/TLS & AI Crawl Control Configuration (via Cloudflare API or Dashboard):**
     - **SSL/TLS Encryption Mode (`/ssl-tls/configuration`):** Verify encryption mode is `Full` (or Automatic SSL currently running `Full`). If not `Full`, switch it to `Full`.
     - **Always Use HTTPS (`/ssl-tls/edge-certificates`):** Turn **ON** `Always Use HTTPS` (redirects all `http://` requests to `https://`).
     - **AI Crawl Control → Overview (`/ai/overview`):** Check **Enable Bot Preference Sync** and ensure it is toggled **ON**.
     - **AI Crawl Control → Security (`/ai/security`):** Block all AI/other crawlers and keep **ONLY `Googlebot` (Google — Search Engine Crawler)** **UNBLOCKED**.
     - **WAF Custom Security Rule (`/security/security-rules`):** Create an **Active** custom rule with Action = **Block**:
       - **Rule Name:** `Block Scanners and Junk Paths`
       - **Expression:** `(http.request.uri.path contains ".php") or (http.request.uri.path contains "/wp-") or (http.request.uri.path contains "/.env") or (http.request.uri.path contains "/.git") or (http.request.uri.path contains "/xmlrpc")`
       - **Action:** `Block` | **Status:** `Active`
     - **Bot Fight Mode (`/security/settings`):** Turn **ON** `Bot fight mode` (detects and challenges bot traffic on the domain).
     - **Speed → Content Optimization (`/speed/optimization`):** Turn **ON** `Speed Brain`, `Cloudflare Fonts`, `Early Hints`, `Smart Hints` (if available), and `Rocket Loader™`.
     - **Speed → Protocol Optimization (`/speed/optimization`):** Ensure `Brotli`, `HTTP/3 (with QUIC)`, and `0-RTT Connection Resumption` are **ON**.
     - **Caching → Configuration (`/caching/configuration`):** Set `Browser Cache TTL` to **`Respect Existing Headers`** (`value: 0` via API).
     - **Caching → Tiered Cache (`/caching/tiered-cache`):** Turn **ON** `Tiered Cache Topology` (`Smart Tiered Cache`).
     - **Caching → Cache Rules (`/caching/rules`):**
       - **Rule 1 — `Storefront Cache` (Multi-Vendor):**
         - **Expression:** `not (starts_with(http.request.uri.path, "/api") or starts_with(http.request.uri.path, "/admin") or http.request.uri.path eq "/reseller" or starts_with(http.request.uri.path, "/reseller/") or starts_with(http.request.uri.path, "/reseller-dashboard") or starts_with(http.request.uri.path, "/reseller-panel") or http.request.uri.path eq "/dashboard" or starts_with(http.request.uri.path, "/dashboard/") or starts_with(http.request.uri.path, "/checkout") or starts_with(http.request.uri.path, "/track-order") or starts_with(http.request.uri.path, "/login") or starts_with(http.request.uri.path, "/register") or starts_with(http.request.uri.path, "/forgot-password") or starts_with(http.request.uri.path, "/reset-password")) and not (http.request.uri.query contains "_rsc") and not any(http.request.headers["rsc"][*] ne "") and not any(http.request.headers["next-router-prefetch"][*] ne "")`
         - **Cache Eligibility:** `Eligible for cache`
         - **Edge TTL:** `Ignore cache-control header and use this TTL` → `1 year`
         - **Browser TTL:** `Bypass cache` | **Status:** `Active`
       - **Rule 2 — `Cache Static Assets` (All Projects):**
         - **Expression:** `(starts_with(http.request.uri.path, "/_next/static/")) or (starts_with(http.request.uri.path, "/assets/")) or (starts_with(http.request.uri.path, "/icons/")) or (http.request.uri.path.extension in {"webp" "png" "jpg" "jpeg" "svg" "ico" "woff" "woff2" "ttf" "css" "js"} and not starts_with(http.request.uri.path, "/api/"))`
         - **Cache Eligibility:** `Eligible for cache`
         - **Edge TTL:** `Ignore cache-control header and use this TTL` → `1 year`
         - **Browser TTL:** `Respect origin TTL` | **Status:** `Active`
  4. **Replace `GlobalSettings.superAdminNote` on `/admin/system-design`:**
     - Remove/overwrite any old note in `GlobalSettings.superAdminNote` in MongoDB and seed the **updated `.env` content** so the System Design admin note always matches the live configuration.
- **Automated Vercel + Cloudflare Domain & Subdomain Setup Rule:**
  Whenever adding a custom domain or subdomain to a Vercel project and configuring its DNS on Cloudflare (using the connected Vercel MCP and Cloudflare MCP):
  1. **Add Domain/Subdomain to Vercel:** Call `add_project_domain` on the target Vercel project and inspect the returned DNS requirements (`A` / `CNAME`) and any `verification` records (such as `TXT` `_vercel` / `vc-domain-verify=...`).
  2. **Add Cloudflare DNS Records (`Proxied: OFF` Initially):**
     - If Vercel requires a `TXT` ownership verification record, add that `TXT` record in Cloudflare DNS.
     - Add the required `A` / `CNAME` record in Cloudflare DNS with **`proxied: false` (Grey Cloud / DNS Only)** so Vercel can verify DNS and issue the SSL certificate cleanly.
  3. **Verify Domain & SSL Propagation on Vercel:** Call `verify_project_domain` and `get_domain_config` until `verified: true`, `misconfigured: false`, and SSL is active/propagated.
  4. **Enable Cloudflare Proxy (`Proxied: ON`):** Once Vercel verification and SSL propagation succeed, update the `A` / `CNAME` record in Cloudflare DNS to **`proxied: true` (Orange Cloud)**.
  5. **Purge Cloudflare Cache & Confirm Live:** Run Cloudflare cache purge (`purge_everything: true`) on the zone and verify the domain/subdomain responds successfully over `HTTPS`.
<!-- END:nextjs-agent-rules -->

---

# Multi-Tenant & Dropshipping Standard Operating Procedures (SOP)

## 1. Multi-Tenant / Dropshipping Scope Isolation
- Every database query in reseller storefront contexts MUST include a logical partition key filtering by the appropriate `resellerId` / `tenantId`.
- Never mix data access between different resellers. Verify this in middleware/routing rewrite rules.

## 2. Product Synchronization & Webhook Guidelines
- Product updates from the Mother Catalog must be queued using Redis + BullMQ where configured.
- Ensure proper logging of synchronization status and retry mechanism in background workers to maintain sync integrity.

## 3. Financial Transaction Safety
- Wallet balances (`wallets` collection) must be updated using atomicity operators in MongoDB (e.g., `$inc`) to prevent race conditions during payout or order processing.
- Write a corresponding entry in the `transactions` ledger for every financial change.

## 4. Third-Party Integrations
- All API keys and integration credentials (bKash, Nagad, Stripe, Courier APIs) must be fetched dynamically based on the reseller/tenant context rather than utilizing static environment variables, unless configuring the Mother system.
