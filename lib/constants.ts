export const SITE_INFO = {
  name: "Brovchak Dental",
  fullName: "Brovchak Family Dental Care",
  tagline: "Сімейна стоматологія на Голосіївській",
  description:
    "Сучасне обладнання, преміальні матеріали та професійна команда – для стоматологічної допомоги всій родині",
};

export const CONTACT_INFO = {
  phone: "+380688200906",
  phoneDisplay: "+380 68 820 09 06",
  email: "brovchakclinic2021@gmail.com",
  telegram: "+380680006609",
  telegramDisplay: "+380 68 000 66 09",

  schedule: {
    weekdays: "9:00 - 21:00",
    weekend: "9:00 - 15:00",
  },

  social: {
    instagram: "https://www.instagram.com/brovchak_dental_clinic",
    facebook: "https://www.facebook.com/stomatologia.brovchak.dental.clinic",
    telegram: "https://t.me/BrovchakDentalClinic",
    viber:
      "https://invite.viber.com/?g2=AQB5aiUn6OYN8U0NULKf5tAVdP8kLGuQVvgKcL%2Bc0N8P%2F%2FTXo0wHs9E8g%2B1Z%2BVq1",
    youtube: "https://www.youtube.com/channel/UCkfgWquj8ikNtlJob8UQkiA",
    twitter: "https://twitter.com/BrovchakC",
  },
};

export const LOCATIONS = [
  {
    id: 1,
    name: "Офіс на Ясинуватському",
    address: "Провулок Ясинуватський, 11, Київ",
    metro: "Деміївська (1200 м, приблизно 10–15 хв)",
    coordinates: { lat: 50.3965, lng: 30.4907 },
    mapUrl: "https://maps.app.goo.gl/C2voEGmszitSDVgN6?g_st=it",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2542.70451479843!2d30.505848800000006!3d50.4093442!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4cf2e45e27d8b%3A0x226fb3122b92660c!2sYasynuvats'kyi%20Ln%2C%2011%2C%20Kyiv%2C%2003069!5e0!3m2!1sen!2sua!4v1770318563362!5m2!1sen!2sua",
  },
  {
    id: 2,
    name: "Офіс на Васильківській",
    address: "вул. Васильківська, 18, Київ",
    metro: "Голосіївська (550 м), Васильківська (800 м)",
    coordinates: { lat: 50.3936, lng: 30.4872 },
    mapUrl: "https://maps.app.goo.gl/hEaKWpV2ABEq8NNKA",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2543.433504507399!2d30.500707499999997!3d50.395758099999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4c8cec36c7c8b%3A0x3cad254d500d1c64!2sVasylkivska%20St%2C%2018%2C%20Kyiv%2C%2003040!5e0!3m2!1sen!2sua!4v1770318249912!5m2!1sen!2sua",
  },
];

export const PAYMENT_INFO = {
  legalName: "ФОП Бровчак О.Д.",
};

