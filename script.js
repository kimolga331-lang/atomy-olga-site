const products = (window.catalogProducts || []).map(product => ({
  ...product,
  tags: [product.tag]
}));

const savedConfig = window.migrateAtomyAdminConfig(JSON.parse(localStorage.getItem("atomyAdminConfig") || "{}"));
const config = { phone: "77011456111", whatsappMessage: "Здравствуйте, Ольга! Хочу узнать подробнее о продукции Atomy и возможностях бизнеса", instagram: "https://www.instagram.com/kimolga331/", tiktok: "https://www.tiktok.com/@user1368774507142", youtube: "https://www.youtube.com/@ОльгаКим-озэ", ...(window.atomySiteConfig || {}), ...savedConfig };

const mobileShareButton = document.createElement("button");
mobileShareButton.className = "mobile-share-button";
mobileShareButton.type = "button";
mobileShareButton.setAttribute("aria-label", "Поделиться страницей");
mobileShareButton.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="m8.7 10.6 6.6-4.1M8.7 13.4l6.6 4.1"></path></svg><span>Поделиться</span>`;
mobileShareButton.addEventListener("click", async () => {
  const url = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
  const data = { title: document.title, text: document.title, url };
  if (typeof navigator.share === "function") {
    try {
      await navigator.share(data);
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Page sharing failed; opening WhatsApp as a fallback.", error);
    }
  }
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(`${data.title} ${url}`)}`;
  window.location.assign(whatsappShareUrl);
});
document.body.appendChild(mobileShareButton);

function whatsappUrl(message) {
  return `https://wa.me/${config.phone}?text=${encodeURIComponent(message || config.whatsappMessage)}`;
}

document.querySelectorAll(".wa-config").forEach(link => {
  link.href = whatsappUrl();
  link.target = "_blank";
  link.rel = "noopener";
});

document.querySelectorAll(".social-top a, .footer-social a, .social-grid a").forEach(link => {
  const label = link.getAttribute("aria-label") || link.textContent.trim();
  if (/instagram/i.test(label) || link.classList.contains("instagram")) link.href = config.instagram;
  if (/tiktok/i.test(label) || link.classList.contains("tiktok")) link.href = config.tiktok;
  if (/youtube/i.test(label) || link.classList.contains("youtube")) link.href = config.youtube;
  link.target = "_blank";
  link.rel = "noopener";
});

const ownerPhoto = document.getElementById("owner-photo");
if (ownerPhoto && config.ownerPhoto) {
  ownerPhoto.style.backgroundImage = `linear-gradient(rgba(9,40,71,.08),rgba(9,40,71,.28)),url("${config.ownerPhoto}")`;
  ownerPhoto.querySelector("span")?.remove();
}

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + " ₸";
}

function formatPV(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " PV";
}

function cardPriceMarkup(product) {
  if (!product.price) return '<div class="card-price"><strong>Уточнить цену</strong></div>';
  return `
    <div class="card-price">
      <div class="card-price-row"><span>Цена до регистрации</span><del>${formatPrice(product.oldPrice)}</del></div>
      <div class="card-price-row member-price"><span>Цена для участников</span><strong>${formatPrice(product.price)}</strong></div>
    </div>
    ${product.pv ? `<div class="card-pv">${formatPV(product.pv)}</div>` : ""}
  `;
}

function priceMarkup(product) {
  if (!product.price) return '<div class="detail-price"><strong>Уточнить цену</strong></div>';
  return `
	<div class="detail-price">
	  <span>Цена до регистрации</span>
	  <del>${formatPrice(product.oldPrice)}</del>
	</div>
	<div class="detail-price member-price">
	  <span>Цена для участников</span>
	  <strong>${formatPrice(product.price)}</strong>
	</div>
	${product.pv ? `<div class="pv-price">${formatPV(product.pv)}</div>` : ""}
  `;
}

