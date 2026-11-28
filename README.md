# Статическая витрина

## Локальный просмотр

Откройте `index.html` в браузере или запустите локальный сервер:

```powershell
python -m http.server 5500
```

Затем откройте `http://localhost:5500`.

## Публикация через GitHub Pages

В репозитории уже добавлен workflow `.github/workflows/pages.yml`. После загрузки файлов сайта в репозиторий в ветку `main` или `master` он автоматически развернёт сайт на GitHub Pages.

1. Создайте репозиторий на GitHub (например, `atomy-store`) и загрузите файлы `index.html`, `product.html`, `styles.css`, `script.js`, `catalog-data.js`, папку `.github` и этот README.
2. В репозитории откройте **Settings → Pages** и проверьте, что источник публикации — **GitHub Actions**.
3. После завершения workflow адрес GitHub Pages появится в разделе **Settings → Pages**.
4. Чтобы привязать собственный домен, внесите его в поле **Custom domain** в настройках Pages и добавьте DNS-записи у регистратора PS.kz, следуя значениям, указанным GitHub для этого домена.

Для точной DNS-инструкции нужен сам купленный домен (например, `example.kz`), а не название регистратора PS.kz.