export const TEAM = [
  {
    id: 1,
    name: "Олексій Бровчак",
    role: "Головний лікар",
    experience: "9 років",
    specialties: ["Стоматолог мікроскопіст", "Хірург-пародонтолог", "Ортопед"],
    badge: "Головний лікар",
    description:
      "Основний напрямок: лікування зубів під мікроскопом, лікування та перелікування кореневих каналів, реставрації зубів, зубозберігаючі маніпуляції та операції, протезування зубів, дентальна хірургія, імплантація зубів.",
    image: "/brovchak-clinic/images/team/oleksiy-brovchak.jpg",
    social: {
      instagram: "https://www.instagram.com/dr.brovchak_alexey/",
      facebook:
        "https://www.facebook.com/people/%D0%91%D1%80%D0%BE%D0%B2%D1%87%D0%B0%D0%BA-%D0%9E%D0%BB%D0%B5%D0%BA%D1%81%D1%96%D0%B9/pfbid0wgo2iGtmSuqEbFz4DBMskvNwVYk6yc4ECFxRF4ypJLqWM9dqgWipYryiXWqZ7Hfpl/",
    },
  },
  {
    id: 2,
    name: "Катерина Бровчак",
    role: "Стоматолог-терапевт",
    experience: "8 років",
    specialties: ["Дитячий стоматолог", "Стоматолог-гігієніст"],
    badge: "Стоматолог-терапевт",
    description:
      "Основний напрямок: лікування зубів, лікування ясен, лікування карієсу, заміна старих пломб, реставрації зубів, професійна чистка зубів.",
    image: "/brovchak-clinic/images/team/kateryna-brovchak.jpg",
  },
  {
    id: 3,
    name: "Олександр Глущенко",
    role: "Стоматолог хірург",
    experience: "9 років",
    specialties: ["Імплантолог", "Хірург"],
    badge: "Стоматолог хірург",
    description:
      "Основний напрямок: видалення та імплантація зубів, зубозберігаючі маніпуляції та операції, пластика ясен та кісткова пластика, підготовка кістки до імплантації.",
    image: "/brovchak-clinic/images/team/oleksandr-glushchenko.jpg",
  },
];

export const WHYUS = [
  {
    id: 1,
    icon: "🔬",
    title: "Найкращі фахівці",
    description: "Команда лікарів різних спеціальностей",
  },
  {
    id: 2,
    icon: "🦷",
    title: "Широкий спектр послуг",
    description: "Від консультації до імплантації",
  },
  {
    id: 3,
    icon: "🔭",
    title: "Мікроскоп Carl Zeiss",
    description: "Точність лікування каналів",
  },
  {
    id: 4,
    icon: "💰",
    title: "Доступні ціни",
    description: "Оптимальне співвідношення ціна/якість",
  },
  {
    id: 5,
    icon: "📍",
    title: "Зручна локація",
    description: "2 офіси біля метро",
  },
  {
    id: 6,
    icon: "📸",
    title: "Приклади робіт",
    description: "Портфоліо до/після",
  },
  {
    id: 7,
    icon: "⏰",
    title: "Гарантії на лікування",
    description: "За опублікованими умовами: залежно від процедури",
  },
  {
    id: 8,
    icon: "🏥",
    title: "Робота зі страховими",
    description: "Умови страхового покриття уточнюйте в адміністратора",
  },
  {
    id: 9,
    icon: "💪",
    title: "Збереження зубів",
    description: "Максимум зусиль для збереження",
  },
  {
    id: 10,
    icon: "⭐",
    title: "Відгуки пацієнтів",
    description: "Позитивні відгуки від пацієнтів",
  },
  {
    id: 11,
    icon: "😊",
    title: "Знеболення та комфорт",
    description: "Знеболення за показаннями",
  },
  {
    id: 12,
    icon: "🇨🇭",
    title: "Швейцарське обладнання",
    description: "Straumann, Nobel Biocare",
  },
];

