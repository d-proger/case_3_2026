// База знаний экспертной системы
// Содержит вопросы, факты и правила для определения типа сайта

// Вопросы, которые задаём пользователю
const questions = [
    {
        id: 'goal',
        text: 'Какова основная цель вашего сайта?',
        options: [
            { value: 'sell', label: 'Продажа товаров' },
            { value: 'represent', label: 'Представление компании' },
            { value: 'leads', label: 'Сбор заявок / лидов' },
            { value: 'inform', label: 'Информирование клиентов' }
        ]
    },
    {
        id: 'products_count',
        text: 'Сколько товаров или услуг вы планируете разместить?',
        options: [
            { value: 'none', label: 'Нет товаров' },
            { value: 'few', label: 'До 10' },
            { value: 'medium', label: 'От 10 до 100' },
            { value: 'many', label: 'Более 100' }
        ]
    },
    {
        id: 'payment',
        text: 'Нужна ли онлайн-оплата на сайте?',
        options: [
            { value: 'yes', label: 'Да, обязательно' },
            { value: 'no', label: 'Нет, не нужна' }
        ]
    },
    {
        id: 'budget',
        text: 'Какой у вас бюджет на разработку?',
        options: [
            { value: 'low', label: 'Минимальный (до 50 000 ₽)' },
            { value: 'medium', label: 'Средний (50 000 – 200 000 ₽)' },
            { value: 'high', label: 'Большой (от 200 000 ₽)' }
        ]
    },
    {
        id: 'catalog',
        text: 'Нужен ли каталог товаров / услуг?',
        options: [
            { value: 'yes', label: 'Да' },
            { value: 'no', label: 'Нет' }
        ]
    },
    {
        id: 'deadline',
        text: 'В какие сроки нужен готовый сайт?',
        options: [
            { value: 'urgent', label: 'Срочно (1–2 недели)' },
            { value: 'normal', label: 'Стандарт (1–2 месяца)' },
            { value: 'unlimited', label: 'Сроки не ограничены' }
        ]
    }
];

// Правила вывода — если условия совпадают, рекомендуем определённый тип сайта
// Каждое правило: conditions — набор фактов, result — тип сайта
// priority нужен чтобы при нескольких подходящих правилах выбрать более точное
const rules = [
    // Интернет-магазин — самый навороченный вариант
    {
        id: 'rule_shop_1',
        conditions: { goal: 'sell', payment: 'yes', catalog: 'yes' },
        result: 'online_store',
        priority: 10
    },
    {
        id: 'rule_shop_2',
        conditions: { goal: 'sell', products_count: 'many', payment: 'yes' },
        result: 'online_store',
        priority: 10
    },
    {
        id: 'rule_shop_3',
        conditions: { goal: 'sell', products_count: 'many' },
        result: 'online_store',
        priority: 8
    },
    {
        id: 'rule_shop_4',
        conditions: { payment: 'yes', catalog: 'yes', products_count: 'many' },
        result: 'online_store',
        priority: 9
    },

    // Сайт-каталог — много товаров, но без оплаты
    {
        id: 'rule_catalog_1',
        conditions: { catalog: 'yes', products_count: 'medium', payment: 'no' },
        result: 'catalog_site',
        priority: 9
    },
    {
        id: 'rule_catalog_2',
        conditions: { catalog: 'yes', products_count: 'many', payment: 'no' },
        result: 'catalog_site',
        priority: 9
    },
    {
        id: 'rule_catalog_3',
        conditions: { goal: 'sell', catalog: 'yes', payment: 'no' },
        result: 'catalog_site',
        priority: 7
    },
    {
        id: 'rule_catalog_4',
        conditions: { goal: 'inform', catalog: 'yes', products_count: 'medium' },
        result: 'catalog_site',
        priority: 8
    },

    // Корпоративный сайт — представительство + средний/большой бюджет
    {
        id: 'rule_corp_1',
        conditions: { goal: 'represent', budget: 'high' },
        result: 'corporate',
        priority: 8
    },
    {
        id: 'rule_corp_2',
        conditions: { goal: 'represent', budget: 'medium', products_count: 'few' },
        result: 'corporate',
        priority: 7
    },
    {
        id: 'rule_corp_3',
        conditions: { goal: 'inform', budget: 'high', catalog: 'no' },
        result: 'corporate',
        priority: 7
    },
    {
        id: 'rule_corp_4',
        conditions: { goal: 'represent', products_count: 'medium' },
        result: 'corporate',
        priority: 6
    },
    {
        id: 'rule_corp_5',
        conditions: { goal: 'inform', budget: 'medium', products_count: 'few' },
        result: 'corporate',
        priority: 5
    },

    // Сайт-визитка — компактно, недорого, для представительства
    {
        id: 'rule_card_1',
        conditions: { goal: 'represent', budget: 'low' },
        result: 'business_card',
        priority: 7
    },
    {
        id: 'rule_card_2',
        conditions: { goal: 'represent', products_count: 'none', catalog: 'no' },
        result: 'business_card',
        priority: 6
    },
    {
        id: 'rule_card_3',
        conditions: { goal: 'inform', products_count: 'none', budget: 'low' },
        result: 'business_card',
        priority: 6
    },
    {
        id: 'rule_card_4',
        conditions: { goal: 'represent', budget: 'medium', products_count: 'none' },
        result: 'business_card',
        priority: 5
    },

    // Лендинг — быстро, для сбора заявок или одного продукта
    {
        id: 'rule_landing_1',
        conditions: { goal: 'leads', deadline: 'urgent' },
        result: 'landing',
        priority: 9
    },
    {
        id: 'rule_landing_2',
        conditions: { goal: 'leads', budget: 'low' },
        result: 'landing',
        priority: 8
    },
    {
        id: 'rule_landing_3',
        conditions: { goal: 'leads', products_count: 'none' },
        result: 'landing',
        priority: 7
    },
    {
        id: 'rule_landing_4',
        conditions: { goal: 'leads', products_count: 'few' },
        result: 'landing',
        priority: 6
    },
    {
        id: 'rule_landing_5',
        conditions: { goal: 'sell', products_count: 'few', payment: 'no', budget: 'low' },
        result: 'landing',
        priority: 7
    },
    {
        id: 'rule_landing_6',
        conditions: { deadline: 'urgent', budget: 'low' },
        result: 'landing',
        priority: 6
    },
    {
        id: 'rule_landing_7',
        conditions: { goal: 'inform', deadline: 'urgent', budget: 'low' },
        result: 'landing',
        priority: 7
    }
];

