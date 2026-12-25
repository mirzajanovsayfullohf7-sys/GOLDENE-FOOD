
"use strict";

const GOLDEN_WHATSAPP = "996XXXXXXXXX";
const GOLDEN_TELEGRAM = "USERNAME";

const translations = {
    uz: {
        premium:"PREMIUM FAST FOOD",heroTitle:"TA'MI BOSHQA. SIFATI OLTIN.",heroText:"Eng mazali fast food siz uchun!",
        orderNow:"Buyurtma berish",categories:"Kategoriyalar",burger:"Burger",lavash:"Lavash",
        fastFood:"Fast food",drinks:"Ichimliklar",popular:"Ommabop mahsulotlar",
        promoTitle:"GOLDEN FOOD — mazali tanlov!",promoText:"Sevimli taomingizni tanlang va buyurtma bering.",
        viewMenu:"Menyuni ko‘rish",ourMenu:"Bizning menyu",menuDescription:"O‘zingiz yoqtirgan taomni tanlang.",
        searchPlaceholder:"Mahsulot qidirish...",all:"Barchasi",back:"← Orqaga",cart:"Savatcha",
        cartTitle:"Savatcham",cartDescription:"Tanlangan mahsulotlaringiz.",total:"Jami:",
        continueOrder:"Buyurtmani davom ettirish",deliveryTitle:"Yetkazib berish",
        deliveryDescription:"Ma'lumotlaringizni kiriting.",fullName:"Ism va familiya",
        phone:"Telefon raqami",address:"Yetkazib berish manzili",note:"Qo‘shimcha izoh",
        namePlaceholder:"Ismingiz va familiyangiz",addressPlaceholder:"Manzilingizni kiriting",
        notePlaceholder:"Buyurtma haqida izoh...",continue:"Davom etish",
        paymentTitle:"To‘lov turi",paymentDescription:"To‘lov usulini tanlang.",
        cash:"Naqd pul",bankCard:"Bank kartasi",confirmOrder:"Buyurtmani tasdiqlash",
        successTitle:"Buyurtmangiz qabul qilindi!",successText:"GOLDEN FOOD xizmatidan foydalanganingiz uchun rahmat.",
        homeButton:"Bosh sahifaga qaytish",myOrders:"Buyurtmalarim",orders:"Buyurtmalar",
        ordersDescription:"Buyurtmalaringiz tarixi.",myProfile:"Mening profilim",
        promotions:"Aksiyalar",promotionsText:"GOLDEN FOOD yangiliklari va takliflari.",
        specialOffers:"Maxsus takliflar",offersText:"Mazali taomlarimizdan bahramand bo‘ling.",
        trackingTitle:"Buyurtmani kuzatish",trackingText:"Buyurtmangiz holatini tekshiring.",
        contactTitle:"Biz bilan bog‘laning",contactText:"Savollaringiz bo‘lsa, bizga murojaat qiling.",
        ourNumbers:"RAQAMLARIMIZ",phoneContact:"Telefon raqamimiz",
        aboutTitle:"Biz haqimizda",aboutText:"Biz sizga mazali fast food va qulay yetkazib berish xizmatini taklif qilamiz.",
        home:"Bosh sahifa",menu:"Menyu",profile:"Profil",add:"Savatchaga qo‘shish",
        emptyCart:"Savatchangiz hozircha bo‘sh.",emptyOrders:"Hozircha buyurtmalar mavjud emas.",
        remove:"O‘chirish",quantity:"Miqdor",productNotFound:"Mahsulot topilmadi.",
        added:"Mahsulot savatchaga qo‘shildi!",removed:"Mahsulot o‘chirildi.",
        fillFields:"Barcha kerakli ma'lumotlarni kiriting.",emptyOrder:"Savatchangiz bo‘sh!",
        orderError:"Buyurtma yuborishda xatolik yuz berdi.",orderSuccess:"Buyurtma muvaffaqiyatli yuborildi!",
        loading:"Yuklanmoqda...",price:"Narxi",category:"Kategoriya",som:"som",
        profileName:"Ism",profilePhone:"Telefon",profileAddress:"Manzil",
        noProfile:"Profil ma'lumotlari mavjud emas."
    },

    ru: {
        premium:"ПРЕМИАЛЬНЫЙ ФАСТФУД",heroTitle:"НЕПОВТОРИМЫЙ ВКУС. ЗОЛОТОЕ КАЧЕСТВО.",
        heroText:"Самый вкусный фастфуд для вас!",orderNow:"Заказать",categories:"Категории",
        burger:"Бургеры",lavash:"Лаваш",fastFood:"Фастфуд",drinks:"Напитки",
        popular:"Популярные товары",promoTitle:"GOLDEN FOOD — вкусный выбор!",
        promoText:"Выберите любимое блюдо и оформите заказ.",viewMenu:"Посмотреть меню",
        ourMenu:"Наше меню",menuDescription:"Выберите блюдо по вкусу.",
        searchPlaceholder:"Поиск товаров...",all:"Все",back:"← Назад",cart:"Корзина",
        cartTitle:"Моя корзина",cartDescription:"Выбранные вами товары.",total:"Итого:",
        continueOrder:"Продолжить оформление",deliveryTitle:"Доставка",
        deliveryDescription:"Введите свои данные.",fullName:"Имя и фамилия",
        phone:"Номер телефона",address:"Адрес доставки",note:"Дополнительный комментарий",
        namePlaceholder:"Ваше имя и фамилия",addressPlaceholder:"Введите ваш адрес",
        notePlaceholder:"Комментарий к заказу...",continue:"Продолжить",
        paymentTitle:"Способ оплаты",paymentDescription:"Выберите способ оплаты.",
        cash:"Наличные",bankCard:"Банковская карта",confirmOrder:"Подтвердить заказ",
        successTitle:"Ваш заказ принят!",successText:"Спасибо, что выбрали GOLDEN FOOD.",
        homeButton:"Вернуться на главную",myOrders:"Мои заказы",orders:"Заказы",
        ordersDescription:"История ваших заказов.",myProfile:"Мой профиль",
        promotions:"Акции",promotionsText:"Новости и предложения GOLDEN FOOD.",
        specialOffers:"Специальные предложения",offersText:"Наслаждайтесь нашими вкусными блюдами.",
        trackingTitle:"Отслеживание заказа",trackingText:"Проверьте статус вашего заказа.",
        contactTitle:"Свяжитесь с нами",contactText:"Если у вас есть вопросы, свяжитесь с нами.",
        ourNumbers:"НАШИ НОМЕРА",phoneContact:"Наш номер телефона",
        aboutTitle:"О нас",aboutText:"Мы предлагаем вкусный фастфуд и удобную доставку.",
        home:"Главная",menu:"Меню",profile:"Профиль",add:"Добавить в корзину",
        emptyCart:"Ваша корзина пока пуста.",emptyOrders:"Заказов пока нет.",
        remove:"Удалить",quantity:"Количество",productNotFound:"Товар не найден.",
        added:"Товар добавлен в корзину!",removed:"Товар удалён.",
        fillFields:"Заполните все необходимые поля.",emptyOrder:"Ваша корзина пуста!",
        orderError:"Ошибка при отправке заказа.",orderSuccess:"Заказ успешно отправлен!",
        loading:"Загрузка...",price:"Цена",category:"Категория",som:"сом",
        profileName:"Имя",profilePhone:"Телефон",profileAddress:"Адрес",
        noProfile:"Данные профиля отсутствуют."
    },

    ky: {
        premium:"ПРЕМИУМ ФАСТФУД",heroTitle:"ДААМЫ БАШКА. САПАТЫ АЛТЫН.",
        heroText:"Сиз үчүн эң даамдуу фастфуд!",orderNow:"Буйрутма берүү",
        categories:"Категориялар",burger:"Бургер",lavash:"Лаваш",
        fastFood:"Фастфуд",drinks:"Суусундуктар",popular:"Популярдуу товарлар",
        promoTitle:"GOLDEN FOOD — даамдуу тандоо!",
        promoText:"Жактырган тамагыңызды тандап, буйрутма бериңиз.",
        viewMenu:"Менюну көрүү",ourMenu:"Биздин меню",
        menuDescription:"Өзүңүзгө жаккан тамакты тандаңыз.",
        searchPlaceholder:"Товар издөө...",all:"Баары",back:"← Артка",
        cart:"Себет",cartTitle:"Менин себетим",cartDescription:"Сиз тандаган товарлар.",
        total:"Жалпы:",continueOrder:"Буйрутманы улантуу",
        deliveryTitle:"Жеткирүү",deliveryDescription:"Маалыматтарыңызды киргизиңиз.",
        fullName:"Аты-жөнү",phone:"Телефон номери",address:"Жеткирүү дареги",
        note:"Кошумча түшүндүрмө",namePlaceholder:"Атыңызды жана фамилияңызды жазыңыз",
        addressPlaceholder:"Дарегиңизди киргизиңиз",
        notePlaceholder:"Буйрутма тууралуу түшүндүрмө...",continue:"Улантуу",
        paymentTitle:"Төлөм түрү",paymentDescription:"Төлөм ыкмасын тандаңыз.",
        cash:"Накталай акча",bankCard:"Банк картасы",confirmOrder:"Буйрутманы ырастоо",
        successTitle:"Буйрутмаңыз кабыл алынды!",
        successText:"GOLDEN FOOD кызматын тандаганыңыз үчүн рахмат.",
        homeButton:"Башкы бетке кайтуу",myOrders:"Менин буйрутмаларым",
        orders:"Буйрутмалар",ordersDescription:"Буйрутмаларыңыздын тарыхы.",
        myProfile:"Менин профилим",promotions:"Акциялар",
        promotionsText:"GOLDEN FOOD жаңылыктары жана сунуштары.",
        specialOffers:"Атайын сунуштар",offersText:"Даамдуу тамактарыбыздан ырахат алыңыз.",
        trackingTitle:"Буйрутманы көзөмөлдөө",trackingText:"Буйрутмаңыздын абалын текшериңиз.",
        contactTitle:"Биз менен байланыш",contactText:"Суроолоруңуз болсо, бизге кайрылыңыз.",
        ourNumbers:"БИЗДИН НОМЕРЛЕР",phoneContact:"Телефон номерибиз",
        aboutTitle:"Биз жөнүндө",
        aboutText:"Биз сизге даамдуу фастфуд жана ыңгайлуу жеткирүү кызматын сунуштайбыз.",
        home:"Башкы бет",menu:"Меню",profile:"Профиль",add:"Себетке кошуу",
        emptyCart:"Себетиңиз азырынча бош.",emptyOrders:"Азырынча буйрутмалар жок.",
        remove:"Өчүрүү",quantity:"Саны",productNotFound:"Товар табылган жок.",
        added:"Товар себетке кошулду!",removed:"Товар өчүрүлдү.",
        fillFields:"Керектүү маалыматтардын баарын киргизиңиз.",
        emptyOrder:"Себетиңиз бош!",orderError:"Буйрутманы жөнөтүүдө ката кетти.",
        orderSuccess:"Буйрутма ийгиликтүү жөнөтүлдү!",loading:"Жүктөлүүдө...",
        price:"Баасы",category:"Категория",som:"сом",
        profileName:"Аты",profilePhone:"Телефон",profileAddress:"Дарек",
        noProfile:"Профиль маалыматы жок."
    }
};