export const SERVICES = {
  consultations: {
    title: "Консультації",
    items: [
      "Імплантолога",
      "Хірурга",
      "Мікроскопіста-ендодонтиста",
      "Пародонтолога",
      "Гнатолога",
      "Ортодонта",
      "Гігієніста",
    ],
  },
  treatment: {
    title: "Лікування зубів",
    items: [
      "Швидка стоматологічна допомога",
      "Лікування карієсу",
      "Реставрація зубів",
      "Заміна старих пломб",
    ],
  },
  endodontics: {
    title: "Лікування каналів під мікроскопом",
    items: [
      "Лікування пульпіту",
      "Лікування періодонтиту зуба",
      "Лікування кісти зуба",
      "Лікування гранульоми зуба",
      "Перелікування кореневих каналів",
      "Видалення зламаного інструменту з каналу",
    ],
  },
  surgery: {
    title: "Хірургія",
    items: [
      "Видалення зубів",
      "Видалення зубів мудрості",
      "Видалення молочних зубів",
      "Видалення кісти зуба",
      "Резекція верхівки кореня",
    ],
  },
  implants: {
    title: "Імплантація",
    items: [
      "Straumann (Швейцарія)",
      "Biohorizons (США)",
      "Nobel Biocare (Швейцарія)",
      "Alpha Bio (Ізраїль)",
      "NeoBiotech (Корея)",
      "MegaGen (Корея)",
      "Osstem (Корея)",
      "All on 4/6/8",
      "Підготовка до імплантації",
    ],
  },
  prosthetics: {
    title: "Протезування",
    items: [
      "Вініри",
      "Керамічні накладки",
      "Коронки E-max",
      "Коронки Cercon",
      "Металокераміка",
      "Знімні протези",
      "Мостоподібні протези",
      "Протезування на імплантатах",
    ],
  },
  cleaning: {
    title: "Чищення та відбілювання",
    items: ["Професійне чищення зубів", "Відбілювання Magic Smile", "Домашнє відбілювання"],
  },
  orthodontics: {
    title: "Вирівнювання зубів",
    items: ["Елейнери (прозорі капи)", "Брекети", "Пластини для дітей"],
  },
  children: {
    title: "Дитяча стоматологія",
    items: [
      "Профілактичне чищення",
      "Фторування",
      "Герметизація фісур",
      "Лікування карієсу молочних зубів",
    ],
  },
  periodontics: {
    title: "Лікування ясен (пародонта)",
    items: [
      "Лікування гінгівіту",
      "Лікування пародонтиту",
      "Лікування пародонтозу",
      "Лікування кровоточивості ясен",
      "Пародонтологічна чистка",
    ],
  },
};

export const FAQ = [
  {
    id: 1,
    question: "Скільки коштує консультація?",
    answer:
      "За опублікованим прейскурантом консультація коштує 500 грн, консультація зі складанням плану лікування — 1000 грн. Актуальну вартість уточнюйте у клініки.",
  },
  {
    id: 2,
    question: "Чи є у вас розстрочка або кредит?",
    answer:
      "Уточніть в адміністратора доступні способи оплати та актуальні умови розстрочки перед візитом.",
  },
  {
    id: 3,
    question: "Чи працюєте ви зі страховими компаніями?",
    answer:
      "Умови покриття залежать від страхової програми. Уточніть можливість оплати за вашим полісом до запису.",
  },
  {
    id: 4,
    question: "Чи використовується знеболення?",
    answer:
      "Під час консультації лікар підбере спосіб знеболення відповідно до процедури та вашої ситуації.",
  },
  {
    id: 5,
    question: "Які гарантії ви надаєте на лікування?",
    answer:
      "За правилами клініки гарантійний термін на дентальний імплантат становить до 3 років, на композитні реставрації 1–5 років, на керамічні реставрації 1–10 років. Уточніть умови для вашої процедури.",
  },
  {
    id: 6,
    question: "Як швидко я можу потрапити на прийом?",
    answer:
      "Час прийому залежить від графіка обраного лікаря. Уточніть доступні години у адміністратора; за потреби запитайте про невідкладну стоматологічну допомогу.",
  },
];

export const SERVICE_OPTIONS = [
  "Швидка стоматологічна допомога",
  "Консультація",
  "Лікування зубів",
  "Лікування каналів під мікроскопом",
  "Хірургія та видалення",
  "Імплантація",
  "Протезування",
  "Вініри",
  "Чищення зубів",
  "Відбілювання",
  "Брекети та елейнери",
  "Лікування ясен",
  "Дитяча стоматологія",
  "Інше",
];