// Описания типов сайтов — показываем в результате
const siteTypes = {
    landing: {
        name: 'Лендинг (Landing Page)',
        icon: '🎯',
        description: 'Одностраничный сайт, направленный на конвертацию посетителей в клиентов. Идеален для рекламных кампаний, запуска нового продукта или сбора заявок.',
        features: [
            'Одна страница с чётким призывом к действию',
            'Быстрая разработка (от 1 недели)',
            'Высокая конверсия при правильном оформлении',
            'Минимальные затраты на разработку и поддержку'
        ],
        price: 'от 15 000 ₽',
        timeline: '1–2 недели'
    },
    business_card: {
        name: 'Сайт-визитка',
        icon: '📇',
        description: 'Компактный сайт на 3–7 страниц для представления компании или специалиста в интернете. Содержит основную информацию: о компании, услуги, контакты.',
        features: [
            '3–7 страниц с ключевой информацией',
            'Контактные данные и форма обратной связи',
            'Адаптивный дизайн для всех устройств',
            'Простое управление контентом'
        ],
        price: 'от 30 000 ₽',
        timeline: '2–3 недели'
    },
    corporate: {
        name: 'Корпоративный сайт',
        icon: '🏢',
        description: 'Полноценное интернет-представительство компании. Множество разделов, новостная лента, портфолио, вакансии и другой контент для формирования имиджа.',
        features: [
            'Развёрнутая структура (10+ страниц)',
            'Новости, статьи, блог компании',
            'Портфолио / кейсы / отзывы',
            'Интеграция с CRM и аналитикой',
            'SEO-оптимизация'
        ],
        price: 'от 100 000 ₽',
        timeline: '1–2 месяца'
    },
    catalog_site: {
        name: 'Сайт-каталог',
        icon: '📋',
        description: 'Сайт с подробным каталогом товаров или услуг с возможностью фильтрации и поиска. Клиенты могут ознакомиться с ассортиментом и отправить заявку.',
        features: [
            'Структурированный каталог с категориями',
            'Фильтры и поиск по товарам / услугам',
            'Карточки товаров с описаниями и фото',
            'Форма заявки / обратного звонка',
            'Административная панель'
        ],
        price: 'от 80 000 ₽',
        timeline: '1–2 месяца'
    },
    online_store: {
        name: 'Интернет-магазин',
        icon: '🛒',
        description: 'Полнофункциональный интернет-магазин с корзиной, онлайн-оплатой, системой управления заказами и интеграцией с платёжными сервисами.',
        features: [
            'Каталог с фильтрами и поиском',
            'Корзина и оформление заказа',
            'Интеграция с платёжными системами',
            'Личный кабинет покупателя',
            'Управление заказами и складом',
            'Email-уведомления'
        ],
        price: 'от 200 000 ₽',
        timeline: '2–4 месяца'
    }
};