const catalogGroups = [
    {
        category:"Burger",
        names:["Classic Burger","Cheese Burger","Double Burger","Chicken Burger","Big Burger","BBQ Burger","Spicy Burger","Mushroom Burger","Royal Burger","Crispy Burger","Bacon Burger","Mega Burger","Mini Burger","Egg Burger","Mexican Burger","Smash Burger","Golden Burger","Italian Burger","Special Burger","Deluxe Burger"],
        prices:[180,200,280,190,300,240,230,250,320,220,270,350,120,210,260,290,300,280,330,380]
    },
    {
        category:"Lavash",
        names:["Classic Lavash","Cheese Lavash","Chicken Lavash","Beef Lavash","Mini Lavash","Big Lavash","Spicy Lavash","Double Lavash","Crispy Lavash","BBQ Lavash","Mushroom Lavash","Royal Lavash","Mexican Lavash","Golden Lavash","Special Lavash","Tandir Lavash","Mix Lavash","Egg Lavash","Deluxe Lavash","Mega Lavash"],
        prices:[180,210,190,230,120,280,220,300,230,240,250,320,260,290,310,220,270,200,350,390]
    },
    {
        category:"Fast food",
        names:["French Fries","Chicken Nuggets","Hot Dog","Cheese Fries","Onion Rings","Chicken Wings","Popcorn Chicken","Club Sandwich","Chicken Strips","Cheese Balls","Mini Pizza","Doner","Meatballs","Garlic Bread","Chicken Roll","Taco","Quesadilla","Corn Dog","Crispy Chicken","Snack Box"],
        prices:[100,160,130,150,140,220,180,230,190,170,200,210,180,120,190,200,220,150,250,300]
    },
    {
        category:"Ichimlik",
        names:["Cola","Fanta","Sprite","Pepsi","Ice Tea","Lemonade","Orange Juice","Apple Juice","Mango Juice","Cherry Juice","Milkshake","Chocolate Milkshake","Vanilla Milkshake","Strawberry Milkshake","Coffee","Iced Coffee","Green Tea","Black Tea","Mineral Water","Fresh Lemon"],
        prices:[60,60,60,60,90,100,120,120,140,130,150,170,160,170,100,130,60,60,40,110]
    }
];

