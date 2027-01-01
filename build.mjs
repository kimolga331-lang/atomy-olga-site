import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const siteUrl = "https://atomyastanashop.kz";
const outputDir = path.resolve("_site");
const catalogContext = { window: {} };
vm.runInNewContext(fs.readFileSync("catalog-data.js", "utf8"), catalogContext);
const products = catalogContext.window.catalogProducts;

if (!Array.isArray(products) || products.length === 0) {
  throw new Error("catalog-data.js did not provide any products");
}

fs.rmSync(outputDir, { recursive: true, force: true });
fs.mkdirSync(outputDir, { recursive: true });
for (const file of ["index.html", "product.html", "styles.css", "script.js", "catalog-data.js", "site-config.js", "CNAME", "business.html", "bestsellers.html", "tour.html", "office.html", "privacy.html", "terms.html", "returns.html", "admin.html"]) {
  fs.copyFileSync(file, path.join(outputDir, file));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + " ₸";
}

const template = fs.readFileSync("product.html", "utf8");
const productUrls = [];
for (const product of products) {
  const productPath = path.join(outputDir, "product", product.id, "index.html");
  const productUrl = `${siteUrl}/product/${encodeURIComponent(product.id)}/`;
  const title = `${product.name} — каталог Atomy Kazakhstan`;
  const description = `${product.name} от Atomy в категории «${product.category}». Заказать продукцию в Астане. ${product.price ? `Цена для участников ${formatPrice(product.price)}.` : "Уточните актуальную цену."} Код товара ${product.code}.`;
  const image = product.image.startsWith("//") ? `https:${product.image}` : product.image;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description,
    sku: product.code,
    image,
    brand: { "@type": "Brand", name: "Atomy" },
    url: productUrl,
    offers: product.price ? {
      "@type": "Offer",
      priceCurrency: "KZT",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: productUrl,
      availableDeliveryMethod: "https://schema.org/OnSitePickup",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: 0,
          currency: "KZT"
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "KZ",
          addressRegion: "Astana"
        },
        deliveryMethod: "https://schema.org/OnSitePickup"
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "KZ",
        merchantReturnLink: `${siteUrl}/returns.html`
      }
    } : undefined
  };
  const staticDetails = `
    <div class="detail-image"><img src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}"></div>
    <div class="detail-info">
      <a class="back-link" href="../../index.html#catalog">← Назад в каталог</a>
      <span class="product-category">${escapeHtml(product.category)}</span>
      <h1>${escapeHtml(product.name)} — купить в Астане</h1>
      ${product.price ? `<div class="detail-price"><span>Цена до регистрации</span><del>${formatPrice(product.oldPrice)}</del></div><div class="detail-price member-price"><span>Цена для участников</span><strong>${formatPrice(product.price)}</strong></div>` : `<div class="detail-price"><strong>Уточнить цену</strong></div>`}
      ${product.pv ? `<div class="pv-price">${new Intl.NumberFormat("ru-RU").format(product.pv)} PV</div>` : ""}
      <section class="description-panel" aria-labelledby="description-heading">
        <h2 id="description-heading">Описание товара</h2>
        <p>${escapeHtml(product.description)}</p>
        <p>Подробный состав, комплектацию и рекомендации производителя смотрите на упаковке. Чтобы уточнить наличие и характеристики, напишите Ольге.</p>
        <div class="product-code">Код товара: ${escapeHtml(product.code)}</div>
      </section>
      <a class="primary-button whatsapp-button" href="https://wa.me/77011456111?text=${encodeURIComponent(`Здравствуйте, Ольга! Хочу заказать товар: ${product.name}`)}" target="_blank" rel="noopener">Заказать прямо сейчас</a>
    </div>`;

  let page = template
    .replace("<title>Товар — ATOMY Kazakhstan</title>", `<title>${escapeHtml(title)}</title>`)
    .replaceAll('href="index.html', 'href="../../index.html')
    .replace('<link rel="stylesheet" href="styles.css?v=5">', `<meta name="description" content="${escapeHtml(description)}">\n  <meta name="robots" content="index,follow,max-image-preview:large">\n  <link rel="canonical" href="${productUrl}">\n  <meta property="og:type" content="product">\n  <meta property="og:title" content="${escapeHtml(title)}">\n  <meta property="og:description" content="${escapeHtml(description)}">\n  <meta property="og:url" content="${productUrl}">\n  <meta property="og:image" content="${escapeHtml(image)}">\n  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>\n  <link rel="stylesheet" href="../../styles.css?v=5">`)
    .replace('<script src="catalog-data.js?v=3"></script>', '<script src="../../catalog-data.js?v=3"></script>')
    .replace('<script src="site-config.js"></script>', '<script src="../../site-config.js"></script>')
    .replace('<script src="script.js?v=5"></script>', '<script src="../../script.js?v=5"></script>')
    .replace(/<div class="container product-detail-grid" id="product-detail">[\s\S]*?<\/div>/, `<div class="container product-detail-grid" id="product-detail">${staticDetails}\n  </div>`);

  if (page === template) {
    throw new Error(`Failed to generate SEO page for ${product.code}`);
  }
  fs.mkdirSync(path.dirname(productPath), { recursive: true });
  fs.writeFileSync(productPath, page, "utf8");
  productUrls.push(productUrl);
}

const staticPageUrls = ["business.html", "bestsellers.html", "tour.html", "office.html", "privacy.html", "terms.html", "returns.html", "admin.html"].map(file => `${siteUrl}/${file}`);
const sitemapEntries = [siteUrl + "/", ...staticPageUrls, ...productUrls].map(url => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n");
fs.writeFileSync(path.join(outputDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`, "utf8");
fs.writeFileSync(path.join(outputDir, "robots.txt"), `User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf8");
console.log(`Generated ${products.length} SEO product pages, sitemap.xml, and robots.txt`);
