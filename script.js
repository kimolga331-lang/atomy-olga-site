const products = window.catalogProducts.map(product => ({
  ...product,
  tags: [product.tag]
}));

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + " ₸";
}

function formatPV(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " PV";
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
		  ${product.price ? `
			<div class="card-price">
			  <span>До регистрации: <del>${formatPrice(product.oldPrice)}</del></span>
			  <strong>${formatPrice(product.price)}</strong>
			</div>
			${product.pv ? `<div class="card-pv">${formatPV(product.pv)}</div>` : ""}
		  ` : '<div class="card-price"><strong>Уточнить цену</strong></div>'}
		</div>
	  </a>
	</article>
  `).join("");
  emptyState.hidden = items.length !== 0;
}

render(products);

const initialSearch = new URLSearchParams(window.location.search).get("search");
if (initialSearch && grid) {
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
	render(query ? products.filter(product => `${product.name} ${product.category}`.toLowerCase().includes(query)) : products);
	document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
}

const detail = document.getElementById("product-detail");
if (detail) {
  const productPathId = window.location.pathname.match(/\/product\/([^/]+)\/?$/)?.[1];
  const id = new URLSearchParams(window.location.search).get("id") || productPathId;
  const product = products.find(item => item.id === id) || products[1];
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
	  <a class="primary-button whatsapp-button" href="https://wa.me/77011456111?text=${encodeURIComponent('Здравствуйте, Ольга! Хочу заказать товар: ' + product.name)}" target="_blank" rel="noopener">
		<svg class="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5a12 12 0 0 0-10.3 18.1L4 28l6.6-1.7A12 12 0 1 0 16 3.5Z"/><path d="M12.1 10.4c-.3-.7-.7-.7-1-.7h-.8c-.3 0-.8.1-1.2.6-.4.4-1.5 1.4-1.5 3.4s1.5 3.9 1.7 4.2c.2.3 2.9 4.6 7.1 6.2 3.5 1.4 4.2 1.1 5 .9.8-.1 2.5-1 2.9-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.9-.6-.5-.2-2.5-1.2-2.9-1.3-.4-.1-.7-.2-1 .3-.3.5-1.1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.5-.2-1.9-.7-3.6-2.2-1.3-1.2-2.2-2.6-2.5-3.1-.3-.5 0-.7.2-.9.2-.2.5-.5.7-.8.2-.3.3-.5.5-.8.1-.3.1-.6 0-.8-.1-.2-.9-2.2-1.2-3Z"/></svg>
		Заказать прямо сейчас
	  </a>
	</div>
  `;
}

const categoryButton = document.getElementById("category-button");
const categoryMenu = document.getElementById("category-menu");
if (categoryButton && categoryMenu) {
  categoryButton.addEventListener("click", () => {
	const expanded = categoryButton.getAttribute("aria-expanded") === "true";
	categoryButton.setAttribute("aria-expanded", String(!expanded));
	categoryMenu.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.querySelectorAll(".category-filter").forEach(link => {
  link.addEventListener("click", event => {
	event.preventDefault();
	const filter = link.dataset.filter;
	document.querySelectorAll(".category-filter").forEach(item => item.classList.remove("active"));
	document.querySelectorAll(`.category-filter[data-filter="${filter}"]`).forEach(item => item.classList.add("active"));

	const filtered = filter === "all"
	  ? products
	  : products.filter(product => product.tags.includes(filter));
	render(filtered);
	document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});