function productDescription(product) {
  if (product.code === "F00523") {
	return [
	  "Набор зубных паст Atomy для ежедневной гигиены полости рта. В составе указаны бразильский прополис, мёд, ксилит и экстракт зелёного чая; содержание фтора — 663 ppm.",
	  "Набор содержит четыре зубные пасты. Объём и полную информацию о составе конкретной упаковки проверьте на маркировке товара.",
	  "Используйте по инструкции на упаковке. При чувствительности к компонентам ориентируйтесь на состав и рекомендации стоматолога."
	];
  }

  const descriptions = {
	"Здоровье": [
	  "Товар относится к категории «Здоровье» каталога ATOMY. Название и изображение помогают определить позицию; подробные сведения о составе, форме выпуска и количестве в упаковке указаны на маркировке производителя.",
	  "Перед применением изучите состав, способ применения, ограничения и срок годности на упаковке. Если есть хронические заболевания, принимаете лекарства, беременны или кормите грудью, обсудите применение со специалистом.",
	  "Товары этой категории не заменяют полноценное питание и медицинскую помощь. Чтобы уточнить конкретную комплектацию или наличие, напишите Ольге в WhatsApp."
	],
	"Красота": [
	  `«${product.name}» — косметический товар из каталога ATOMY. Он представлен в категории «Красота»; назначение отдельных средств и состав следует сверять с информацией производителя на упаковке.`,
	  "При выборе обратите внимание на тип средства, объём и указанный способ применения. Используйте продукт согласно инструкции; при индивидуальной чувствительности проверьте состав и прекратите применение при нежелательной реакции.",
	  "Если нужно подобрать средство или уточнить, что входит в комплект, свяжитесь с Ольгой до оформления заказа."
	],
	"Личная гигиена": [
	  `«${product.name}» — товар для повседневного ухода из категории «Личная гигиена». Точное назначение, состав и количество предметов в комплекте смотрите на заводской упаковке.`,
	  "Для корректного использования следуйте инструкции производителя и проверьте маркировку перед применением. Учитывайте индивидуальную чувствительность к компонентам.",
	  "Если название комплекта не раскрывает его состав полностью, Ольга поможет уточнить комплектацию и актуальное наличие."
	],
	"Товары для жизни": [
	  `«${product.name}» относится к категории товаров для дома и повседневного использования ATOMY. Сведения о материале или составе, объёме и назначении смотрите на упаковке конкретного товара.`,
	  "Перед использованием проверьте инструкцию и меры предосторожности производителя. Для бытовых средств соблюдайте указанные условия применения и хранения; не смешивайте средства, если это не разрешено инструкцией.",
	  "Уточнить комплектацию, наличие или доставку можно у Ольги в WhatsApp."
	],
	"Продукты питания": [
	  `«${product.name}» — продукт из раздела питания каталога ATOMY. Состав, массу или количество порций, пищевую ценность и условия хранения проверяйте на маркировке производителя.`,
	  "Перед употреблением ознакомьтесь с составом и аллергенами на упаковке, а также соблюдайте указанные условия хранения и приготовления.",
	  "Если требуется уточнить состав или наличие конкретной упаковки, напишите Ольге в WhatsApp."
	],
	"Другое": [
	  `«${product.name}» — позиция из каталога ATOMY. На странице указаны доступные каталожные сведения: категория, изображение, цена и PV.`,
	  "Полное описание, характеристики, состав комплекта и рекомендации производителя зависят от конкретного товара. Сверяйте их с маркировкой или уточните у Ольги перед заказом.",
	  "Для проверки наличия и получения дополнительной информации напишите Ольге в WhatsApp."
	]
  };

  return descriptions[product.category] || descriptions["Другое"];
}

const grid = document.getElementById("product-grid");
const emptyState = document.getElementById("empty-state");

function render(items) {
  if (!grid) return;
  grid.innerHTML = items.map(product => `
	<article class="product-card">
	  <a href="product/${product.id}/" class="product-link">
		<div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
		<div class="product-info">
		  <span class="product-category">${product.category}</span>
		  <h3>${product.name}</h3>
		  ${cardPriceMarkup(product)}
		</div>
	  </a>
	</article>
  `).join("");
  emptyState.hidden = items.length !== 0;
  if (items.length === 0) {
    emptyState.textContent = currentFilter === "aza-mall"
      ? "В каталоге пока нет товаров AZA MALL. Уточните ассортимент у Ольги."
      : currentFilter
        ? "В этой категории пока нет товаров."
        : "По вашему запросу ничего не найдено.";
  } else {
    emptyState.textContent = "По вашему запросу ничего не найдено.";
  }
}

let currentFilter = "";
render(products);

const bestsellers = document.getElementById("bestseller-grid");
if (bestsellers) {
  const bestsellerProducts = (config.bestsellerIds || [])
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);
  bestsellers.innerHTML = (bestsellerProducts.length ? bestsellerProducts : products.slice(0, 5)).map(product => `
    <article class="product-card">
      <a href="product/${product.id}/" class="product-link">
        <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          ${cardPriceMarkup(product)}
        </div>
      </a>
    </article>
  `).join("");
}

function saveRecentProduct(id) {
  const key = "atomyRecentProducts";
  const recent = JSON.parse(localStorage.getItem(key) || "[]").filter(item => item !== id);
  localStorage.setItem(key, JSON.stringify([id, ...recent].slice(0, 8)));
}

const recentGrid = document.getElementById("recent-grid");
if (recentGrid) {
  const recentIds = JSON.parse(localStorage.getItem("atomyRecentProducts") || "[]");
  const recentProducts = recentIds.map(id => products.find(product => product.id === id)).filter(Boolean);
  if (!recentProducts.length) {
    document.getElementById("recently-viewed").hidden = true;
  } else {
    recentGrid.innerHTML = recentProducts.map(product => `
      <article class="product-card">
        <a href="product/${product.id}/" class="product-link">
          <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
          <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3>${product.name}</h3>
            ${cardPriceMarkup(product)}
          </div>
        </a>
      </article>
    `).join("");
  }
}