export const PORTFOLIO = [
  {
    id: 1,
    category: "veneers",
    title: "Встановлення керамічних вінірів",
    description: "Комплексне відновлення усмішки керамічними вінірами. Корекція форми та кольору.",
    before: "/brovchak-clinic/images/portfolio/veneers-before-after.jpg",
    after: "/brovchak-clinic/images/portfolio/veneers-before-after.jpg",
    isComposite: true,
  },
  {
    id: 2,
    category: "implants",
    title: "Імплантація та протезування",
    description: "Відновлення жувальної ефективності та естетики за допомогою імплантації.",
    before: "/brovchak-clinic/images/portfolio/implants-before-after.jpg",
    after: "/brovchak-clinic/images/portfolio/implants-before-after.jpg",
    isComposite: true,
  },
  {
    id: 3,
    category: "restoration",
    title: "Художня реставрація",
    description: "Естетичне відновлення фронтальної групи зубів.",
    before: "/brovchak-clinic/images/portfolio/restoration-before-after.jpg",
    after: "/brovchak-clinic/images/portfolio/restoration-before-after.jpg",
    isComposite: true,
  },
  {
    id: 4,
    category: "whitening",
    title: "Відбілювання Magic Smile",
    description: "Результат професійного відбілювання зубів.",
    before: "/brovchak-clinic/images/portfolio/whitening-before-after.jpg",
    after: "/brovchak-clinic/images/portfolio/whitening-before-after.jpg",
    isComposite: true,
  },
];

export const PORTFOLIO_CATEGORIES = [
  { id: "all", label: "Всі роботи" },
  { id: "veneers", label: "Вініри" },
  { id: "implants", label: "Імплантація" },
  { id: "restoration", label: "Реставрація" },
  { id: "whitening", label: "Відбілювання" },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Пацієнт",
    treatment: "Лікування зубів",
    videoId: "ar6w_LBJiJM",
    videoUrl: "https://www.youtube.com/embed/ar6w_LBJiJM",
    text: "Відгук про лікаря стоматолога. Київ. Голосіївський район.",
    isShort: true,
  },
  {
    id: 2,
    name: "Пацієнт",
    treatment: "Протезування",
    videoId: "gCIkRkpXcqI",
    videoUrl: "https://www.youtube.com/embed/gCIkRkpXcqI",
    text: "Відгук про лікування каналів та протезування зубів.",
    isShort: true,
  },
  {
    id: 3,
    name: "Пацієнт",
    treatment: "Протезування",
    videoId: "b1b0FWXIeis",
    videoUrl: "https://www.youtube.com/embed/b1b0FWXIeis",
    text: "Відгук про лікування і протезування зубів.",
    isShort: true,
  },
  {
    id: 4,
    name: "Пацієнт",
    treatment: "Лікування під мікроскопом",
    videoId: "s_ml5X36ej4",
    videoUrl: "https://www.youtube.com/embed/s_ml5X36ej4",
    text: "Лікування кореневих каналів під мікроскопом.",
    isShort: true,
  },
  {
    id: 5,
    name: "Пацієнт",
    treatment: "Лікування зубів",
    videoId: "g3yuwhxGgwA",
    videoUrl: "https://www.youtube.com/embed/g3yuwhxGgwA",
    text: "Відгук про лікування зубів у клініці Brovchak Dental.",
    isShort: true,
  },
  {
    id: 6,
    name: "Пацієнт",
    treatment: "Лікування зубів",
    videoId: "VxUWsogDpRc",
    videoUrl: "https://www.youtube.com/embed/VxUWsogDpRc",
    text: "Відгук про лікування зубів!",
    isShort: true,
  },
  {
    id: 7,
    name: "Пацієнт",
    treatment: "Видалення зубів мудрості",
    videoId: "lisOv-hbrNY",
    videoUrl: "https://www.youtube.com/embed/lisOv-hbrNY",
    text: "Відгук про лікування зубів та видалення зубів мудрості.",
    isShort: true,
  },
  {
    id: 8,
    name: "Пацієнт",
    treatment: "Видалення зубів мудрості",
    videoId: "YNVSm8Xq6Sc",
    videoUrl: "https://www.youtube.com/embed/YNVSm8Xq6Sc",
    text: "Відгук про видалення зубів мудрості.",
    isShort: true,
  },
  {
    id: 9,
    name: "Пацієнт",
    treatment: "Реставрація",
    videoId: "zQJcQGPd5Kg",
    videoUrl: "https://www.youtube.com/embed/zQJcQGPd5Kg",
    text: "Відгук про реставрацію зубів та видалення зубів мудрості.",
    isShort: true,
  },
  {
    id: 10,
    name: "Пацієнт",
    treatment: "Комплексне лікування",
    videoId: "-8hQxf9kkMc",
    videoUrl: "https://www.youtube.com/embed/-8hQxf9kkMc",
    text: "Відгук про лікування каналів, протезування, реставрацію та чистку зубів.",
    isShort: false,
  },
  {
    id: 11,
    name: "Пацієнт",
    treatment: "Видалення та лікування",
    videoId: "wi69Gpac7IE",
    videoUrl: "https://www.youtube.com/embed/wi69Gpac7IE",
    text: "Відгук про видалення зубів мудрості та лікування зубів!",
    isShort: true,
  },
];