const imageGroups = {
    "Burger":[
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=700&q=85"
    ],
    "Lavash":[
        "https://images.unsplash.com/photo-1662116765994-1e4200c43589?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=700&q=85"
    ],
    "Fast food":[
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=700&q=85"
    ],
    "Ichimlik":[
        "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1513558161293-7a1a6d7b3a5b?auto=format&fit=crop&w=700&q=85",
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=700&q=85"
    ]
};

const productNames = {
    "Classic Burger":["Classic Burger","Классический бургер","Классикалык бургер"],
    "Cheese Burger":["Pishloqli burger","Чизбургер","Сырдуу бургер"],
    "Double Burger":["Double burger","Двойной бургер","Кош бургер"],
    "Chicken Burger":["Tovuqli burger","Куриный бургер","Тоок бургер"],
    "Big Burger":["Katta burger","Большой бургер","Чоң бургер"],
    "BBQ Burger":["BBQ burger","Бургер BBQ","BBQ бургер"],
    "Spicy Burger":["Achchiq burger","Острый бургер","Ачуу бургер"],
    "Mushroom Burger":["Qo‘ziqorinli burger","Бургер с грибами","Козу карындуу бургер"],
    "Royal Burger":["Royal burger","Королевский бургер","Royal бургер"],
    "Crispy Burger":["Qarsildoq burger","Хрустящий бургер","Кытырак бургер"],
    "Bacon Burger":["Bekonli burger","Бургер с беконом","Бекондуу бургер"],
    "Mega Burger":["Mega burger","Мега бургер","Мега бургер"],
    "Mini Burger":["Mini burger","Мини-бургер","Мини бургер"],
    "Egg Burger":["Tuxumli burger","Бургер с яйцом","Жумурткалуу бургер"],
    "Mexican Burger":["Meksika burgeri","Мексиканский бургер","Мексикалык бургер"],
    "Smash Burger":["Smash burger","Смэш-бургер","Смэш бургер"],
    "Golden Burger":["Golden burger","Золотой бургер","Алтын бургер"],
    "Italian Burger":["Italyancha burger","Итальянский бургер","Италиялык бургер"],
    "Special Burger":["Maxsus burger","Специальный бургер","Атайын бургер"],
    "Deluxe Burger":["Deluxe burger","Делюкс бургер","Делюкс бургер"],
    "Classic Lavash":["Classic lavash","Классический лаваш","Классикалык лаваш"],
    "Cheese Lavash":["Pishloqli lavash","Лаваш с сыром","Сырдуу лаваш"],
    "Chicken Lavash":["Tovuqli lavash","Лаваш с курицей","Тоок эттүү лаваш"],
    "Beef Lavash":["Mol go‘shtli lavash","Лаваш с говядиной","Уй эттүү лаваш"],
    "Mini Lavash":["Mini lavash","Мини-лаваш","Мини лаваш"],
    "Big Lavash":["Katta lavash","Большой лаваш","Чоң лаваш"],
    "Spicy Lavash":["Achchiq lavash","Острый лаваш","Ачуу лаваш"],
    "Double Lavash":["Double lavash","Двойной лаваш","Кош лаваш"],
    "Crispy Lavash":["Qarsildoq lavash","Хрустящий лаваш","Кытырак лаваш"],
    "BBQ Lavash":["BBQ lavash","Лаваш BBQ","BBQ лаваш"],
    "Mushroom Lavash":["Qo‘ziqorinli lavash","Лаваш с грибами","Козу карындуу лаваш"],
    "Royal Lavash":["Royal lavash","Королевский лаваш","Royal лаваш"],
    "Mexican Lavash":["Meksika lavashi","Мексиканский лаваш","Мексикалык лаваш"],
    "Golden Lavash":["Golden lavash","Золотой лаваш","Алтын лаваш"],
    "Special Lavash":["Maxsus lavash","Специальный лаваш","Атайын лаваш"],
    "Tandir Lavash":["Tandir lavash","Тандырный лаваш","Тандыр лаваш"],
    "Mix Lavash":["Mix lavash","Микс лаваш","Аралаш лаваш"],
    "Egg Lavash":["Tuxumli lavash","Лаваш с яйцом","Жумурткалуу лаваш"],
    "Deluxe Lavash":["Deluxe lavash","Делюкс лаваш","Делюкс лаваш"],
    "Mega Lavash":["Mega lavash","Мега лаваш","Мега лаваш"],
    "French Fries":["Kartoshka fri","Картофель фри","Фри картошка"],
    "Chicken Nuggets":["Tovuq naggets","Куриные наггетсы","Тоок наггетстери"],
    "Hot Dog":["Hot-dog","Хот-дог","Хот-дог"],
    "Cheese Fries":["Pishloqli fri","Фри с сыром","Сырдуу фри"],
    "Onion Rings":["Piyoz halqalari","Луковые кольца","Пияз шакекчелери"],
    "Chicken Wings":["Tovuq qanotlari","Куриные крылышки","Тоок канаттары"],
    "Popcorn Chicken":["Popcorn chicken","Попкорн из курицы","Тоок попкорну"],
    "Club Sandwich":["Klub sendvich","Клаб-сэндвич","Клаб-сэндвич"],
    "Chicken Strips":["Tovuq stripslari","Куриные стрипсы","Тоок стрипстери"],
    "Cheese Balls":["Pishloq sharchalari","Сырные шарики","Сыр шариктери"],
    "Mini Pizza":["Mini pizza","Мини-пицца","Мини пицца"],
    "Doner":["Doner","Донер","Донер"],
    "Meatballs":["Go‘shtli sharchalar","Мясные шарики","Эт шариктери"],
    "Garlic Bread":["Sarimsoqli non","Чесночный хлеб","Сарымсактуу нан"],
    "Chicken Roll":["Tovuqli roll","Куриный ролл","Тоок ролл"],
    "Taco":["Tako","Тако","Тако"],
    "Quesadilla":["Kesadilya","Кесадилья","Кесадилья"],
    "Corn Dog":["Korn-dog","Корн-дог","Корн-дог"],
    "Crispy Chicken":["Qarsildoq tovuq","Хрустящая курица","Кытырак тоок"],
    "Snack Box":["Snack box","Снэк-бокс","Снэк-бокс"],
    "Cola":["Cola","Кола","Кола"],"Fanta":["Fanta","Фанта","Фанта"],
    "Sprite":["Sprite","Спрайт","Спрайт"],"Pepsi":["Pepsi","Пепси","Пепси"],
    "Ice Tea":["Muzli choy","Холодный чай","Муздак чай"],
    "Lemonade":["Limonad","Лимонад","Лимонад"],
    "Orange Juice":["Apelsin sharbati","Апельсиновый сок","Апельсин ширеси"],
    "Apple Juice":["Olma sharbati","Яблочный сок","Алма ширеси"],
    "Mango Juice":["Mango sharbati","Манговый сок","Манго ширеси"],
    "Cherry Juice":["Gilos sharbati","Вишнёвый сок","Алча ширеси"],
    "Milkshake":["Milkshake","Молочный коктейль","Сүт коктейли"],
    "Chocolate Milkshake":["Shokoladli milkshake","Шоколадный коктейль","Шоколаддуу коктейль"],
    "Vanilla Milkshake":["Vanilli milkshake","Ванильный коктейль","Ванилдүү коктейль"],
    "Strawberry Milkshake":["Qulupnayli milkshake","Клубничный коктейль","Кулпунай коктейли"],
    "Coffee":["Qahva","Кофе","Кофе"],"Iced Coffee":["Muzli qahva","Холодный кофе","Муздак кофе"],
    "Green Tea":["Ko‘k choy","Зелёный чай","Көк чай"],
    "Black Tea":["Qora choy","Чёрный чай","Кара чай"],
    "Mineral Water":["Mineral suv","Минеральная вода","Минералдык суу"],
    "Fresh Lemon":["Limonli ichimlik","Лимонный напиток","Лимондуу суусундук"]
};