const initialSearch = new URLSearchParams(window.location.search).get("search");
if (initialSearch && grid) {
  currentFilter = "";
  const searchField = document.getElementById("search-input");
  if (searchField) searchField.value = initialSearch;
  const filtered = products.filter(product =>
    `${product.name} ${product.category}`.toLowerCase().includes(initialSearch.toLowerCase())
  );
  render(filtered);
}

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
if (searchForm && searchInput) {
  searchForm.addEventListener("submit", event => {
	event.preventDefault();
	const query = searchInput.value.trim().toLowerCase();
	if (!grid) {
	  const catalogPath = window.location.pathname.includes("/product/") ? "../../index.html" : "index.html";
	  window.location.href = `${catalogPath}?search=${encodeURIComponent(query)}#catalog`;
	  return;
	}
    currentFilter = "";
	render(query ? products.filter(product => `${product.name} ${product.category}`.toLowerCase().includes(query)) : products);
	document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
}

const detail = document.getElementById("product-detail");
if (detail) {
  const productPathId = window.location.pathname.match(/\/product\/([^/]+)\/?$/)?.[1];
  const id = new URLSearchParams(window.location.search).get("id") || productPathId;
  const product = products.find(item => item.id === id) || products[1];
  saveRecentProduct(product.id);
  const catalogPath = productPathId ? "../../index.html" : "index.html";
  document.title = `${product.name} — ATOMY Kazakhstan`;
  detail.innerHTML = `
	<div class="detail-image"><img src="${product.image}" alt="${product.name}"></div>
	<div class="detail-info">
	  <a class="back-link" href="${catalogPath}#catalog">← Назад в каталог</a>
	  <span class="product-category">${product.category}</span>
	  <h1>${product.name}</h1>
	  ${priceMarkup(product)}
	  <section class="description-panel" aria-labelledby="description-heading">
		<h2 id="description-heading">Подробное описание</h2>
		${productDescription(product).map(paragraph => `<p>${paragraph}</p>`).join("")}
		<div class="product-code">Код товара: ${product.code}</div>
	  </section>
	  <a class="primary-button whatsapp-button" href="${whatsappUrl('Здравствуйте, Ольга! Хочу заказать товар: ' + product.name)}" target="_blank" rel="noopener">
		<svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5a12 12 0 0 0-10.3 18.1L4 28l6.6-1.7A12 12 0 1 0 16 3.5Z"/><path d="M12.1 10.4c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.8.1-1.2.6-.4.4-1.5 1.4-1.5 3.4s1.5 3.9 1.7 4.2c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.9-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.9-.6-.5-.2-2.5-1.2-2.9-1.3-.4-.1-.7-.2-1 .3-.3.5-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.5-.2-1.9-.7-3.6-2.2-1.3-1.2-2.2-2.6-2.5-3.1-.3-.5 0-.7.2-.9.2-.2.5-.5.7-.8.2-.3.3-.5.5-.8.1-.3.1-.6 0-.8-.1-.2-.9-2.2-1.2-3Z"/></svg>
		Заказать прямо сейчас
	  </a>
	</div>
  `;
}

document.querySelectorAll(".category-filter").forEach(link => {
  link.addEventListener("click", event => {
	event.preventDefault();
	const filter = link.dataset.filter;
    currentFilter = filter === "all" ? "" : filter;
	document.querySelectorAll(".category-filter").forEach(item => {
      const active = item.dataset.filter === filter;
      item.classList.toggle("active", active);
      if (active) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });

	const filtered = filter === "all" ? products : products.filter(product => {
      if (filter === "bestsellers") return (config.bestsellerIds || []).includes(product.id);
      if (filter === "promo") return product.promo === true;
      if (filter === "aza-mall") return product.category.toLowerCase().includes("aza mall");
      if (filter === "chemohim") return product.name.toLowerCase().includes("хемохим");
      return product.tags.includes(filter);
    });
	render(filtered);
	const categoryToggle = document.querySelector(".mobile-category-toggle");
	const categoryList = document.getElementById("catalog-category-list");
	if (categoryToggle && categoryList) {
	  categoryList.classList.remove("open");
	  categoryToggle.setAttribute("aria-expanded", "false");
	}
	document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const categoryToggle = document.querySelector(".mobile-category-toggle");
const categoryList = document.getElementById("catalog-category-list");
if (categoryToggle && categoryList) {
  categoryToggle.addEventListener("click", () => {
	const isOpen = categoryList.classList.toggle("open");
	categoryToggle.setAttribute("aria-expanded", String(isOpen));
  });
}
