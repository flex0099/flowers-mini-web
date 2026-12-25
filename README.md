# Flowers Mini Web

Gul sotuvchi kichik veb-sayt (HTML, CSS va vanilla JavaScript).

## Loyiha tuzilmasi

```
flowers-mini-web/
├── index.html
├── style.css
├── script.js
├── data/
│   └── flowers.json
├── assets/
│   ├── flower-placeholder.svg
│   └── hero-background.jpg
└── README.md
```

## Lokal ishga tushirish

```bash
cd flowers-mini-web
python -m http.server 8000
```

So'ng brauzerda `http://localhost:8000` manzilini oching.

## Telegram sozlamasi

`script.js` faylining yuqori qismidagi `TELEGRAM_USERNAME` qiymatini o'z Telegram username'ingizga almashtiring:

```js
const TELEGRAM_USERNAME = "sizning_username";
```