const PRODUCTS = [];
let nextProductId = 1;

catalogGroups.forEach(group => {
    group.names.forEach((name,index) => {
        const images = imageGroups[group.category];
        PRODUCTS.push({
            id:nextProductId++,
            name,
            category:group.category,
            price:group.prices[index],
            image:images[index % images.length]
        });
    });
});

let currentLanguage = localStorage.getItem("goldenLanguage") || "uz";
let currentFilter = "all";
let currentProduct = null;
let cart = JSON.parse(localStorage.getItem("goldenCart") || "[]");
let orders = JSON.parse(localStorage.getItem("goldenOrders") || "[]");

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

function t(key) {
    return translations[currentLanguage]?.[key] || translations.uz[key] || key;
}

function productName(name) {
    const names = productNames[name];
    if (!names) return name;

    const index = currentLanguage === "ru" ? 1 : currentLanguage === "ky" ? 2 : 0;
    return names[index];
}

function categoryName(category) {
    const keys = {
        "Burger":"burger",
        "Lavash":"lavash",
        "Fast food":"fastFood",
        "Ichimlik":"drinks"
    };
    return t(keys[category] || category);
}

function applyTranslations() {
    document.documentElement.lang = currentLanguage;

    $$("[data-i18n]").forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });

    $$("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    renderHomeProducts();
    renderMenuProducts();
    renderCart();
    renderOrders();
    renderProfile();

    if (currentProduct) showProduct(currentProduct.id);
}

