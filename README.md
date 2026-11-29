# Статическая витрина

## Локальный просмотр

Откройте `index.html` в браузере или запустите локальный сервер:

```powershell
python -m http.server 5500
```

Затем откройте `http://localhost:5500`.

## Публикация и индексация

Сайт публикуется автоматически через GitHub Actions при отправке изменений в `main`. Workflow выполняет `build.mjs`, который создаёт отдельные статические SEO-страницы товаров и генерирует `sitemap.xml` и `robots.txt`.

- Сайт: https://atomyastanashop.kz/
- Sitemap: https://atomyastanashop.kz/sitemap.xml
- Robots: https://atomyastanashop.kz/robots.txt

В `robots.txt` разрешены `Googlebot` и `Google-Extended`, чтобы Google мог обходить страницы для поиска и использования в функциях Gemini. По правилам Google, `Google-Extended` управляет как grounding в Gemini, так и возможным использованием контента для обучения моделей; отдельной настройки только для рекомендаций нет. Это не гарантирует показ сайта в Gemini. `OAI-SearchBot` разрешён для обнаружения страниц в поиске ChatGPT, а `GPTBot` отдельно запрещён для сбора сайта с целью обучения моделей.

Для отправки sitemap в Google:

1. Войдите в [Google Search Console](https://search.google.com/search-console/) со своего Google-аккаунта и добавьте ресурс типа **Домен** `atomyastanashop.kz`.
2. Google покажет уникальную TXT-запись подтверждения владения. Добавьте её в DNS домена в PS.kz, сохранив существующие MX, NS и TXT-записи.
3. После подтверждения владения откройте **Файлы Sitemap**, укажите `sitemap.xml` и отправьте его на обработку.

Подтверждение владения и отправка sitemap помогают Google обнаружить страницы, но не гарантируют сроки или включение каждой страницы в результаты поиска.
