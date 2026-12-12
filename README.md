# Mirandi Restaurant — landing page

Toshkentdagi Mirandi oilaviy restorani va zamonaviy choyxonasi uchun bir sahifali sayt.

- `index.html` — butun sahifa (HTML, CSS va menyu varaqlari uchun kichik JS)
- `assets/` — logotip va taom rasmlari (WebP)
- `netlify.toml` — Netlify sozlamalari (build kerak emas)

Menyuni yangilash: `index.html` ichidagi `MENU` ro‘yxatida nom, narx va rasm faylini o‘zgartiring.

## Tillar (UZ / RU / EN)

Sahifa o‘zbekcha yozilgan. Ruscha va inglizcha tarjimalar `i18n.js` faylida turadi: har bir o‘zbekcha matnga `[ruscha, inglizcha]` juftligi.
`index.html`ga yangi matn qo‘shsangiz yoki uni o‘zgartirsangiz, `i18n.js`dagi qatorni ham yangilang — aks holda u matn RU/EN rejimida o‘zbekcha qoladi.
Havola orqali tilni tanlash: `?lang=ru` yoki `?lang=en`.

## Havola preview’i

Telegram, Instagram va boshqa joylarda havola ulashilganda `assets/og-image.jpg` (1200×630) rasmi chiqadi.