function changeLanguage(language) {
    if (!translations[language]) return;

    currentLanguage = language;
    localStorage.setItem("goldenLanguage",language);
    applyTranslations();
    $("#languageMenu")?.classList.remove("active");
}

function showPage(pageName) {
    const target = document.querySelector(`.page[data-page="${pageName}"]`);
    if (!target) return;

    $$(".page").forEach(page => page.classList.remove("active"));
    target.classList.add("active");

    $$(".bottom-nav button").forEach(button => {
        button.classList.toggle("active",button.dataset.page === pageName);
    });

    if (pageName === "cart") renderCart();
    if (pageName === "orders") renderOrders();
    if (pageName === "profile") renderProfile();

    window.scrollTo({top:0,behavior:"smooth"});
}

function saveCart() {
    localStorage.setItem("goldenCart",JSON.stringify(cart));
    updateCartCount();
}

function saveOrders() {
    localStorage.setItem("goldenOrders",JSON.stringify(orders));
}

function updateCartCount() {
    const count = cart.reduce((sum,item) => sum + item.quantity,0);
    const element = $("#cartCount");
    if (element) element.textContent = count;
}

function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"),2500);
}

function formatPrice(price) {
    return `${Number(price).toLocaleString()} ${t("som")}`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g,character => ({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
    })[character]);
}

