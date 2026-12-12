/* Mirandi — UZ / RU / EN tarjimalar.
   Sahifa o‘zbekcha yozilgan; tarjima o‘zbekcha matnning o‘zi bo‘yicha topiladi.
   Yangi matn qo‘shsangiz, uni shu yerda RU va EN qatoriga ham qo‘shing. */
(function () {
  const T = {
    // [o‘zbekcha]: [ruscha, inglizcha]
    "Restaurant · choyxona": ["Ресторан · чайхана", "Restaurant · teahouse"],
    "Tavsiyalar": ["Рекомендуем", "Highlights"],
    "Menyu": ["Меню", "Menu"],
    "Choyxona": ["Чайхана", "Teahouse"],
    "Banket": ["Банкеты", "Banquets"],
    "Sharhlar": ["Отзывы", "Reviews"],
    "Aloqa": ["Контакты", "Contact"],
    "Stol band qilish": ["Забронировать стол", "Book a table"],
    "Oilaviy halol restoran va zamonaviy choyxona": ["Семейный халяль-ресторан и современная чайхана", "Family halal restaurant & modern teahouse"],
    "Milliy, uyg‘ur va yevropa taomlari, choyxona palovi hamda 150 kishigacha banket zallari. Oila bilan tushlikka ham, katta bayramga ham keling.":
      ["Узбекская, уйгурская и европейская кухня, чайханский плов и банкетные залы до 150 гостей. Приходите на семейный обед или большой праздник.",
       "Uzbek, Uyghur and European dishes, teahouse plov and banquet halls for up to 150 guests. Come for a family lunch or a big celebration."],
    "Menyuni ko‘rish": ["Смотреть меню", "View menu"],
    "Har kuni 09:00 dan 23:00 gacha ochiqmiz": ["Открыты ежедневно с 09:00 до 23:00", "Open daily, 09:00–23:00"],
    "Milliy oshxona": ["Национальная кухня", "Uzbek cuisine"],
    "Qovurdoq, beshbarmoq, qozon kabob": ["Ковурдак, бешбармак, казан-кабоб", "Qovurdoq, beshbarmak, kazan kebab"],
    "Banket zallari": ["Банкетные залы", "Banquet halls"],
    "20, 40, 60 va 150 kishilik": ["На 20, 40, 60 и 150 гостей", "For 20, 40, 60 and 150 guests"],
    "Yetkazib berish": ["Доставка", "Delivery"],
    "Milliy assorti": ["Национальное ассорти", "National platter"],
    "7–8 kishilik set": ["Сет на 7–8 персон", "Set for 7–8 people"],

    "2027-yilni Mirandi’da kutib oling": ["Встречайте 2027 год в Mirandi", "Ring in 2027 at Mirandi"],
    "15–30-dekabr — yangi yil korporativlari va bayram kechalari. Ayoz bobo va Qorqiz, DJ va shou-dastur. Jamoangiz yoki kursdoshlaringiz uchun 20 dan 150 kishigacha zallar.":
      ["15–30 декабря — новогодние корпоративы и праздничные вечера. Дед Мороз и Снегурочка, DJ и шоу-программа. Залы от 20 до 150 гостей для коллектива или однокурсников.",
       "15–30 December: New Year corporate parties and festive nights with Father Frost and Snow Maiden, a DJ and a show. Halls for 20 to 150 guests for your team or classmates."],
    "Joy band qilish": ["Забронировать", "Book now"],
    "Bayram menyusi": ["Праздничное меню", "Holiday menu"],

    "Menyudan tanlab": ["Из нашего меню", "From our menu"],
    "Milliy, uyg‘ur va yevropa taomlaridan to‘rttasi — qolgani to‘liq menyuda.":
      ["Четыре блюда узбекской, уйгурской и европейской кухни — остальное в полном меню.", "Four Uzbek, Uyghur and European dishes — the rest is in the full menu."],
    "Yupqa xamir, qaynatilgan go‘sht va piyoz — milliy klassika.": ["Тонкое тесто, отварное мясо и лук — национальная классика.", "Thin dough, boiled meat and onion — a national classic."],
    "Lag‘mon, go‘sht va sabzavotli qayla bilan.": ["Лагман с мясом и овощной заправкой.", "Lagman noodles with meat and vegetable sauce."],
    "400 g mol go‘shti, rozmarin va maxsus sous bilan.": ["400 г говядины с розмарином и фирменным соусом.", "400 g of beef with rosemary and house sauce."],
    "Restoranimizning o‘z salati — yangi sabzavot va ko‘katlar bilan.": ["Фирменный салат ресторана — со свежими овощами и зеленью.", "Our signature salad with fresh vegetables and herbs."],
    "so‘m": ["сум", "UZS"],
    "To‘liq menyuni ochish": ["Открыть полное меню", "Open full menu"],

    // Menyu bo‘limlari
    "Milliy taomlar": ["Национальные блюда", "Uzbek dishes"],
    "Uyg‘ur oshxonasi": ["Уйгурская кухня", "Uyghur cuisine"],
    "Sho‘rvalar": ["Супы", "Soups"],
    "Salatlar": ["Салаты", "Salads"],
    "Steyklar": ["Стейки", "Steaks"],
    "Setlar": ["Сеты", "Sets"],

    // Taomlar
    "Beshbarmoq": ["Бешбармак", "Beshbarmak"],
    "Qozon kabob": ["Казан-кабоб", "Kazan kebab"],
    "Qo‘y oyog‘i": ["Баранья ножка", "Lamb leg"],
    "Dumg‘aza": ["Думгаза", "Dumgaza"],
    "Jiz": ["Жиз", "Jiz"],
    "To‘k dulma": ["Ток дулма", "Tok dolma"],
    "Nuxat sho‘rak": ["Нухат шурак", "Chickpea shurak"],
    "Tandir go‘sht": ["Тандыр гушт", "Tandoor lamb"],
    "Uyg‘urcha lag‘mon": ["Уйгурский лагман", "Uyghur lagman"],
    "Uyg‘urcha iskandar": ["Искандер по-уйгурски", "Uyghur-style iskender"],
    "Go‘sht say": ["Гушт сай", "Gosht say"],
    "Achchiq go‘sht": ["Ачик гушт", "Spicy beef (achik gosht)"],
    "Gampan": ["Гампан", "Gampan"],
    "Tovuq say": ["Товук сай", "Chicken say"],
    "Manti": ["Манты", "Manti"],
    "Qovurilgan manti": ["Жареные манты", "Fried manti"],
    "1 porsiya · 1 dona 13 000": ["Порция · 1 шт. 13 000", "Portion · 1 pc 13 000"],
    "1 porsiya · 1 dona 15 000": ["Порция · 1 шт. 15 000", "Portion · 1 pc 15 000"],
    "Sumboro": ["Сумборо", "Sumboro"],
    "«Mirandi» sho‘rvasi": ["Суп «Миранди»", "Mirandi soup"],
    "Dum sho‘rva": ["Дум шурпа", "Dum shurpa"],
    "Mampar": ["Мампар", "Mampar"],
    "Xum sho‘rva": ["Хум шурпа", "Khum shurpa"],
    "Mohora": ["Мохора", "Mokhora"],
    "Yasmiq sho‘rva": ["Чечевичный суп", "Lentil soup"],
    "«Mirandi» salati": ["Салат «Миранди»", "Mirandi salad"],
    "Kapreze": ["Капрезе", "Caprese"],
    "Yapon salati": ["Японский салат", "Japanese salad"],
    "Grek salati": ["Греческий салат", "Greek salad"],
    "Tunetsli salat": ["Салат с тунцом", "Tuna salad"],
    "Vinegret": ["Винегрет", "Vinaigrette"],
    "Ribay steyki": ["Стейк рибай", "Ribeye steak"],
    "Florida steyki": ["Стейк «Флорида»", "Florida steak"],
    "Klassik steyk": ["Стейк классический", "Classic steak"],
    "Ti-bon steyki": ["Стейк ти-бон", "T-bone steak"],
    "Chikago steyki": ["Стейк «Чикаго»", "Chicago steak"],
    "250 g": ["250 г", "250 g"],
    "400 g": ["400 г", "400 g"],
    "«Mirandi» milliy assortisi": ["Национальное ассорти «Миранди»", "Mirandi national platter"],
    "7–8 kishi uchun": ["на 7–8 персон", "for 7–8 people"],
    "Baliq assortisi «Sudak & Sazan»": ["Рыбное ассорти «Судак & Сазан»", "Fish platter «Zander & Carp»"],
    "Yevro firma seti": ["Фирменный евро-сет", "Signature Euro set"],
    "Fermercha mol go‘shti": ["Говядина по-фермерски", "Farmer-style beef"],
    "Oldindan buyurtma bilan": ["Под заказ", "Pre-order only"],
    "Shashlik assortisi": ["Ассорти шашлыков", "Shashlik platter"],
    "4 kishi uchun": ["на 4 персоны", "for 4 people"],
    "Go‘sht assortisi": ["Мясное ассорти", "Meat platter"],

    "Narxlar so‘mda, restoran menyusidan olingan va o‘zgarishi mumkin — aniq narxni":
      ["Цены в сумах, взяты из меню ресторана и могут меняться — уточняйте", "Prices are in UZS, taken from the restaurant menu and may change — check current prices"],
    "telefon orqali": ["по телефону", "by phone"],
    "so‘rang. Yangi taomlar va aksiyalar —": [". Новинки и акции —", ". New dishes and offers —"],
    "Telegram kanalimizda": ["в нашем Telegram-канале", "on our Telegram channel"],

    // Choyxona
    "Zamonaviy choyxona": ["Современная чайхана", "Modern teahouse"],
    "Do‘stlar davrasi uchun choyxona taomlari — porsiyalab yoki kilogrammlab buyurtma qiling.":
      ["Чайханные блюда для дружной компании — заказывайте порциями или на килограммы.", "Teahouse dishes for a gathering of friends — order by the portion or by the kilo."],
    "Choyxona palovi": ["Чайханский плов", "Teahouse plov"],
    "To‘y oshi": ["Свадебный плов (туй оши)", "Wedding plov (to‘y oshi)"],
    "Bo‘yin qozon kabob": ["Казан-кабоб из шеи", "Neck kazan kebab"],
    "Tovuq qozon kabob": ["Казан-кабоб из курицы", "Chicken kazan kebab"],
    "Bedana qozon kabob": ["Казан-кабоб из перепёлок", "Quail kazan kebab"],
    "Dimlama": ["Димлама", "Dimlama"],
    "Moshkichiri": ["Машкичири", "Mashkichiri"],
    "/ 1 kg": ["/ 1 кг", "/ 1 kg"],
    "/ porsiya": ["/ порция", "/ portion"],

    // Banket
    "Banket va korporativlar": ["Банкеты и корпоративы", "Banquets & corporate events"],
    "Umumiy banket zali, alohida VIP xonalar va oilaviy kabinkalar. Sana va mehmonlar sonini ayting — menyu va zalni birga tanlaymiz.":
      ["Общий банкетный зал, отдельные VIP-комнаты и семейные кабинки. Назовите дату и число гостей — вместе подберём меню и зал.",
       "A main banquet hall, private VIP rooms and family booths. Tell us the date and number of guests — we’ll choose the menu and hall together."],
    "Fotiha": ["Фотиха", "Fotiha (engagement)"],
    "Beshik to‘yi": ["Бешик-туй", "Beshik to‘y (cradle party)"],
    "Yubiley": ["Юбилей", "Anniversary"],
    "Tug‘ilgan kun": ["День рождения", "Birthday"],
    "Korporativ": ["Корпоратив", "Corporate party"],
    "Kursdoshlar uchrashuvi": ["Встреча однокурсников", "Class reunion"],
    "Google reytingi": ["Рейтинг Google", "Google rating"],
    "Instagram obunachisi": ["подписчиков в Instagram", "Instagram followers"],
    "Telegram obunachisi": ["подписчиков в Telegram", "Telegram subscribers"],
    "4,3": ["4,3", "4.3"],
    "68,8K": ["68,8K", "68.8K"],
    "Manba:": ["Источник:", "Source:"],
    "— 2026-yil dekabr holatiga.": ["— на декабрь 2026 г.", "— as of December 2026."],
    "Banketni band qilish": ["Забронировать банкет", "Book a banquet"],
    "Telegram’da yozish": ["Написать в Telegram", "Message on Telegram"],

    // Yetkazib berish
    "Uyga yoki ofisga buyurtma": ["Доставка домой или в офис", "Delivery to home or office"],
    "Sevimli taomlaringizni ilovalar orqali buyurtma qiling yoki olib keting.":
      ["Заказывайте любимые блюда через приложения или забирайте сами.", "Order your favourite dishes through delivery apps or pick them up."],

    // Sharhlar
    "Mehmonlar fikri": ["Отзывы гостей", "Guest reviews"],
    "Google Maps’dagi 176 ta sharh · dekabr 2026": ["176 отзывов в Google Maps · декабрь 2026", "176 reviews on Google Maps · December 2026"],
    "Toshkentda yegan eng mazali taomimiz shu yerda bo‘ldi. Porsiyalar katta, xizmat a’lo. Albatta tavsiya qilaman.":
      ["Самая вкусная еда, которую мы ели в Ташкенте. Порции большие, обслуживание отличное. Обязательно рекомендую.",
       "The best food we had in Tashkent. Generous portions and great service. Highly recommend."],
    "Oilam bilan bordik. Muhit yoqimli, xizmat doim yaxshi. Salatlar juda yangi va mazali edi.":
      ["Были с семьёй. Приятная атмосфера, обслуживание всегда хорошее. Салаты очень свежие и вкусные.",
       "We came with family. Pleasant atmosphere and consistently good service. The salads were very fresh and tasty."],
    "Google Maps mehmoni": ["Гость с Google Maps", "Google Maps guest"],
    "Sharhdan tarjima": ["Перевод отзыва", "From a Google Maps review"],
    "Sharhlarda ko‘p tilga olinadi": ["Чаще всего в отзывах", "Most mentioned in reviews"],
    "Tezkor ofitsiantlar": ["Быстрые официанты", "Fast waiters"],
    "Korporativ tadbirlar": ["Корпоративы", "Corporate events"],
    "Katta porsiyalar": ["Большие порции", "Generous portions"],
    "Yangi salatlar": ["Свежие салаты", "Fresh salads"],
    "Siz ham fikr qoldiring": ["Оставьте свой отзыв", "Leave your review"],
    "Google Maps’da baholash": ["Оценить в Google Maps", "Rate us on Google Maps"],

    // Footer
    "Oilaviy restoran va zamonaviy choyxona. Banketlar, korporativlar va yetkazib berish.":
      ["Семейный ресторан и современная чайхана. Банкеты, корпоративы и доставка.", "Family restaurant and modern teahouse. Banquets, corporate events and delivery."],
    "Bo‘limlar": ["Разделы", "Sections"],
    "Toshkent, 98HC+3FR": ["Ташкент, 98HC+3FR", "Tashkent, 98HC+3FR"],
    "Telegram kanal": ["Telegram-канал", "Telegram channel"],
    "Buyurtma va bron": ["Заказы и бронь", "Orders & bookings"],
    "Har kuni 09:00 – 23:00": ["Ежедневно 09:00 – 23:00", "Daily 09:00 – 23:00"],
    "Bizni toping": ["Как нас найти", "Find us"],
    "Yo‘nalish olish:": ["Маршрут:", "Directions:"],
    "Yandex Xaritalar": ["Яндекс Карты", "Yandex Maps"],
    "© Mirandi Restaurant, Toshkent": ["© Mirandi Restaurant, Ташкент", "© Mirandi Restaurant, Tashkent"],
    "Narxlar 2026-yil menyusi bo‘yicha, o‘zgarishi mumkin": ["Цены по меню 2026 года, могут меняться", "Prices per the 2026 menu, subject to change"],

    // aria-label / alt
    "Asosiy menyu": ["Основное меню", "Main menu"],
    "Instagram sahifamiz": ["Наш Instagram", "Our Instagram"],
    "Telegram kanalimiz": ["Наш Telegram-канал", "Our Telegram channel"],
    "Qo‘ng‘iroq qilish": ["Позвонить", "Call us"],
    "Menyuni ochish": ["Открыть меню", "Open menu"],
    "Menyuni yopish": ["Закрыть меню", "Close menu"],
    "Mobil menyu": ["Мобильное меню", "Mobile menu"],
    "«Mirandi» milliy assortisi: qozon kabob, dumg‘aza, qo‘y oyog‘i, manti va to‘k dulma":
      ["Национальное ассорти «Миранди»: казан-кабоб, думгаза, баранья ножка, манты и ток дулма", "Mirandi national platter: kazan kebab, dumgaza, lamb leg, manti and tok dolma"],
    "Beshbarmoqqa buyurtma berish": ["Заказать бешбармак", "Order beshbarmak"],
    "Lag‘monga buyurtma berish": ["Заказать лагман", "Order lagman"],
    "Ribay steykiga buyurtma berish": ["Заказать стейк рибай", "Order ribeye steak"],
    "«Mirandi» salatiga buyurtma berish": ["Заказать салат «Миранди»", "Order Mirandi salad"],
    "Menyu bo‘limlari": ["Разделы меню", "Menu sections"],
    "Laganda palov": ["Плов на лягане", "Plov on a platter"],
    "Laganda qozon kabob": ["Казан-кабоб на лягане", "Kazan kebab on a platter"],
    "Qanday tadbirlar o‘tkazamiz": ["Какие мероприятия мы проводим", "Events we host"],
    "Zallar sig‘imi": ["Вместимость залов", "Hall capacity"],
    "Mirandi VIP zalida bezatilgan banket dasturxoni": ["Банкетный стол в VIP-зале Mirandi", "Banquet table in a Mirandi VIP room"],
    "5 yulduz": ["5 звёзд", "5 stars"],
    "Miran Di logotipi": ["Логотип Miran Di", "Miran Di logo"],
    "Mirandi Restaurant xaritada": ["Mirandi Restaurant на карте", "Mirandi Restaurant on the map"],
  };

  // Ichida belgilash (rang) bo‘lgan sarlavhalar butunlay almashtiriladi
  const H = {
    h_hero: ['Вкусная еда, <span class="gold">душевный</span> дастархан', 'Great food, <span class="gold">warm</span> hospitality'],
    h_sig:  ['Разные кухни, <span class="gold">один</span> дастархан', 'Many cuisines, <span class="gold">one</span> table'],
    h_menu: ['Что выберете <span class="gold">сегодня?</span>', 'What will you <span class="gold">have today?</span>'],
    h_chai: ['Плов, казан-кабоб и <span class="gold">большой ляган</span>', 'Plov, kazan kebab and <span class="gold">a big platter</span>'],
    h_banq: ['Отдельный зал <span class="gold">для вашего праздника</span>', 'A private hall <span class="gold">for your celebration</span>'],
    h_rev:  ['Незабываемые <span class="gold">вечера</span>', 'Unforgettable <span class="gold">evenings</span>'],
    hall20: ['<b>20</b> гостей', '<b>20</b> guests'],
    hall40: ['<b>40</b> гостей', '<b>40</b> guests'],
    hall60: ['<b>60</b> гостей', '<b>60</b> guests'],
    hall150: ['до <b>150</b> гостей', 'up to <b>150</b> guests'],
  };

  const HEAD = {
    uz: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
    ru: { title: "Mirandi Restaurant — семейный ресторан и современная чайхана, Ташкент",
          desc: "Mirandi — семейный халяль-ресторан и современная чайхана в Ташкенте. Узбекская, уйгурская и европейская кухня, банкетные залы от 20 до 150 гостей, доставка." },
    en: { title: "Mirandi Restaurant — family restaurant & modern teahouse, Tashkent",
          desc: "Mirandi is a family halal restaurant and modern teahouse in Tashkent: Uzbek, Uyghur and European dishes, banquet halls for 20–150 guests, delivery." },
  };

  const LANGS = ["uz", "ru", "en"];
  const idx = { ru: 0, en: 1 };
  const textOrig = new WeakMap();   // matn tuguni → o‘zbekcha asl matn
  const htmlOrig = new WeakMap();   // [data-i18n] → asl innerHTML
  const attrOrig = new WeakMap();   // element → {attr: asl qiymat}
  const ATTRS = ["aria-label", "alt", "title"];
  let current = "uz";

  function tr(uz, lang) {
    if (lang === "uz") return uz;
    const hit = T[uz];
    if (hit) return hit[idx[lang]];
    const m = uz.match(/^([\d\s]+) so‘m$/);        // "78 000 so‘m"
    if (m) return m[1] + " " + T["so‘m"][idx[lang]];
    return null;
  }

  function apply(root, lang) {
    // 1) Butun HTML bilan almashtiriladigan elementlar
    root.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (!H[key]) return;
      if (!htmlOrig.has(el)) htmlOrig.set(el, el.innerHTML);
      el.innerHTML = lang === "uz" ? htmlOrig.get(el) : H[key][idx[lang]];
    });
    // 2) Matn tugunlari
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        const p = n.parentElement;
        if (!p || p.closest("script,style")) return NodeFilter.FILTER_REJECT;
        const box = p.closest("[data-i18n]");
        if (box && H[box.dataset.i18n]) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let n;
    while ((n = walker.nextNode())) {
      if (!textOrig.has(n)) textOrig.set(n, n.nodeValue);
      const orig = textOrig.get(n);
      const core = orig.trim();
      const out = tr(core, lang);
      n.nodeValue = out == null ? orig : orig.replace(core, out);
    }
    // 3) Atributlar
    const els = [root, ...root.querySelectorAll("[aria-label],[alt],[title]")];
    els.forEach(el => {
      if (!el.getAttribute) return;
      ATTRS.forEach(a => {
        if (!el.hasAttribute(a)) return;
        const store = attrOrig.get(el) || {};
        const val = el.getAttribute(a);
        if (!(a in store) || T[val]) store[a] = T[val] ? val : (store[a] ?? val);
        attrOrig.set(el, store);
        const out = tr(store[a], lang);
        if (out != null && out !== val) el.setAttribute(a, out);
        else if (lang === "uz" && val !== store[a]) el.setAttribute(a, store[a]);
      });
    });
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) lang = "uz";
    current = lang;
    document.documentElement.lang = lang;
    document.title = HEAD[lang].title;
    document.querySelector('meta[name="description"]').content = HEAD[lang].desc;
    apply(document.body, lang);
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    try { localStorage.setItem("mirandi-lang", lang); } catch (e) {}
  }

  // Menyu varag‘i almashganda yoki menyu tugmasi yorlig‘i o‘zgarganda yangi matnni ham tarjima qilish
  const watch = new MutationObserver(muts => {
    if (current === "uz") return;
    watch.disconnect();
    muts.forEach(m => apply(m.target, current));
    observe();
  });
  function observe() {
    ["dishes", "tabs"].forEach(id => { const el = document.getElementById(id); if (el) watch.observe(el, { childList: true, subtree: true }); });
    const mb = document.getElementById("menu-btn");
    if (mb) watch.observe(mb, { attributes: true, attributeFilter: ["aria-label"] });
  }
  observe();

  document.addEventListener("click", e => {
    const b = e.target.closest(".lang button");
    if (b) setLang(b.dataset.lang);
  });

  let start = "uz";
  try { start = new URLSearchParams(location.search).get("lang") || localStorage.getItem("mirandi-lang") || "uz"; } catch (e) {}
  setLang(start);
})();