export const TEXT_TESTIMONIALS = [
  {
    id: 1,
    name: "Мария",
    source: "Google",
    text: "Была на приёме у доктора Алексея Бровчака. Всё очень понравилось, зубки снова беленькие. Спасибо Вам огромное, буду делать чисточки только здесь.",
  },
  {
    id: 2,
    name: "Artem Linnik",
    source: "Google",
    text: "Супер стоматология! Безболезненно, недорого! Спасибо большое.",
  },
  {
    id: 3,
    name: "Alena Rybchynska",
    source: "Google",
    text: "Ось і завершила лікування своїх зубів у лікарів Олексія, Катерини та Олександра! Сказати, що я задоволена – це нічого не сказати! Лікарі – фанати своєї справи.",
  },
  {
    id: 4,
    name: "Максим Кокідько",
    source: "Google",
    text: "Ставив пломбу у Катерини Олександрівни по рекомендації свого друга. Візит пройшов безболісно. Результатом задоволений.",
  },
  {
    id: 5,
    name: "Ярослав",
    source: "Google",
    text: "Лікував канали у Олексія Дмитровича під мікроскопом. Олексій Дмитрович дістав інструмент, запломбував канали. Зараз робимо коронку. Лікарем задоволений.",
  },
  {
    id: 6,
    name: "Ira Solyar",
    source: "Google",
    text: "Лікуюсь у Олексія вже кілька років, лікували канали, реставрували зуби, ставили коронки. Результатом задоволена!",
  },
  {
    id: 7,
    name: "Oleksandra Fedotova",
    source: "Google",
    text: "Проходила лечение зубов у Катерины и Алексея – профессионалы своего дела. После визита к ним все страхи ушли.",
  },
  {
    id: 8,
    name: "Вячеслав Суский",
    source: "Google",
    text: "Очень хорошая стоматология, качественно и безболезненно проводят лечения.",
  },
  {
    id: 9,
    name: "Андрей Иванович",
    source: "Google",
    text: "Лікую зуби у пана Олексія з 17 року. Рятує зуба до останнього. Глибоку чистку майже ніхто не робить, пан Олексій відноситься до тих хто це робить. Рекомендую.",
  },
  {
    id: 10,
    name: "Валентина Негрий",
    source: "Google",
    text: "Самый замечательный доктор стоматолог Алексей, который спас все мои зубы. Теперь наш семейный доктор.",
  },
  {
    id: 11,
    name: "Oleg Popadko",
    source: "Google",
    text: "Алексей и Екатерина профессионалы своего дела. Всегда используют коффердам, есть микроскоп. Очень вежливы.",
  },
  {
    id: 12,
    name: "Sandra Shmychkova",
    source: "Google",
    text: "Затишна атмосфера, привітний персонал і кваліфіковані лікарі. Особлива подяка лікарці Катерині! Дякую за білосніжну посмішку.",
  },
  {
    id: 13,
    name: "Оксана Серветник",
    source: "Google",
    text: "Ставила імплант у цій клініці, всім раджу. Лікарі професіонали, уважні, акуратні, ввічливі.",
  },
  {
    id: 14,
    name: "Александр Верещак",
    source: "Google",
    text: "Вы супер! Правда! Попал чисто случайно, остался доволен. И ценами в том числе.",
  },
  {
    id: 15,
    name: "Юрій Кушнір",
    source: "Google",
    text: "Сучасне лікування. Якість висока.",
  },
  {
    id: 16,
    name: "Люба Шешеня",
    source: "Google",
    text: "Хочу подякувати Катерині за білосніжну усмішку. Дякую.",
  },
  {
    id: 17,
    name: "Олена Алексеенко",
    source: "Google",
    text: "Лікувала зуби під мікроскопом у лікаря Бровчака Олексія. Все пройшло чудово. Рекомендую стоматологію.",
  },
  {
    id: 18,
    name: "Виктория Ковальчук",
    source: "Google",
    text: "Долго искала доктора, которого не буду бояться, и я его сдесь нашла! Все просто супер!",
  },
  {
    id: 19,
    name: "Оксана Данилюк",
    source: "Google",
    text: "Дякую за ваш професіоналізм! Лікар Катерина майстер свого діла! Все дуже сподобалось.",
  },
  {
    id: 20,
    name: "Ольга Коваль",
    source: "Google",
    text: "Очень благодарна стоматологии Бровчак Дентал, отличные врачи, внимательные, заботливые. Безболезненное лечение.",
  },
  {
    id: 21,
    name: "Татьяна Тепенко",
    source: "Google",
    text: "Приємно вражена роботою лікаря Олексія, професіонал своєї справи, дуже чуйний та терплячий.",
  },
  {
    id: 22,
    name: "Юлия Стаценко",
    source: "Google",
    text: "Дуже сподобалася атмосфера та професіоналізм. Окрема подяка лікарю Катерині!",
  },
  {
    id: 23,
    name: "Карина Лисенко",
    source: "Google",
    text: "Я очень довольна работой Екатерины и благодарна ей за профессионализм, деликатность и аккуратность в работе.",
  },
  {
    id: 24,
    name: "Наталія Петренко",
    source: "Google",
    text: "Стоматологічна клініка вищого ґатунку! Працюють професіональні кваліфіковані спеціалісти. Беззаперечно рекомендую!!!",
  },
  {
    id: 25,
    name: "Natalie Podgainova",
    source: "Google",
    text: "Алексей очень профессиональный специалист. Зуб восстановили практически из ничего. Пломбы совершенно не видны.",
  },
  {
    id: 26,
    name: "Настя Бородастова",
    source: "Google",
    text: "Лучшая стоматологическая клиника! Смогла побороть страх стоматологов и теперь с нетерпением жду следующего визита!",
  },
  {
    id: 27,
    name: "Володимир Мельник",
    source: "Google",
    text: "Хочу подякувати Олексію за допомогу у врятуванні зуба мудрості! Зламаний інструмент видалено, канали проліковано. Рекомендую.",
  },
  {
    id: 28,
    name: "Настя Бабир",
    source: "Google",
    text: "Від усієї душі щиро вдячна стоматологу за такі результати праці над моїми зубами. Бажаю і далі такої ж праці та натхнення.",
  },
  {
    id: 29,
    name: "Людмила Тумаченко",
    source: "Google",
    text: "Безумно рада, что пошла именно в эту клинику! Отличный сервис, доктор очень приветлив! Результат просто чудесный!",
  },
  {
    id: 30,
    name: "Just Irina",
    source: "Google",
    text: "У Олексія Дмитровича ми обслуговуємось всією родиною. Якість обслуговування на належному рівні.",
  },
  {
    id: 31,
    name: "Taras Filipchuk",
    source: "Google",
    text: "Дуже ґрунтовний і комплексний підхід, лікар дуже уважний, всі роботи виконав професійно. Дякую!",
  },
  {
    id: 32,
    name: "Andrii Vlasiuk",
    source: "Google",
    text: "Никого лучше чем Алексей вы не найдёте! Внимание врача к деталям на высочайшем уровне.",
  },
];