function createProductCard(product) {
    return `
        <article class="product-card">
            <img src="${product.image}" alt="${escapeHTML(productName(product.name))}" loading="lazy" data-product="${product.id}">
            <div class="product-card-content">
                <h3>${escapeHTML(productName(product.name))}</h3>
                <p>${formatPrice(product.price)}</p>
                <button type="button" data-add="${product.id}">${t("add")}</button>
            </div>
        </article>
    `;
}

function renderHomeProducts() {
    const container = $("#homeProducts");
    if (!container) return;
    container.innerHTML = PRODUCTS.slice(0,8).map(createProductCard).join("");
}

function renderMenuProducts() {
    const container = $("#menuProducts");
    if (!container) return;

    const search = ($("#productSearch")?.value || "").trim().toLowerCase();

    const filtered = PRODUCTS.filter(product => {
        const categoryMatch = currentFilter === "all" || product.category === currentFilter;

        const searchMatch =
            product.name.toLowerCase().includes(search) ||
            productName(product.name).toLowerCase().includes(search) ||
            categoryName(product.category).toLowerCase().includes(search);

        return categoryMatch && searchMatch;
    });

    container.innerHTML = filtered.length
        ? filtered.map(createProductCard).join("")
        : `<p>${t("productNotFound")}</p>`;
}

function setFilter(category) {
    currentFilter = category;

    $$(".filter-button").forEach(button => {
        button.classList.toggle("active",button.dataset.filter === category);
    });

    renderMenuProducts();
    showPage("menu");
}

function showProduct(id) {
    const product = PRODUCTS.find(item => item.id === Number(id));
    const container = $("#productDetails");

    if (!product || !container) return;

    currentProduct = product;

    container.innerHTML = `
        <div class="product-detail">
            <img src="${product.image}" alt="${escapeHTML(productName(product.name))}" style="width:100%;max-width:500px;border-radius:14px;object-fit:cover;">
            <h2 style="margin:20px 0 10px;color:#f1d98c;">${escapeHTML(productName(product.name))}</h2>
            <p>${t("category")}: ${categoryName(product.category)}</p>
            <h3 style="margin:15px 0;color:#d6b45c;">${t("price")}: ${formatPrice(product.price)}</h3>
            <button class="primary-button" type="button" data-add="${product.id}">${t("add")}</button>
        </div>
    `;

    showPage("product");
}

function addToCart(id) {
    const product = PRODUCTS.find(item => item.id === Number(id));
    if (!product) return;

    const existing = cart.find(item => item.id === product.id);

    if (existing) existing.quantity++;
    else cart.push({id:product.id,quantity:1});

    saveCart();
    renderCart();
    showToast(t("added"));
}

function changeQuantity(id,amount) {
    const item = cart.find(product => product.id === Number(id));
    if (!item) return;

    item.quantity += Number(amount);

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== Number(id));
    }

    saveCart();
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== Number(id));
    saveCart();
    renderCart();
    showToast(t("removed"));
}

function getCartTotal() {
    return cart.reduce((total,item) => {
        const product = PRODUCTS.find(p => p.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
    },0);
}

function renderCart() {
    const container = $("#cartItems");
    const totalElement = $("#cartTotal");
    if (!container) return;

    if (!cart.length) {
        container.innerHTML = `<p>${t("emptyCart")}</p>`;
        if (totalElement) totalElement.textContent = formatPrice(0);
        return;
    }

    container.innerHTML = cart.map(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (!product) return "";

        return `
            <div class="cart-item">
                <div>
                    <h3>${escapeHTML(productName(product.name))}</h3>
                    <p>${formatPrice(product.price)}</p>
                    <p>${t("quantity")}: ${item.quantity}</p>
                </div>
                <div class="cart-controls">
                    <button type="button" data-quantity="-1" data-id="${item.id}">−</button>
                    <strong>${item.quantity}</strong>
                    <button type="button" data-quantity="1" data-id="${item.id}">+</button>
                    <button type="button" data-remove="${item.id}">${t("remove")}</button>
                </div>
            </div>
        `;
    }).join("");

    if (totalElement) totalElement.textContent = formatPrice(getCartTotal());
}

function renderOrders() {
    const container = $("#ordersList");
    if (!container) return;

    if (!orders.length) {
        container.innerHTML = `<p>${t("emptyOrders")}</p>`;
        return;
    }

    container.innerHTML = orders.slice().reverse().map(order => `
        <div class="order-card">
            <h3>#${escapeHTML(order.id)}</h3>
            <p>${t("profileName")}: ${escapeHTML(order.name)}</p>
            <p>${t("profilePhone")}: ${escapeHTML(order.phone)}</p>
            <p>${t("profileAddress")}: ${escapeHTML(order.address)}</p>
            <p>${t("total")} ${formatPrice(order.total)}</p>
            <p>${escapeHTML(order.status || "Yangi")}</p>
        </div>
    `).join("");
}

function renderProfile() {
    const container = $("#profileInfo");
    if (!container) return;

    const profile = JSON.parse(localStorage.getItem("goldenCustomer") || "null");

    if (!profile) {
        container.innerHTML = `<p>${t("noProfile")}</p>`;
        return;
    }

    container.innerHTML = `
        <div class="profile-card">
            <p>${t("profileName")}: ${escapeHTML(profile.name || "")}</p>
            <p>${t("profilePhone")}: ${escapeHTML(profile.phone || "")}</p>
            <p>${t("profileAddress")}: ${escapeHTML(profile.address || "")}</p>
        </div>
    `;
}

function getOrderFormData() {
    return {
        name:$("#customerName")?.value.trim() || "",
        phone:$("#customerPhone")?.value.trim() || "",
        address:$("#customerAddress")?.value.trim() || "",
        note:$("#customerNote")?.value.trim() || ""
    };
}

function createContactOrderMessage() {
    const customer = getOrderFormData();

    const items = cart.map(item => {
        const product = PRODUCTS.find(p => p.id === item.id);
        if (!product) return "";

        return `${productName(product.name)} x ${item.quantity} = ${formatPrice(product.price * item.quantity)}`;
    }).filter(Boolean);

    return [
        "GOLDEN FOOD — YANGI BUYURTMA",
        "",
        `Ism: ${customer.name || "Kiritilmagan"}`,
        `Telefon: ${customer.phone || "Kiritilmagan"}`,
        `Manzil: ${customer.address || "Kiritilmagan"}`,
        `Izoh: ${customer.note || "Yo‘q"}`,
        "",
        "BUYURTMA:",
        ...items,
        "",
        `JAMI: ${formatPrice(getCartTotal())}`
    ].join("\n");
}

function setupContactModal() {
    const modal = $("#contactModal");
    const openButton = $("#continueCheckout");
    const closeButton = $("#closeContactModal");
    const whatsappButton = $("#whatsappOrder");
    const telegramButton = $("#telegramOrder");

    openButton?.addEventListener("click",() => {
        if (!cart.length) {
            showToast(t("emptyOrder"));
            return;
        }

        const message = createContactOrderMessage();

        if (GOLDEN_WHATSAPP !== "996XXXXXXXXX") {
            whatsappButton.href = `https://wa.me/${GOLDEN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        } else {
            whatsappButton.href = "https://wa.me/";
        }

        if (GOLDEN_TELEGRAM !== "USERNAME") {
            telegramButton.href = `https://t.me/${GOLDEN_TELEGRAM}`;
        } else {
            telegramButton.href = "https://t.me/";
        }

        modal?.classList.add("active");
    });

    closeButton?.addEventListener("click",() => {
        modal?.classList.remove("active");
    });

    modal?.addEventListener("click",event => {
        if (event.target === modal) modal.classList.remove("active");
    });
}

async function submitOrder() {
    if (!cart.length) {
        showToast(t("emptyOrder"));
        showPage("cart");
        return;
    }

    const customer = getOrderFormData();

    if (!customer.name || !customer.phone || !customer.address) {
        showToast(t("fillFields"));
        showPage("delivery");
        return;
    }

    const payment = document.querySelector('input[name="payment"]:checked')?.value || "Naqd pul";

    const orderData = {
        ...customer,
        payment,
        items:cart.map(item => ({id:item.id,quantity:item.quantity}))
    };

    const confirmButton = $("#confirmOrder");

    if (confirmButton) {
        confirmButton.disabled = true;
        confirmButton.textContent = t("loading");
    }

    try {
        const response = await fetch("/api/orders",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || t("orderError"));
        }

        orders.push({
            id:result.order_id,
            ...customer,
            payment,
            total:result.total,
            status:"Yangi",
            createdAt:new Date().toISOString()
        });

        saveOrders();

        localStorage.setItem("goldenCustomer",JSON.stringify(customer));

        cart = [];
        saveCart();

        $("#orderForm")?.reset();

        showPage("success");
        renderOrders();
        renderProfile();
        showToast(t("orderSuccess"));

    } catch(error) {
        console.error("Buyurtma xatosi:",error);
        showToast(error.message || t("orderError"));
    } finally {
        if (confirmButton) {
            confirmButton.disabled = false;
            confirmButton.textContent = t("confirmOrder");
        }
    }
}

function setupNavigation() {
    document.addEventListener("click",event => {
        const button = event.target.closest("[data-page]");
        if (!button) return;

        event.preventDefault();
        showPage(button.dataset.page);
    });
}

function setupProductClicks() {
    document.addEventListener("click",event => {
        const addButton = event.target.closest("[data-add]");

        if (addButton) {
            event.preventDefault();
            event.stopPropagation();
            addToCart(addButton.dataset.add);
            return;
        }

        const quantityButton = event.target.closest("[data-quantity]");

        if (quantityButton) {
            changeQuantity(quantityButton.dataset.id,quantityButton.dataset.quantity);
            return;
        }

        const removeButton = event.target.closest("[data-remove]");

        if (removeButton) {
            removeFromCart(removeButton.dataset.remove);
            return;
        }

        const productElement = event.target.closest("[data-product]");

        if (productElement) showProduct(productElement.dataset.product);
    });
}

function setupFilters() {
    $$("[data-filter]").forEach(button => {
        button.addEventListener("click",() => setFilter(button.dataset.filter));
    });

    $("#productSearch")?.addEventListener("input",renderMenuProducts);
}

function setupLanguageMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#languageMenu");

    toggle?.addEventListener("click",event => {
        event.stopPropagation();
        menu?.classList.toggle("active");
    });

    menu?.addEventListener("click",event => event.stopPropagation());

    document.addEventListener("click",event => {
        if (!menu?.contains(event.target) && !toggle?.contains(event.target)) {
            menu?.classList.remove("active");
        }
    });
}

function setupForms() {
    $("#orderForm")?.addEventListener("submit",event => {
        event.preventDefault();

        if (!cart.length) {
            showToast(t("emptyOrder"));
            showPage("cart");
            return;
        }

        const customer = getOrderFormData();

        if (!customer.name || !customer.phone || !customer.address) {
            showToast(t("fillFields"));
            return;
        }

        localStorage.setItem("goldenCustomer",JSON.stringify(customer));
        showPage("payment");
    });

    $("#confirmOrder")?.addEventListener("click",submitOrder);
}

function setupInitialData() {
    const customer = JSON.parse(localStorage.getItem("goldenCustomer") || "null");

    if (!customer) return;

    if ($("#customerName")) $("#customerName").value = customer.name || "";
    if ($("#customerPhone")) $("#customerPhone").value = customer.phone || "";
    if ($("#customerAddress")) $("#customerAddress").value = customer.address || "";
    if ($("#customerNote")) $("#customerNote").value = customer.note || "";
}

function init() {
    setupLanguageMenu();
    setupNavigation();
    setupProductClicks();
    setupFilters();
    setupForms();
    setupContactModal();
    setupInitialData();

    updateCartCount();
    applyTranslations();
    showPage("home");

    const year = $("#footerYear");
    if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded",init);


function addToCart(productId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const product = PRODUCTS.find(item => item.id === Number(productId));
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  localStorage.setItem("goldenCart", JSON.stringify(cart));

  renderCart();
  updateCartCount();

  showToast("Mahsulot savatchaga qo‘shildi!");
}



document.addEventListener("click", function(event) {
  const button = event.target.closest("[data-add]");

  if (button) {
    event.preventDefault();
    event.stopPropagation();

    addToCart(button.dataset.add, event);
  }
});
