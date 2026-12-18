/* ============================================================
   Mastera — интерактив шапки
   ============================================================
   Два элемента:
     1. Выпадающий список услуг в меню (открытие по наведению).
     2. Модальное окно выбора города.

   Почему списки лежат здесь, а не в разметке каждой страницы:
   страниц будет порядка сотни, и повторённый в них список
   разойдётся при первой же правке. Здесь он один.
   ============================================================ */

(function () {
    'use strict';

    // Язык берём из <html lang>, а не из URL: на локальном сервере
    // путь может начинаться с чего угодно.
    /* Версия статики для картинок, которые собирает этот скрипт.
       bump-version.py правит только HTML, и без этой приписки
       браузер держал бы старый файл до 4 часов, а Service Worker
       (Cache First) отдавал бы его вообще без запроса к сети.
       Номер читаем из адреса самого скрипта — его туда ставит
       bump-version.py, так источник версии остаётся один. */
    var ASSET_V = (function () {
        var me = document.currentScript;
        if (!me) {
            // currentScript пуст, если скрипт выполняется отложенно:
            // ищем себя в разметке по имени файла.
            me = document.querySelector('script[src*="redesign.js"]');
        }
        var m = me && /[?&]v=(\d+)/.exec(me.getAttribute('src') || '');
        return m ? '?v=' + m[1] : '';
    })();

    var LANG = (document.documentElement.lang || 'ru').toLowerCase();
    // ⚠️ В разметке грузинский помечен как ka — это его код по
    // ISO, и так его понимают поисковик и экранный диктор. В
    // путях и ключах словарей он остаётся ge (/ge/, name.ge),
    // поэтому здесь приводим одно к другому. Без этой строки
    // грузинские страницы молча откатывались на русский: на
    // /ge/ в меню стояло «Тбилиси» вместо «თბილისი».
    if (LANG === 'ka') LANG = 'ge';

    // ============================================================
    // БЛОКИРОВКА ПРОКРУТКИ ПОД МОДАЛЬНЫМ ОКНОМ
    // ============================================================
    // ⚠️ Одна функция на все окна сайта (заявка, выбор города,
    // мобильное меню). Раньше каждое само писало
    // body.style.overflow = 'hidden', и все три одинаково дёргали
    // вёрстку вбок.
    //
    // Что происходило: overflow: hidden убирает полосу прокрутки,
    // освободившиеся 15 px достаются содержимому, и вся страница
    // становится шире — при открытии окна контент прыгал вправо,
    // при закрытии возвращался. Пользователь видит это как
    // «страница съехала и приблизилась» (замер на 1024: ширина
    // 1009 → 1024 → 1009).
    //
    // ⚠️ scrollbar-gutter: stable на <html> тут НЕ спасает, хотя и
    // стоит в стилях: при overflow: hidden место под полосу больше
    // не резервируется. Проверено замером — сдвиг те же 15 px и с
    // блокировкой на <html>, и на <body>.
    //
    // Поэтому ширину исчезнувшей полосы возвращаем отступом справа.
    // Счётчик, а не флаг: окно выбора города можно открыть поверх
    // формы заявки, и закрытие верхнего окна не должно снимать
    // блокировку, пока открыто нижнее.
    // ⚠️ Одного overflow: hidden НЕДОСТАТОЧНО. Он останавливает
    // жест и колесо, но НЕ программную и не инерционную прокрутку:
    // страница под меню продолжает ехать. Замер на 375x812: при
    // открытом меню scrollTop уводился с 1500 на 2400, а на телефоне
    // то же самое делает «доинерция» пальца после отпускания.
    //
    // Видно это было так: открыли бургер, фон тихо уполз, при
    // закрытии браузер вернул страницу к своей позиции — контент
    // прыгал вниз при открытии и сильнее вверх при закрытии.
    //
    // Поэтому держим тело на position: fixed со смещением top на
    // текущую прокрутку: уезжать становится нечему. При снятии
    // возвращаем ровно ту же позицию.
    var scrollLockCount = 0;
    var scrollLockPad = '';
    var scrollLockY = 0;
    var scrollLockStyles = null;

    function lockScroll() {
        scrollLockCount += 1;
        if (scrollLockCount > 1) return;
        // Ширина полосы прокрутки = сколько viewport потеряет при
        // её исчезновении. На телефонах и при overlay-полосах это
        // 0, и тогда отступ не нужен вовсе.
        var sbw = window.innerWidth - document.documentElement.clientWidth;
        var b = document.body;
        // ⚠️ Ширину снимаем ДО правки стилей. Как только встанет
        // overflow: hidden, полоса прокрутки исчезнет и
        // clientWidth вырастет на её толщину — прочитанное после
        // значение дало бы телу лишние 15 px.
        var shirinaDo = document.documentElement.clientWidth;
        scrollLockY = window.pageYOffset || document.documentElement.scrollTop || 0;
        // Запоминаем инлайновые значения целиком, а не по одному:
        // страница может прийти со своими, и затереть их нельзя.
        scrollLockStyles = {
            overflow: b.style.overflow,
            position: b.style.position,
            top: b.style.top,
            left: b.style.left,
            right: b.style.right,
            width: b.style.width
        };
        scrollLockPad = b.style.paddingRight;

        b.style.overflow = 'hidden';
        b.style.position = 'fixed';
        b.style.top = (-scrollLockY) + 'px';
        b.style.left = '0';
        b.style.right = '0';
        // ⚠️ width обязателен: position: fixed вынимает тело из
        // потока, и без явной ширины оно съёживается по содержимому.
        //
        // Берём ИМЕННО ту ширину, что была с полосой прокрутки
        // (clientWidth), а не 100%. При fixed тело меряется от
        // окна, в котором полосы уже нет, и 100% дало бы +15 px:
        // страница становилась шире, чем была.
        b.style.width = shirinaDo + 'px';

        // ⚠️ Отступа справа здесь БЫТЬ НЕ ДОЛЖНО. Он нужен был
        // старому способу (overflow: hidden без fixed), где тело
        // растягивалось на освободившееся место. Сейчас ширина
        // зафиксирована явно, и padding-right вдобавок к ней
        // сдвигал бы содержимое внутрь.
        //
        // Именно так и было видно на десктопной ширине 1024:
        // правый край шапки (position: sticky, то есть внутри
        // тела) уезжал с 1009 на 994 при открытии меню и
        // возвращался при закрытии. Замер: sbw = 15 px.
        //
        // Переменная sbw оставлена: она показывает, была ли полоса
        // вообще, и по ней видно, что компенсация уже не нужна.
        void sbw;
    }

    function unlockScroll() {
        if (scrollLockCount === 0) return;
        scrollLockCount -= 1;
        if (scrollLockCount > 0) return;
        var b = document.body;
        var st = scrollLockStyles || {};
        b.style.overflow = st.overflow || '';
        b.style.position = st.position || '';
        b.style.top = st.top || '';
        b.style.left = st.left || '';
        b.style.right = st.right || '';
        b.style.width = st.width || '';
        b.style.paddingRight = scrollLockPad;
        scrollLockStyles = null;

        // ⚠️ Возврат позиции — без плавности. На <html> стоит
        // scroll-behavior: smooth, и обычный scrollTo проигрывал бы
        // обратный путь анимацией: после закрытия меню страница
        // заметно «доезжала» на место. Поэтому выключаем поведение
        // на время прыжка и возвращаем как было.
        var htmlEl = document.documentElement;
        var sb = htmlEl.style.scrollBehavior;
        htmlEl.style.scrollBehavior = 'auto';
        window.scrollTo(0, scrollLockY);
        htmlEl.style.scrollBehavior = sb;
    }
    if (LANG !== 'ru' && LANG !== 'en' && LANG !== 'ge') LANG = 'ru';

    /* Страница набора мастеров. Этот файл по умолчанию достраивает
       КЛИЕНТСКИЕ призывы: «опишите задачу», «не нашли свою услугу»,
       «остались вопросы». На /masters/ читатель сам мастер, и такой
       блок предлагал бы ему вызвать мастера.
       ⚠️ Проверять по наличию .m-final нельзя: блоки строятся раньше,
       чем можно опереться на разметку страницы целиком, да и класс
       со временем переименуют. Адрес — устойчивый признак. */
    var IS_MASTERS_PAGE = /\/masters(?:\/|$)/i.test(location.pathname);

    /* ── Данные ──────────────────────────────────────────────
       ⚠️ Услуги и города дублируются в боте (config.yaml →
       locations и master_registration.specialties). Добавляя
       запись здесь, правь и там — иначе заявка уйдёт в «Другое».
       Подробности — в CLAUDE.md, раздел «Парные правки». */

    var CITIES = [
        {
            slug: 'tbilisi',
            name: { ru: 'Тбилиси', en: 'Tbilisi', ge: 'თბილისი' },
            note: {
                ru: '10 районов · выезд в день обращения',
                en: '10 districts · same-day visit',
                ge: '10 უბანი · გასვლა მიმართვის დღეს'
            }
        },
        {
            slug: 'batumi',
            name: { ru: 'Батуми', en: 'Batumi', ge: 'ბათუმი' },
            note: {
                ru: '5 районов · выезд в день обращения',
                en: '5 districts · same-day visit',
                ge: '5 უბანი · გასვლა მიმართვის დღეს'
            }
        }
    ];

    // Услуги для выпадашки. slug — папка лендинга, все страницы
    // лежат по схеме /<lang>/<city>/<slug>/.
    //
    // ⚠️ ready — СПИСОК ГОРОДОВ, где страница уже существует, а не
    // «да/нет»: сайт делается постепенно, и страница сантехника
    // есть в Тбилиси, но ещё нет в Батуми. Выбрав Батуми,
    // посетитель уходил бы в 404. Где страницы нет — ссылка ведёт
    // на форму заявки: это хуже лендинга, но лучше ошибки.
    // Создав страницу, добавь сюда её город.
    /* ⚠️ Слаги — ровно те, что на работающем mastera.ge. Их
       нельзя придумывать: новый сайт заменит старый на том же
       домене, и адрес, не совпавший со старым, означает либо
       потерянную позицию в поиске, либо редирект — а редиректов
       мы не делаем (ТЗ, «ГЛАВНОЕ ПРАВИЛО»).

       Слаг зависит от города: у большинства услуг он с
       суффиксом (santehnik-tbilisi / santehnik-batumi), но у
       трёх — кондиционеры, стиральные машины, двери и замки —
       суффикса нет вовсе, и города различает только путь. Поэтому
       здесь `slugs`, а не один `slug`.

       Названия взяты с карточек старого сайта на всех трёх
       языках — не переведены заново, чтобы подписи совпадали. */
    var SERVICES = [
        { icon: 'tool',   slugs: { tbilisi: 'master-na-chas-tbilisi',     batumi: 'master-na-chas-batumi' },
          name: { ru: 'Мастер на час',      en: 'Handyman',                ge: 'ხელოსანი' } },
        { icon: 'drop',   slugs: { tbilisi: 'santehnik-tbilisi',          batumi: 'santehnik-batumi' },
          name: { ru: 'Сантехник',          en: 'Plumber',                 ge: 'სანტექნიკოსი' } },
        { icon: 'bolt',   slugs: { tbilisi: 'elektrik-tbilisi',           batumi: 'elektrik-batumi' },
          name: { ru: 'Электрик',           en: 'Electrician',             ge: 'ელექტრიკოსი' } },
        { icon: 'box',    slugs: { tbilisi: 'sborka-mebeli-tbilisi',      batumi: 'sborka-mebeli-batumi' },
          name: { ru: 'Сборка мебели',      en: 'Furniture Assembly',      ge: 'ავეჯის აწყობა' } },
        { icon: 'plug',   slugs: { tbilisi: 'bytovoy-remont-tbilisi',     batumi: 'bytovoy-remont-batumi' },
          name: { ru: 'Бытовой ремонт',     en: 'Home Repairs',            ge: 'საყოფაცხოვრებო რემონტი' } },
        { icon: 'frame',  slugs: { tbilisi: 'naveska-montazh-tbilisi',    batumi: 'naveska-montazh-batumi' },
          name: { ru: 'Навеска и монтаж',   en: 'Mounting & Installation', ge: 'დაკიდება და მონტაჟი' } },
        { icon: 'truck',  slugs: { tbilisi: 'gruzchiki-tbilisi',          batumi: 'gruzchiki-batumi' },
          name: { ru: 'Грузчики',           en: 'Movers',                  ge: 'მზიდავები' } },
        { icon: 'spark',  slugs: { tbilisi: 'klining-tbilisi',            batumi: 'klining-batumi' },
          name: { ru: 'Уборка / Клининг',   en: 'Cleaning',                ge: 'დასუფთავება' } },
        // ⚠️ Ниже — услуга без суффикса города в слаге (было три:
  // кондиционеры и стиральные машины удалены 14.12.2026
  // вместе со страницами — мы не чиним бытовую технику).
        //    Так на старом сайте; выравнивать «для красоты»
        //    нельзя, это смена адреса.
        { icon: 'lock',   slugs: { tbilisi: 'dveri-zamki',                batumi: 'dveri-zamki' },
          name: { ru: 'Двери и замки',      en: 'Doors and locks',         ge: 'კარები და საკეტები' } }
    ];

    /* Районы выпадающего меню шапки: слаг справочника → слаг
       страницы /<lang>/<city>/master-na-chas-<slug>/.

       ⚠️ Карта нужна именно потому, что слаги НЕ совпадают: у
       Тбилиси они отличаются регистром (Vake → vake), а у Батуми
       расходятся совсем (OldBatumi → stary-batumi, NewBoulevard →
       novy-bulvar, BatumiAirport → aeroport-batumi). Выводить адрес
       из слага нельзя — треть ссылок ушла бы в 404.

       ⚠️ НАЗВАНИЙ районов здесь нет намеренно: единый источник
       подписей — CITIES в script.js (правило «один список районов»
       в CLAUDE.md), оттуда же строятся <option> формы и
       BOT_DISTRICT_MAP для бота. Второй список разошёлся бы с
       первым при первой же правке. Порядок пунктов тоже берётся из
       справочника, а не отсюда.

       Добавляя район: запись в CITIES (script.js) и строка сюда —
       в одном коммите, иначе район не появится в меню. */
    var DISTRICT_PAGES = {
        tbilisi: {
            Vake: 'vake', Saburtalo: 'saburtalo', Didube: 'didube',
            Chugureti: 'chugureti', Isani: 'isani', Samgori: 'samgori',
            Gldani: 'gldani', Nadzaladevi: 'nadzaladevi',
            Mtatsminda: 'mtatsminda', Krtsanisi: 'krtsanisi'
        },
        batumi: {
            OldBatumi: 'stary-batumi', NewBoulevard: 'novy-bulvar',
            Khimshiashvili: 'khimshiashvili', BoniGorodok: 'boni-gorodok',
            BatumiAirport: 'aeroport-batumi'
        }
    };

    // Подписи интерфейса.
    var T = {
        services:   { ru: 'Услуги',          en: 'Services',        ge: 'სერვისები' },
        allServices:{ ru: 'Все направления', en: 'All services',    ge: 'ყველა მიმართულება' },
        districts:  { ru: 'Районы',          en: 'Districts',       ge: 'რაიონები' },
        allDistricts: { ru: 'Все районы',    en: 'All districts',   ge: 'ყველა რაიონი' },
        geo:        { ru: 'География обслуживания', en: 'Service area', ge: 'მომსახურების გეოგრაფია' },
        chooseCity: { ru: 'Выберите город',  en: 'Choose a city',   ge: 'აირჩიეთ ქალაქი' },
        cityLead:   {
            ru: 'Мы работаем в двух городах Грузии. При переходе выбранная услуга сохранится.',
            en: 'We work in two cities in Georgia. Your chosen service will be kept.',
            ge: 'ჩვენ ვმუშაობთ საქართველოს ორ ქალაქში. არჩეული სერვისი შენარჩუნდება.'
        },
        close:      { ru: 'Закрыть',         en: 'Close',           ge: 'დახურვა' },
        showPhone:  { ru: 'Показать номер',  en: 'Show the number', ge: 'ნომრის ჩვენება' },
        lang:       { ru: 'Язык сайта',      en: 'Site language',   ge: 'საიტის ენა' },
        openMenu:   { ru: 'Открыть меню',    en: 'Open menu',       ge: 'მენიუს გახსნა' },
        closeMenu:  { ru: 'Закрыть меню',    en: 'Close menu',      ge: 'მენიუს დახურვა' },
        callMaster: { ru: 'Оставить заявку', en: 'Leave a request', ge: 'განაცხადის დატოვება' },

        /* ── Модальное окно заявки ───────────────────────────── */
        leadEyebrow: { ru: 'Заявка в Mastera Georgia',
                       en: 'Request to Mastera Georgia',
                       ge: 'განაცხადი Mastera Georgia-ში' },
        leadTitle:   { ru: 'Расскажите, что случилось',
                       en: 'Tell us what happened',
                       ge: 'მოგვიყევით, რა მოხდა' },
        leadLead:    { ru: 'Ответим в течение часа в рабочее время. Уточним детали, согласуем цену и останемся на связи. Оплата — после выполнения работы.',
                       en: 'We reply within an hour during working hours. We will clarify the details, agree the price and stay in touch. You pay after the work is completed.',
                       ge: 'ვუპასუხებთ ერთ საათში სამუშაო დროს. დავაზუსტებთ დეტალებს, შევათანხმებთ ფასს და დავრჩებით კავშირზე. გადახდა — სამუშაოს დასრულების შემდეგ.' },
        leadCity:    { ru: 'Город обслуживания', en: 'Service city', ge: 'მომსახურების ქალაქი' },

        /* ── Блок предварительной оценки ─────────────────────── */
        estTitle:    { ru: 'Нужна предварительная оценка?',
                       en: 'Need a rough estimate?',
                       ge: 'გჭირდებათ წინასწარი შეფასება?' },
        estNote:     { ru: 'Ответим в течение часа в рабочее время',
                       en: 'We reply within an hour during working hours',
                       ge: 'ვუპასუხებთ ერთ საათში სამუშაო დროს' },

        /* ── Полоска после списка услуг ──────────────────────── */
        notFoundTitle: { ru: 'Не нашли свою задачу?',
                         en: 'Not found your task?',
                         ge: 'ვერ იპოვეთ თქვენი ამოცანა?' },
        notFoundText:  { ru: 'Опишите её своими словами — подберём мастера.',
                         en: 'Describe it in your own words — we will find a specialist.',
                         ge: 'აღწერეთ თქვენი სიტყვებით — შეგირჩევთ ოსტატს.' },
        notFoundBtn:   { ru: 'Оставить заявку',
                         en: 'Leave a request',
                         ge: 'განაცხადის დატოვება' },

        /* ── Финальный призыв ────────────────────────────────── */
        finalEyebrow: { ru: 'Заявка на вызов мастера',
                        en: 'Request a specialist',
                        ge: 'განაცხადი ოსტატის გამოძახებაზე' },
        finalTitle:   { ru: 'Опишите задачу — назовём цену заранее',
                        en: 'Describe the task — we name the price upfront',
                        ge: 'აღწერეთ ამოცანა — ფასს წინასწარ გეტყვით' },
        finalText:    { ru: 'Ответим в течение часа в рабочее время. Уточним детали, предложим мастера и начнём работу только после согласования цены.',
                        en: 'We reply within an hour during working hours. We will clarify the details, suggest a specialist and start only after the price is agreed.',
                        ge: 'ვუპასუხებთ ერთ საათში სამუშაო დროს. დავაზუსტებთ დეტალებს, შემოგთავაზებთ ოსტატს და სამუშაოს დავიწყებთ მხოლოდ ფასის შეთანხმების შემდეგ.' },
        finalBtn:     { ru: 'Оставить заявку', en: 'Leave a request', ge: 'განაცხადის დატოვება' },
        finalCall:    { ru: 'Позвонить', en: 'Call', ge: 'დარეკვა' },

        /* ── Карточка на месте формы в #lead ──────────────────── */
        leadCardTitle: { ru: 'Оставьте заявку',
                         en: 'Leave a request',
                         ge: 'დატოვეთ განაცხადი' },
        leadCardText:  { ru: 'Опишите задачу и укажите Telegram или WhatsApp. Диспетчер уточнит детали и поможет согласовать цену.',
                         en: 'Describe the task and add Telegram or WhatsApp. Our dispatcher will clarify the details and help agree the price.',
                         ge: 'აღწერეთ ამოცანა და მიუთითეთ Telegram ან WhatsApp. დისპეტჩერი დაგიკავშირდებათ, დააზუსტებს დეტალებს და ფასის შეთანხმებაში დაგეხმარებათ.' },
        leadCardNote:  { ru: 'Подбор мастера бесплатный · оплата после выполнения работ',
                         en: 'Free specialist matching · pay after the work is done',
                         ge: 'ოსტატის შერჩევა უფასოა · გადახდა — სამუშაოს დასრულების შემდეგ' },

        /* ── Подвал ──────────────────────────────────────────── */
        ftAbout:     { ru: 'Mastera.ge — ваш надёжный помощник по дому. Сантехника, электрика, сборка мебели и мелкий бытовой ремонт. Работаем по понятным ценам: ориентир — сразу, окончательную стоимость согласуем до начала работ.',
                       en: 'Mastera.ge is your reliable help around the home. Plumbing, electrical work, furniture assembly and small household repairs. We keep prices clear: you get an estimate upfront and agree the final price before work starts.',
                       ge: 'Mastera.ge — თქვენი საიმედო დამხმარე სახლში. სანტექნიკა, ელექტრიკა, ავეჯის აწყობა და წვრილი საოჯახო რემონტი. ფასის ორიენტირს მაშინვე გეტყვით, საბოლოო ღირებულებას კი სამუშაოს დაწყებამდე შევათანხმებთ.' },
        ftAllServices: { ru: 'Все услуги', en: 'All services', ge: 'ყველა სერვისი' },
        ftHome:      { ru: 'Помощь по дому', en: 'Household help', ge: 'დახმარება სახლში' },
        ftTech:      { ru: 'Уборка и переезд', en: 'Cleaning and moving', ge: 'დასუფთავება და გადაზიდვა' },
        ftCityInfo:  { ru: 'Город и информация', en: 'City and information', ge: 'ქალაქი და ინფორმაცია' },
        ftYourCity:  { ru: 'Ваш город', en: 'Your city', ge: 'თქვენი ქალაქი' },
        /* ⚠️ Часы работы в подвале и task-CTA обязаны совпадать с
           верхней плашкой и JSON-LD: владелец подтвердил 07:00–23:00. */
        ftSchedule:  { ru: 'Ежедневно, 07:00–23:00', en: 'Daily, 07:00–23:00', ge: 'ყოველდღე, 07:00–23:00' },
        ftFacebook:  { ru: 'Мы в Facebook', en: 'We are on Facebook', ge: 'ჩვენ Facebook-ზე' },
        ftBot:       { ru: 'Telegram-бот', en: 'Telegram bot', ge: 'Telegram-ბოტი' },
        ftMasters:   { ru: 'Для мастеров', en: 'For masters', ge: 'ოსტატებისთვის' },

        /* Тёмная полоса сразу после отзывов: прочитав чужой опыт,
           человек готов написать — и точка действия должна быть прямо
           здесь, а не через два экрана. Часы берём ftSchedule — ту же
           строку, что в подвале и верхней плашке: три разных расписания
           на одной странице — готовый рассинхрон. */
        taskEyebrow: { ru: 'Связаться', en: 'Get in touch', ge: 'დაგვიკავშირდით' },
        taskTitle:   { ru: 'Обсудим вашу задачу',
                       en: 'Let’s discuss your task',
                       ge: 'განვიხილოთ თქვენი ამოცანა' },
        taskText:    { ru: 'Уточним задачу, условия выезда и удобное время. Состав работ и полную стоимость согласуем заранее.',
                       en: 'We’ll clarify the task, call-out terms and a convenient time. The scope and the full price are agreed in advance.',
                       ge: 'დავამხდარებთ დავალებას, გამოძახების პირობებსა და მოსახერხებელ დროს. სამუშაოს შემადგენლობასა და სრულ ღირებულებას წინასწარ ვთანხმდებთ.' },
        taskBtn:     { ru: 'Оставить заявку',
                       en: 'Leave a request',
                       ge: 'განაცხადის დატოვება' },

        /* Блоки «после шагов» и «после FAQ». Переведены на en/ge
           11.11.2026; до этого там стоял русский дубль. «Позвонить»
           берём теми же словами, что finalCall ниже (Call / დარეკვა),
           иначе одна кнопка на странице называлась бы по-разному. */
        stepsCtaTitle: { ru: 'Шаг первый — за вами',
                         en: 'The first step is yours',
                         ge: 'პირველი ნაბიჯი თქვენზეა' },
        stepsCtaText:  { ru: 'Опишите задачу, остальное сделаем мы. Отказаться можно на любом шаге — до согласования цены вы ничего не должны.',
                         en: 'Describe the task, we will do the rest. You can stop at any step — until the price is agreed you owe nothing.',
                         ge: 'აღწერეთ ამოცანა, დანარჩენს ჩვენ გავაკეთებთ. უარის თქმა ნებისმიერ ეტაპზე შეგიძლიათ — ფასის შეთანხმებამდე არაფერი გმართებთ.' },
        stepsCtaBtn:   { ru: 'Оставить заявку',
                         en: 'Leave a request',
                         ge: 'განაცხადის დატოვება' },

        /* Блок отзывов. Тексты слово в слово из разметки шести
           главных: блок на лендингах обязан быть тем же самым,
           а не похожим.
           ⚠️ Даты — абсолютные месяцы, а не «2 дня назад», как было
           в разметке. Относительная дата в статике устаревает сама:
           на Google Картах отзыв Николая уже «3 дня назад» против
           «2 дней» в HTML — расхождение через сутки после добавления.
           Размножать такое на 141 страницу нельзя. */
        rvEyebrow:     { ru: 'Отзывы',
                         en: 'Reviews',
                         ge: 'შეფასებები' },
        rvH2:          { ru: 'Что говорят клиенты',
                         en: 'What clients say',
                         ge: 'რას ამბობენ კლიენტები' },
        rvTitle:       { ru: 'Ваше мнение важно',
                         en: 'Your opinion matters',
                         ge: 'თქვენი აზრი გვაინტერესებს' },
        rvSub:         { ru: 'Цитаты из отзывов на Google Картах и ответы Mastera Georgia.',
                         en: 'Quotes from reviews on Google Maps and replies from Mastera Georgia.',
                         ge: 'ციტატები Google რუკებზე შეფასებებიდან და Mastera Georgia-ს პასუხები.' },
        rvCount:       { ru: 'отзывов на',
                         en: 'reviews on',
                         ge: 'შეფასება —' },
        rvMaps:        { ru: 'Google Картах',
                         en: 'Google Maps',
                         ge: 'Google რუკებზე' },
        rvStarsLabel:  { ru: 'Оценка 4,9 из 5',
                         en: 'Rated 4.9 out of 5',
                         ge: 'შეფასება 4,9 5-დან' },
        rvStars5:      { ru: 'Оценка 5 из 5',
                         en: 'Rated 5 out of 5',
                         ge: 'შეფასება 5 5-დან' },
        rvRead:        { ru: 'Посмотреть отзывы',
                         en: 'Read the reviews',
                         ge: 'შეფასებების ნახვა' },
        rvWrite:       { ru: 'Написать отзыв',
                         en: 'Write a review',
                         ge: 'შეფასების დატოვება' },
        /* Пометка о переводе: у русских отзывов её нет — они и есть
           оригинал. Пустая строка здесь означает «не показывать». */
        rvTranslated:  { ru: '',
                         en: '(Translated from Russian)',
                         ge: '(ნათარგმნია რუსულიდან)' },
        /* Месяцы по датам с Google Карт: июнь, ноябрь и октябрь 2026. */
        rvDate1:       { ru: 'Июнь 2026',
                         en: 'June 2026',
                         ge: '2026 ივნისი' },
        rvDate2:       { ru: 'Ноябрь 2026',
                         en: 'November 2026',
                         ge: '2026 ნოემბერი' },
        rvDate3:       { ru: 'Октябрь 2026',
                         en: 'October 2026',
                         ge: '2026 ოქტომბერი' },
        /* Ответы Mastera Georgia под каждым отзывом. Тексты и
           подпись — слово в слово из разметки главных. */
        rvReplyLabel:  { ru: 'Ответ Mastera Georgia',
                         en: 'Response from Mastera Georgia',
                         ge: 'Mastera Georgia-ს პასუხი' },
        rvReply1:      { ru: 'Спасибо за отзыв! Мы всегда стараемся делать работу идеально и быть приветливыми с клиентами. Обращайтесь!',
                         en: 'Thank you for your review! We always do our best to deliver flawless work and stay friendly with every client. Come back any time!',
                         ge: 'მადლობა შეფასებისთვის! ყოველთვის ვცდილობთ სამუშაო იდეალურად შევასრულოთ და თავაზიანები ვიყოთ კლიენტებთან. მოგვმართეთ!' },
        rvReply2:      { ru: 'Большое спасибо за ваш отзыв и высокую оценку. Мы всегда стараемся учитывать все пожелания клиентов и приезжать точно в назначенное время.',
                         en: "Many thanks for your review and high rating. We always try to take every client's wishes into account and arrive exactly on time.",
                         ge: 'დიდი მადლობა შეფასებისთვის. ყოველთვის ვცდილობთ გავითვალისწინოთ კლიენტის სურვილები და ზუსტად დათქმულ დროს მივიდეთ.' },
        rvReply3:      { ru: 'Спасибо за отзыв! Передадим вашу благодарность нашему мастеру — ему будет очень приятно. Мы всегда стараемся делать работу идеально и быть приветливыми с клиентами.',
                         en: 'Thank you for your review! We will pass your thanks on to our handyman — he will be delighted. We always do our best to deliver flawless work and stay friendly with every client.',
                         ge: 'მადლობა შეფასებისთვის! თქვენს მადლობას ოსტატს გადავცემთ — მას ძალიან სასიამოვნო იქნება. ყოველთვის ვცდილობთ სამუშაო იდეალურად შევასრულოთ და თავაზიანები ვიყოთ კლიენტებთან.' },
        rvText1:       { ru: 'Хочу выразить огромную благодарность за отличную работу! Вызывал мастера для ремонта варочной панели, и результат превзошёл все ожидания. Отдельное спасибо мастеру Александру — настоящий профессионал своего дела. Он быстро разобрался в проблеме, нашёл причину поломки и качественно всё отремонтировал.',
                         en: 'Huge thanks for the excellent work! I called a handyman to repair my cooktop, and the result exceeded all expectations. Special thanks to Alexander — a true professional. He quickly identified the problem, found the cause of the fault and repaired everything properly.',
                         ge: 'დიდი მადლობა შესანიშნავი სამუშაოსთვის! გამოვიძახე ოსტატი ქუხნის ზედაპირის შესაკეთებლად და შედეგმა ყველა მოლოდინს გადააჭარბა. განსაკუთრებული მადლობა ოსტატ ალექსანდრეს — ნამდვილი პროფესიონალია. სწრაფად გაერკვა პრობლემაში და ხარისხიანად შეაკეთა.' },
        rvText2:       { ru: 'Поздно вечером обратился за помощью в монтаже телевизора на стену, сразу же ответили, договорились, что днём приедут установят. Мастер приехал вовремя, быстро и качественно сделал свою работу, учёл все пожелания.',
                         en: 'Late in the evening I asked for help mounting a TV on the wall. They answered straight away and agreed that someone would come and install it during the day. The handyman arrived on time, did the job quickly and well, and took all my wishes into account.',
                         ge: 'გვიან საღამოს მივმართე ტელევიზორის კედელზე დამონტაჟების თხოვნით, მაშინვე მიპასუხეს და შევთანხმდით, რომ დღისით მოვიდოდნენ. ოსტატი დროულად მოვიდა, სწრაფად და ხარისხიანად შეასრულა სამუშაო, ყველა სურვილი გაითვალისწინა.' },
        rvText3:       { ru: 'Отличный сервис! Оставил заявку на сайте, мне ответили сразу, согласовали цену, и мастер приехал очень быстро, даже раньше назначенного времени. Задача была непростая — монтаж сложной конструкции и сборка мебели. Мастер всё сделал качественно и аккуратно, всё подогнал по уровню, подробно объяснил.',
                         en: 'Excellent service! I left a request on the website, got an answer straight away, we agreed on the price, and the handyman arrived very quickly — even earlier than scheduled. The job was not a simple one: mounting a complex structure and assembling furniture. He did everything neatly and to a high standard, levelled it all up and explained the details.',
                         ge: 'შესანიშნავი სერვისი! განაცხადი საიტზე დავტოვე, მაშინვე მიპასუხეს, ფასი შევათანხმეთ და ოსტატი ძალიან სწრაფად მოვიდა, დათქმულ დროზე ადრეც კი. დავალება არ იყო მარტივი — რთული კონსტრუქციის მონტაჟი და ავეჯის აწყობა. ოსტატმა ყველაფერი ხარისხიანად და გულდასმით გააკეთა, ყველაფერი დონეზე მოარგო და დაწვრილებით ამიხსნა.' },
        faqCtaTitle:   { ru: 'Остались сомнения?',
                         en: 'Still have doubts?',
                         ge: 'კიდევ გაქვთ ეჭვები?' },
        faqCtaText:    { ru: 'Спросите живого человека — ответим в рабочее время, без обязательств.',
                         en: 'Ask a real person — we reply during working hours, with no obligation.',
                         ge: 'ჰკითხეთ ცოცხალ ადამიანს — გიპასუხებთ სამუშაო დროს, ვალდებულების გარეშე.' },
        faqCtaCall:    { ru: 'Позвонить',
                         en: 'Call',
                         ge: 'დარეკვა' },
        ftPrivacy:   { ru: 'Политика конфиденциальности', en: 'Privacy policy', ge: 'კონფიდენციალურობის პოლიტიკა' },
        ftTerms:     { ru: 'Пользовательское соглашение', en: 'Terms of service', ge: 'მომხმარებლის შეთანხმება' },
        ftDistricts: { ru: 'Районы обслуживания', en: 'Service districts', ge: 'მომსახურების რაიონები' },
        ftRights:    { ru: 'Все права защищены', en: 'All rights reserved', ge: 'ყველა უფლება დაცულია' }
    };

    function t(key) { return T[key][LANG] || T[key].ru; }

    /* ── Значки ──────────────────────────────────────────────
       Контуры рисуем здесь: иначе каждая страница тащила бы
       двенадцать <svg> в разметке. */
    var ICONS = {
        tool:  '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
        drop:  '<path d="M12 2.7s6 6.6 6 10.3a6 6 0 0 1-12 0c0-3.7 6-10.3 6-10.3z"/>',
        bolt:  '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
        plug:  '<path d="M9 2v6"/><path d="M15 2v6"/><path d="M6 8h12v3a6 6 0 0 1-12 0z"/><path d="M12 17v5"/>',
        box:   '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.3 7 12 12 20.7 7"/><line x1="12" y1="22" x2="12" y2="12"/>',
        frame: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/>',
        snow:  '<line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/>',
        washer:'<rect x="4" y="2" width="16" height="20" rx="2"/><circle cx="12" cy="14" r="5"/><line x1="8" y1="6" x2="8.01" y2="6"/>',
        lock:  '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>',
        brush: '<path d="M4 20s2-1 4-1 2 1 4 1 2-1 4-1 4 1 4 1"/><path d="M6 15V4a2 2 0 0 1 4 0v11"/><path d="M14 15V7a2 2 0 0 1 4 0v8"/>',
        truck: '<rect x="1" y="6" width="13" height="10" rx="1.5"/><path d="M14 9h4l3 3.5V16h-7z"/><circle cx="6" cy="18.5" r="2"/><circle cx="17" cy="18.5" r="2"/>',
        pc:    '<rect x="2" y="4" width="20" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/>',
        pin:   '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
        // Облачко реплики — у полоски «не нашли свою задачу».
        chat:  '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 20.5l1.6-4.6A8.3 8.3 0 0 1 3.6 11 8.4 8.4 0 0 1 12 2.6a8.4 8.4 0 0 1 9 8.4z"/>',
        // Трубка — запасной вариант кнопки связи в финальном
        // призыве, если ссылка WhatsApp почему-то не собралась.
        phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'
    };

    /* Значки мессенджеров — готовые картинки из /image/, те же
       самые, что в нижней панели связи. Рисовать их контуром
       нельзя: у WhatsApp и Telegram узнаваемые фирменные знаки,
       и самодельный похожий читается как подделка.

       Размер в атрибутах width/height — чтобы браузер отвёл
       место до загрузки и строка кнопки не дёргалась. */
    function brandIcon(name) {
        /* ⚠️ Без loading="lazy": значок крошечный, а отложенная
           загрузка даёт заметный скачок — кнопка доезжает до
           экрана пустой и значок появляется уже на глазах.
           Размеры в атрибутах — чтобы место было отведено
           заранее и строка не дёргалась. */
        return '<img class="button__brand" src="/image/' + name + '-icon.webp' + ASSET_V + '"' +
               ' alt="" width="24" height="24" decoding="async">';
    }

    /* Страница сервиса в Facebook. Конечный адрес, без
       profile.php?id=… — тот отдаёт 301. */
    var FACEBOOK_URL =
        'https://www.facebook.com/people/' +
        '%D0%9C%D0%B0%D1%81%D1%82%D0%B5%D1%80%D0%B0-' +
        '%D0%93%D1%80%D1%83%D0%B7%D0%B8%D0%B8/61595113524507/';

    /* ⚠️ Своя разметка, а не ICONS + svg(): та функция жёстко ставит
       fill="none" и stroke, под штриховые иконки сайта. Логотип
       Facebook — сплошная фигура, в обводке он не читается. */
    var FACEBOOK_ICON =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 ' +
        '8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.77-3.92 1.1 0 ' +
        '2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 ' +
        '2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94z"/></svg>';

    /* Та же причина своей разметки, что у Facebook выше: логотип
       сплошной, штриховая svg() его не нарисует. */
    var TELEGRAM_ICON =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M21.94 4.3 18.9 19.1c-.23 1.02-.84 1.27-1.7.79l-4.7-3.47-2.27 ' +
        '2.19c-.25.25-.46.46-.95.46l.34-4.8 8.75-7.9c.38-.34-.08-.53-.59-.19l-10.82 ' +
        '6.81-4.66-1.46c-1.01-.32-1.03-1.01.21-1.5l18.23-7.03c.84-.31 1.58.2 1.3 ' +
        '1.3z"/></svg>';

    /* Трубка и конверт для подвала — сплошные, а не штриховые.
       ⚠️ Нельзя брать ICONS + svg(): та функция ставит fill="none"
       и рисует контуром. В списке контактов рядом стоят логотипы
       Facebook и Telegram, залитые целиком, и полые трубка с
       конвертом смотрелись рядом как значки другого набора.
       Поэтому тут своя разметка с fill="currentColor", как у
       логотипов выше.
       ⚠️ Запись `phone` в ICONS оставлена штриховой и не тронута:
       она стоит в кнопках звонка среди других контурных иконок,
       там сплошная выбилась бы ровно так же, но наоборот. */
    var PHONE_ICON =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 ' +
        '2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 ' +
        '1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>';

    /* Клапан нарисован прорезью в самой фигуре (fill-rule evenodd),
       а не линией поверх: светлая черта по светлой заливке читалась
       бы грязным пятном, а не сгибом конверта. */
    var MAIL_ICON =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M2 6.5C2 5.1 3.1 4 4.5 ' +
        '4h15C20.9 4 22 5.1 22 6.5v11c0 1.4-1.1 2.5-2.5 2.5h-15C3.1 20 2 18.9 2 ' +
        '17.5v-11zm2.6-.5L12 11.6 19.4 6H4.6zM20 7.3l-7.4 5.6c-.4.3-.8.3-1.2 ' +
        '0L4 7.3v10.2c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V7.3z"/></svg>';

    /* Google-отзывы: рейтинг, число и ссылки одним местом.
       Те же значения стоят в разметке шести главных и в
       aggregateRating каждой страницы. Руками их не правят: всё
       проставляет `python update-reviews.py <число> <рейтинг>`,
       он же поднимает версию статики.
       Сверено с Google Картами 16.12.2026: 4,9 при 28 отзывах. */
    var GR_RATING = '4,9';
    var GR_COUNT = '28';

    /* Разделитель дробной части зависит от языка: по-английски пишут 4.5,
       по-русски и по-грузински — 4,5. Константа одна на три языка, поэтому
       на EN-странице запятая стояла рядом с aria-label «Rated 4.5 out of
       5» — цифра и подпись противоречили друг другу. */
    function grRating() {
        return LANG === 'en' ? GR_RATING.replace(',', '.') : GR_RATING;
    }
    var GR_PLACE_URL = 'https://maps.app.goo.gl/TrW7KzPo6HohbvBn7';
    var GR_WRITE_URL = 'https://g.page/r/CSw2TjzauF7ZEBE/review';
    /* Часы. Разметка взята из верхней плашки один в один: расписание
       показывается в трёх местах (плашка, подвал, блок после отзывов),
       и три разные иконки часов читались бы как три разных факта.
       Штриховая, в отличие от сплошных логотипов выше. */
    var CLOCK_ICON =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
        'aria-hidden="true"><circle cx="12" cy="12" r="10"/>' +
        '<polyline points="12 6 12 12 16 14"/></svg>';

    /* Клиентский бот под язык страницы: RU/EN/KA — три разных бота.
       ⚠️ Имена обязаны совпадать с share_bot_url в locales/*.py бота.
       В разметке грузинский помечен как ka, разделы сайта лежат в
       /ge/, а LANG здесь уже приведён к 'ge' — отсюда перевод ключа. */
    var CLIENT_BOTS = {
        ru: 'mastera_ru_bot',
        en: 'mastera_en_bot',
        ge: 'mastera_ka_bot'
    };

    function clientBotUrl() {
        /* Параметр start= у Telegram ОДИН на всех, второй дописать нельзя:
           ссылка станет нерабочей. Поэтому канал привлечения уезжает в тот
           же ключ через дефис: site_ru-paid.

           Бот читает его как «site_<язык>[-<канал>]» — язык на прежнем
           месте, старые ссылки без канала работают как раньше.

           ⚠️ getVisitSource() живёт в script.js, а он подключён ПОСЛЕ
           этого файла. Футер строится в init() на DOMContentLoaded, когда
           оба файла с defer уже исполнены, — поэтому функция здесь есть.
           Проверка на всякий случай: если script.js не загрузился, ссылка
           просто останется без канала, а не сломается. */
        var url = 'https://t.me/' + (CLIENT_BOTS[LANG] || CLIENT_BOTS.ru) +
                  '?start=site_' + (LANG === 'ge' ? 'ka' : LANG);
        try {
            if (typeof getVisitSource === 'function') {
                var src = getVisitSource();
                if (src) url += '-' + src;
            }
        } catch (e) { /* канал не определился — ссылка остаётся рабочей */ }
        return url;
    }

    function svg(name, cls) {
        return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" ' +
               'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
               'stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
    }

    /* ── Текущий город ───────────────────────────────────────
       Город страницы определяется ТОЛЬКО адресом.
       /ru/batumi/… — Батуми, всё остальное (/ru/, /ru/tbilisi/…) —
       Тбилиси: корень языка это главная Тбилиси, у неё свой
       заголовок «мастеров Тбилиси» и свои 10 районов.

       ⚠️ Раньше для корня брался город из localStorage, и это
       давало прямое противоречие на экране: посетитель, однажды
       выбравший Батуми, возвращался на /ru/ и видел «Батуми» в
       переключателе над заголовком «Сервис подбора мастеров
       Тбилиси». Память о выборе не может спорить с содержимым
       страницы — страницы у городов разные, и выбор города это
       переход, а не переключение подписи. */
    function currentCity() {
        var parts = location.pathname.split('/').filter(Boolean);
        for (var i = 0; i < CITIES.length; i++) {
            if (parts.indexOf(CITIES[i].slug) !== -1) return CITIES[i];
        }
        return CITIES[0];
    }

    /* Адрес услуги в заданном городе. Страница есть — ведём на
       неё, нет — на форму заявки. На странице услуги якорь
       «#lead» ведёт в никуда, поэтому даём абсолютный путь. */
    /* Какие страницы услуг уже свёрстаны на новом сайте.
       ⚠️ Перечисляем «город/слаг», а не город целиком: пока
       готова одна страница из двенадцати, остальные ссылки
       должны вести на форму, иначе посетитель попадёт в 404.
       Дописывать сюда строку в том же коммите, где появляется
       сама страница. */
    var READY_PAGES = [
        // Тбилиси
        'tbilisi/master-na-chas-tbilisi',
        'tbilisi/santehnik-tbilisi',
        'tbilisi/elektrik-tbilisi',
        'tbilisi/sborka-mebeli-tbilisi',
        'tbilisi/bytovoy-remont-tbilisi',
        'tbilisi/naveska-montazh-tbilisi',
        'tbilisi/gruzchiki-tbilisi',
        'tbilisi/klining-tbilisi',
        'tbilisi/dveri-zamki',
        // Батуми
        'batumi/master-na-chas-batumi',
        'batumi/santehnik-batumi',
        'batumi/elektrik-batumi',
        'batumi/sborka-mebeli-batumi',
        'batumi/bytovoy-remont-batumi',
        'batumi/naveska-montazh-batumi',
        'batumi/gruzchiki-batumi',
        'batumi/klining-batumi',
        'batumi/dveri-zamki'
    ];

    function serviceSlug(service, citySlug) {
        return service.slugs[citySlug] || service.slugs.tbilisi;
    }

    function serviceHref(service, citySlug) {
        var slug = serviceSlug(service, citySlug);
        if (READY_PAGES.indexOf(citySlug + '/' + slug) !== -1) {
            return '/' + LANG + '/' + citySlug + '/' + slug + '/';
        }
        // Страницы ещё нет — ведём на форму, а не в 404.
        return '/' + LANG + '/#lead';
    }

    /* ── Выпадающий список услуг ─────────────────────────── */

    function buildServicesDropdown() {
        var nav = document.querySelector('.site-nav');
        if (!nav) return;

        // Находим пункт «Услуги» — именно его превращаем в кнопку.
        var link = nav.querySelector('a[href$="#services"], a[href="#services"]');
        if (!link) return;

        var city = currentCity().slug;

        var wrap = document.createElement('div');
        wrap.className = 'nav-dropdown';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'site-nav__link nav-dropdown__btn';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-haspopup', 'true');
        btn.innerHTML = t('services') +
            '<svg class="nav-dropdown__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="6 9 12 15 18 9"/></svg>';

        var panel = document.createElement('div');
        panel.className = 'nav-dropdown__panel';

        var grid = document.createElement('div');
        grid.className = 'nav-dropdown__grid';

        SERVICES.forEach(function (s, i) {
            var a = document.createElement('a');
            // Страницы готовы не все: недоделанные ведут на форму,
            // а не в 404. Город берётся из адреса страницы и при
            // жизни страницы не меняется — смена города это переход
            // на главную другого города.
            a.href = serviceHref(s, city);
            a.innerHTML = '<span class="nav-dropdown__icon">' + svg(s.icon) + '</span>' +
                          '<strong>' + (s.name[LANG] || s.name.ru) + '</strong>';
            grid.appendChild(a);
        });

        var all = document.createElement('a');
        all.className = 'nav-dropdown__all';
        all.href = (link.getAttribute('href').indexOf('/') === 0 ? '/' + LANG + '/' : '') + '#services';
        all.innerHTML = '<span>' + t('allServices') + '</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

        panel.appendChild(grid);
        panel.appendChild(all);
        wrap.appendChild(btn);
        wrap.appendChild(panel);
        link.parentNode.replaceChild(wrap, link);

        // Наведение на десктопе, нажатие — везде (на тач-экране
        // события наведения не приходят).
        var timer = null;
        var pinned = false;

        function open(pin) {
            clearTimeout(timer);
            wrap.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
            if (pin) pinned = true;
        }

        function close() {
            pinned = false;
            clearTimeout(timer);
            wrap.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
        }

        // ⚠️ Закрытие с задержкой: между кнопкой и панелью есть
        // зазор 18 px, и без паузы меню захлопывается, пока курсор
        // идёт к нужной услуге.
        function closeSoon() {
            // Если меню закреплено кликом/Enter или фокус внутри — не закрываем.
            if (pinned || wrap.contains(document.activeElement)) return;
            clearTimeout(timer);
            timer = setTimeout(close, 180);
        }

        wrap.addEventListener('mouseenter', function () { open(false); });
        wrap.addEventListener('mouseleave', closeSoon);
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            // Hover и focus лишь показывают панель, но не считаются
            // выбором. Первый клик закрепляет её, повторный — закрывает.
            if (pinned) close(); else open(true);
        });
        btn.addEventListener('focus', function () {
            if (!wrap.classList.contains('is-open')) open(false);
        });
        wrap.addEventListener('focusout', function (e) {
            if (!wrap.contains(e.relatedTarget)) close();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
                close();
                btn.focus();
            }
        });
        document.addEventListener('click', function (e) {
            if (!wrap.contains(e.target)) close();
        });
    }

    /* ── Выпадающий список районов ────────────────────────
       Устроен так же, как список услуг: наведение на десктопе,
       нажатие на тач-экране, та же панель и та же задержка
       закрытия. Отличий два.

       Первое — сетка на 5 колонок: 10 районов Тбилиси ложатся
       ровно в две строки, 5 районов Батуми в одну. В трёх
       колонках (как у услуг) выходило бы четыре строки с одинокой
       записью в последней.

       Второе — без иконок-плашек: у услуг иконка различает
       сантехника и электрика, а 15 одинаковых булавок рядом
       читались бы как шум и съедали бы ширину у названий.

       ⚠️ Подписи берутся из window.MASTERA_CITIES — это CITIES из
       script.js. Он подключён ПОСЛЕ redesign.js, оба с defer,
       поэтому на момент init() справочника ещё нет: меню строится
       по событию load (тот же приём, что у buildContactBar).
       Без ожидания функция тихо вышла бы на первой же проверке. */

    function buildDistrictsDropdown() {
        var nav = document.querySelector('.site-nav');
        if (!nav) return;

        var link = nav.querySelector('a[href$="#districts"], a[href="#districts"]');
        if (!link) return;

        var city = currentCity().slug;
        var pages = DISTRICT_PAGES[city];
        if (!pages) return;

        /* Справочник районов из script.js. Если его нет (скрипт не
           загрузился, порядок подключения изменили) — выходим, и
           пункт остаётся обычной ссылкой на блок районов страницы.
           Это рабочее поведение, а не поломка. */
        var book = window.MASTERA_CITIES;
        if (!Array.isArray(book)) return;

        /* Город сопоставляем по РУССКОМУ названию: в справочнике
           script.js слага города нет вовсе (slug там у района), а
           поле ru — каноническое имя для бота и стабильное. */
        var RU_CITY = { tbilisi: 'Тбилиси', batumi: 'Батуми' };
        var entry = null;
        for (var i = 0; i < book.length; i++) {
            if (book[i] && book[i].ru === RU_CITY[city]) {
                entry = book[i];
                break;
            }
        }
        if (!entry || !Array.isArray(entry.districts)) return;

        /* Берём только районы, у которых есть страница: запись без
           страницы пропускаем молча — ссылка вела бы в 404, а это
           хуже отсутствующего пункта. */
        var items = entry.districts.filter(function (d) { return pages[d.slug]; });
        if (!items.length) return;

        var wrap = document.createElement('div');
        wrap.className = 'nav-dropdown';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'site-nav__link nav-dropdown__btn';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-haspopup', 'true');
        btn.innerHTML = t('districts') +
            '<svg class="nav-dropdown__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="6 9 12 15 18 9"/></svg>';

        var panel = document.createElement('div');
        panel.className = 'nav-dropdown__panel';

        var grid = document.createElement('div');
        grid.className = 'nav-dropdown__grid nav-dropdown__grid--districts';

        items.forEach(function (d) {
            var a = document.createElement('a');
            a.href = '/' + LANG + '/' + city + '/master-na-chas-' + pages[d.slug] + '/';
            /* ⚠️ В справочнике script.js грузинский ключ — ka (код по
               ISO), а в разметке и в LANG здесь — ge. Без перевода
               ключа грузинские подписи молча падали бы в русский
               фолбэк. */
            var name = d[LANG === 'ge' ? 'ka' : LANG] || d.ru;
            a.innerHTML = '<strong>' + name + '</strong>';
            grid.appendChild(a);
        });

        var all = document.createElement('a');
        all.className = 'nav-dropdown__all';
        all.href = (link.getAttribute('href').indexOf('/') === 0 ? '/' + LANG + '/' : '') + '#districts';
        all.innerHTML = '<span>' + t('allDistricts') + '</span>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

        panel.appendChild(grid);
        panel.appendChild(all);
        wrap.appendChild(btn);
        wrap.appendChild(panel);
        link.parentNode.replaceChild(wrap, link);

        var timer = null;
        var pinned = false;

        function open(pin) {
            clearTimeout(timer);
            wrap.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
            if (pin) pinned = true;
        }

        function close() {
            pinned = false;
            clearTimeout(timer);
            wrap.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
        }

        /* Задержка та же, что у услуг: между кнопкой и панелью зазор
           18 px, и без паузы меню захлопывается по пути к району. */
        function closeSoon() {
            // Если меню закреплено кликом/Enter или фокус внутри — не закрываем.
            if (pinned || wrap.contains(document.activeElement)) return;
            clearTimeout(timer);
            timer = setTimeout(close, 180);
        }

        wrap.addEventListener('mouseenter', function () { open(false); });
        wrap.addEventListener('mouseleave', closeSoon);
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            // Hover и focus лишь показывают панель, но не считаются
            // выбором. Первый клик закрепляет её, повторный — закрывает.
            if (pinned) close(); else open(true);
        });
        btn.addEventListener('focus', function () {
            if (!wrap.classList.contains('is-open')) open(false);
        });
        wrap.addEventListener('focusout', function (e) {
            if (!wrap.contains(e.relatedTarget)) close();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && wrap.classList.contains('is-open')) {
                close();
                btn.focus();
            }
        });
        document.addEventListener('click', function (e) {
            if (!wrap.contains(e.target)) close();
        });
    }

    /* ── Местности в карточках районов ───────────────────────
       Блок «География» на главных страницах показывал только имя
       района, а те же карточки на лендингах (.area-card) — ещё и
       популярные местности: «Сабуртало, Дельиси». Клиент, который
       не знает деления Тбилиси на районы, по голому названию не
       находил своё место.

       Подсказки берём из справочника script.js (window.
       MASTERA_CITIES), а НЕ вписываем в разметку шести страниц:
       список районов по правилу проекта живёт в одном месте, и
       копия здесь разошлась бы с ним при первой же правке.

       ⚠️ Район ищем по подписи, а не по ссылке: slug страницы и
       slug справочника совпадают не всегда (Старый Батуми —
       stary-batumi против OldBatumi), а подпись в карточке
       напечатана ровно тем же значением, что лежит в справочнике
       под языком страницы.

       ⚠️ В <select> формы те же подсказки намеренно НЕ выводятся
       (см. комментарий к DISTRICTS в script.js): там длинная
       подпись мешает выбору на телефоне. Карточка — другое
       место, в ней вторая строка как раз помогает. */
    function fillDistrictHints() {
        var cards = document.querySelectorAll('.district-card');
        if (!cards.length) return;

        var book = window.MASTERA_CITIES;
        if (!Array.isArray(book)) return;

        var RU_CITY = { tbilisi: 'Тбилиси', batumi: 'Батуми' };
        var cityRu = RU_CITY[currentCity().slug];
        var entry = null;
        for (var i = 0; i < book.length; i++) {
            if (book[i] && book[i].ru === cityRu) { entry = book[i]; break; }
        }
        if (!entry || !Array.isArray(entry.districts)) return;

        /* Ключи справочника — ru/en/ka, а LANG здесь ge: в
           разметке сайта грузинский раздел называется /ge/, тогда
           как код языка по ISO — ka. Без перевода ключа подписи
           молча падали бы в русский фолбэк. */
        var key = LANG === 'ge' ? 'ka' : LANG;
        var hintKey = 'hint' + key.charAt(0).toUpperCase() + key.slice(1);

        /* В справочнике у района три местности — он питает и
           другие места. В карточку главной они не влезают:
           карточек 15, сетка даёт ~217 px, а трём местностям
           нужно 331-430 px (замерено). Обрезка многоточием на
           полуслове выглядит поломкой, поэтому список режем
           заранее, по месту: ниже, когда карточки уже в DOM и
           ширину видно, оставляем столько местностей, сколько
           помещается целиком, но не меньше одной. */
        var byName = {};
        entry.districts.forEach(function (d) {
            var name = d[key] || d.ru;
            if (!name) return;
            var low = name.toLowerCase();
            byName[name] = (d[hintKey] || d.hintRu || '')
                .split(',')
                .map(function (s) { return s.trim(); })
                .filter(Boolean)
                /* Отбрасываем местность, совпадающую с названием
                   района: у Дигоми и Ортачалы первая в списке —
                   сам район, и подсказка читалась «Дигоми /
                   Дигоми», не добавляя ничего. В справочнике
                   такой повтор уместен (там список местностей
                   полный), в карточке — нет. */
                .filter(function (s) { return s.toLowerCase() !== low; });
        });

        var built = [];
        Array.prototype.forEach.call(cards, function (card) {
            // Уже достроена (повторный вызов) — не трогаем.
            if (card.querySelector('.district-card__name')) return;

            /* Имя лежит голым текстовым узлом рядом со значком.
               Берём именно его, а не textContent всей карточки:
               внутри есть ещё <svg>, и его разметка в текст не
               попадает, но пробелы вокруг — да. */
            var textNode = null;
            for (var n = 0; n < card.childNodes.length; n++) {
                var node = card.childNodes[n];
                if (node.nodeType === 3 && node.nodeValue.trim()) {
                    textNode = node;
                    break;
                }
            }
            if (!textNode) return;

            var name = textNode.nodeValue.trim();
            var parts = byName[name];
            if (!parts || !parts.length) return;   // нет в справочнике — оставляем как есть

            var wrap = document.createElement('span');
            wrap.className = 'district-card__text';

            var nameEl = document.createElement('span');
            nameEl.className = 'district-card__name';
            nameEl.textContent = name;

            var hintEl = document.createElement('span');
            hintEl.className = 'district-card__hint';
            hintEl.textContent = parts[0];

            wrap.appendChild(nameEl);
            wrap.appendChild(hintEl);
            card.replaceChild(wrap, textNode);

            built.push({ hint: hintEl, parts: parts });
        });

        /* Вторую местность добавляем отдельным проходом, когда
           все карточки уже в DOM: ширину можно только замерить,
           а замер после каждой вставки заставлял бы браузер
           пересчитывать раскладку по кругу.

           Условие — подсказка помещается целиком (scrollWidth не
           больше clientWidth). Если нет, остаётся одна местность:
           лучше короткая, но читаемая подсказка, чем обрезанная
           многоточием на середине слова. */
        built.forEach(function (item) {
            if (item.parts.length < 2) return;
            var one = item.hint.textContent;
            item.hint.textContent = item.parts[0] + ', ' + item.parts[1];
            if (item.hint.scrollWidth > item.hint.clientWidth) {
                item.hint.textContent = one;
            }
        });
    }

    /* ── Центрирование выпадающих панелей по экрану ───────
       Панели услуг и районов должны стоять ровно по середине
       окна, а не под своей кнопкой: кнопки стоят в разных местах
       шапки, и панель шириной 760 px, привязанная к краю кнопки,
       упиралась в край экрана.

       CSS сам этого не умеет. Панель позиционируется absolute от
       своей кнопки (position: fixed не годится: у .site-header
       есть backdrop-filter, а он делает шапку содержащим блоком
       для fixed-потомков — см. комментарий в redesign.css).
       Поэтому середину экрана добираем арифметикой: в CSS стоит
       left: calc(50% - var(--nav-dd-shift)), а здесь мы считаем,
       насколько центр кнопки отстоит от центра окна.

       ⚠️ Величину нельзя посчитать один раз: она зависит от
       ширины окна, от языка (длина слов двигает пункты меню) и от
       появления полосы прокрутки. Пересчитываем на resize.

       ⚠️ Читаем геометрию ДО записи стиля и пишем всем панелям
       после замеров — иначе каждая запись заставляла бы браузер
       пересчитывать раскладку перед следующим чтением. */

    function centerDropdownPanels() {
        var wraps = document.querySelectorAll('.nav-dropdown');
        if (!wraps.length) return;

        var screenCenter = document.documentElement.clientWidth / 2;
        var shifts = [];

        for (var i = 0; i < wraps.length; i++) {
            var r = wraps[i].getBoundingClientRect();
            shifts.push((r.left + r.width / 2) - screenCenter);
        }

        for (var j = 0; j < wraps.length; j++) {
            wraps[j].style.setProperty('--nav-dd-shift', shifts[j].toFixed(2) + 'px');
        }
    }

    /* ── Переключатель языка: три кнопки → одна ────────────
       В разметке лежат три обычные ссылки: так поисковик видит
       перелинковку языковых версий, и без JS переключатель
       остаётся рабочим. Здесь мы сворачиваем их в одну кнопку с
       выпадающим списком — три кнопки занимали 110 px, которые
       в шапке нужны городу, заявке и кнопке меню. */

    var LANG_NAMES = { ru: 'Русский', en: 'English', ge: 'ქართული' };

    function buildLangSwitch() {
        var box = document.querySelector('.lang-switch');
        if (!box) return;

        var links = box.querySelectorAll('.lang-switch__btn');
        if (links.length < 2) return;

        // Читаем адреса до перестройки: сами ссылки уедут в панель.
        var items = Array.prototype.map.call(links, function (a) {
            return {
                code: (a.textContent || '').trim().toLowerCase(),
                href: a.getAttribute('href'),
                active: a.classList.contains('is-active')
            };
        });

        var wrap = document.createElement('div');
        wrap.className = 'lang-drop';

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lang-drop__btn';
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-haspopup', 'true');
        btn.setAttribute('aria-label', t('lang'));
        btn.innerHTML =
            '<svg class="lang-drop__globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="9"/><path d="M3.2 9h17.6M3.2 15h17.6"/>' +
            '<path d="M12 3a16 16 0 0 1 0 18a16 16 0 0 1 0-18z"/></svg>' +
            '<span class="lang-drop__code">' + LANG.toUpperCase() + '</span>' +
            '<svg class="lang-drop__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="6 9 12 15 18 9"/></svg>';

        var panel = document.createElement('div');
        panel.className = 'lang-drop__panel';

        items.forEach(function (it) {
            var a = document.createElement('a');
            a.href = it.href;
            a.className = 'lang-drop__item' + (it.active ? ' is-active' : '');
            // ⚠️ В атрибуте — код языка по ISO: грузинский это ka,
            // ge — код страны. Экранный диктор по нему выбирает
            // произношение.
            a.setAttribute('lang', it.code === 'ge' ? 'ka' : it.code);
            a.innerHTML = '<span class="lang-drop__abbr">' + it.code.toUpperCase() + '</span>' +
                          '<span class="lang-drop__name">' +
                          (LANG_NAMES[it.code] || it.code.toUpperCase()) + '</span>' +
                          (it.active ? '<svg class="lang-drop__tick" viewBox="0 0 24 24" fill="none" ' +
                           'stroke="currentColor" stroke-width="2.4" stroke-linecap="round" ' +
                           'stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>' : '');
            panel.appendChild(a);
        });

        wrap.appendChild(btn);
        wrap.appendChild(panel);
        box.parentNode.replaceChild(wrap, box);

        var timer = null;

        function open() {
            clearTimeout(timer);
            wrap.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
        }

        function close() {
            wrap.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
        }

        // Та же задержка, что у выпадающих услуг: между кнопкой и
        // панелью есть зазор, и без паузы список захлопывается,
        // пока курсор идёт к нужному языку.
        function closeSoon() {
            clearTimeout(timer);
            timer = setTimeout(close, 180);
        }

        wrap.addEventListener('mouseenter', open);
        wrap.addEventListener('mouseleave', closeSoon);
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            wrap.classList.contains('is-open') ? close() : open();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') close();
        });
        document.addEventListener('click', function (e) {
            if (!wrap.contains(e.target)) close();
        });
    }

    /* ── Подвал ──────────────────────────────────────────────
       Собираем здесь по трём причинам: он одинаков на всех
       страницах, в нём лежит список всех услуг (а он меняется),
       и на страницах политики и соглашения подвала НЕ БЫЛО вовсе
       — человек дочитывал документ и упирался в край страницы.

       ⚠️ Услуги берём из SERVICES — того же справочника, что
       строит меню шапки. Второй список разошёлся бы с первым при
       первой же правке, и подвал увёл бы в 404. */

    function buildFooter() {
        var old = document.querySelector('.site-footer');
        var city = currentCity();

        // Ссылка на услугу в городе страницы: есть готовая
        // страница — ведём на неё, нет — на форму заявки.
        function svcLink(s) {
            var slug = serviceSlug(s, city.slug);
            var ready = READY_PAGES.indexOf(city.slug + '/' + slug) !== -1;
            var href = ready
                ? '/' + LANG + '/' + city.slug + '/' + slug + '/'
                : '/' + LANG + '/#lead';
            return '<li><a href="' + href + '">' +
                   (s.name[LANG] || s.name.ru) + '</a></li>';
        }

        /* Услуги разложены по смыслу, а не подряд: двенадцать
           пунктов одной колонкой читаются как свалка. Группы те
           же, что у донора — техника, бытовые приборы, работы по
           дому. Индексы — порядок в SERVICES. */
        /* ⚠️ Номера — позиции в SERVICES, и они съезжают при любом
           удалении услуги. 14.12.2026 удалили кондиционеры,
           стиральные машины, а затем компьютерного мастера:
           группа «Техника» опустела и убрана целиком, номера
           остальных съехали дважды. При правке SERVICES номера здесь сверять
           обязательно. */
        var GROUPS = [
            // Работы по дому: мастер, сантехник, электрик, мебель,
            // навеска, бытовой ремонт, двери и замки.
            { key: 'ftHome',      idx: [0, 1, 2, 3, 5, 4, 8] },
            // Прочие услуги по дому, не связанные с починкой.
            { key: 'ftTech',      idx: [7, 6] }
        ];

        var cols = GROUPS.map(function (g) {
            var items = g.idx.map(function (i) {
                return SERVICES[i] ? svcLink(SERVICES[i]) : '';
            }).join('');
            /* h4, а не h5: заголовки подвала идут после h2
               «Нужен мастер сегодня?», и уровни нельзя
               перепрыгивать — аудит доступности помечает разрыв
               h2 -> h4 как ошибку навигации. Колонки вложены в
               блок с h3, поэтому здесь ровно следующий уровень. */
            return '<div class="site-footer__col">' +
                   '<h4>' + t(g.key) + '</h4>' +
                   '<ul>' + items + '</ul></div>';
        }).join('');

        // Второй город — ссылка на его главную.
        var other = CITIES.filter(function (c) { return c.slug !== city.slug; })[0];
        var otherHref = '/' + LANG + '/' +
            (other.slug === CITIES[0].slug ? '' : other.slug + '/');

        var tel = pageTel();
        var telText = tel.replace('tel:', '')
            .replace(/^(\+\d{3})(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4');

        var f = document.createElement('footer');
        f.className = 'site-footer';
        f.innerHTML =
            '<div class="container">' +
              '<div class="site-footer__top">' +

                '<div class="site-footer__brand">' +
                  /* Знак и название — теми же классами, что в
                     шапке: подвал и шапка показывают один логотип,
                     и дублировать его стили незачем.
                     ⚠️ .logo__sub здесь НЕ используем: он задуман
                     под «СЕРВИС ДЛЯ ДОМА» — прописные с разрядкой,
                     и часы работы в нём выглядели бы заголовком. */
                  '<div class="logo site-footer__logo">' +
                    '<span class="logo__mark">' + svg('tool') + '</span>' +
                    '<span class="logo__text">' +
                      '<span class="logo__name">Mastera<span class="logo__geo">.ge</span></span>' +
                    '</span>' +
                  '</div>' +
                  '<p class="site-footer__about">' + t('ftAbout') + '</p>' +
                  '<ul class="site-footer__contacts">' +
                    /* Трубка и конверт — сплошные PHONE_ICON и
                       MAIL_ICON, а не штриховые из ICONS: ниже в этом
                       же списке стоят залитые логотипы Facebook и
                       Telegram, и контурные значки читались бы рядом
                       как набор из другого места.
                       Класс .site-footer__line тот же по смыслу, что
                       .site-footer__social ниже (иконка + подпись в
                       строку), но отдельный: у соцсетей подпись легче,
                       а телефон и почта подняты до 650 правилом
                       .site-footer__contacts a. Один класс на всех дал
                       бы им чужую насыщенность. */
                    '<li class="site-footer__line">' +
                      '<a href="' + tel + '">' + PHONE_ICON + '<span>' + telText + '</span></a>' +
                    '</li>' +
                    '<li class="site-footer__line">' +
                      '<a href="mailto:info@mastera.ge">' + MAIL_ICON +
                      '<span>info@mastera.ge</span></a>' +
                    '</li>' +
                    /* ⚠️ Ссылка на Facebook была в футере старого сайта на
                       151 странице, а JS редизайна перерисовывает подвал
                       целиком — и терял её. Это возврат потерянного, а не
                       новый пункт.
                       Адрес сразу конечный: profile.php?id=… отдаёт 301 на
                       /people/…, и прежняя ссылка стоила лишнего редиректа.
                       Место выбрано в контактах, а не в site-footer__links:
                       там юридические ссылки (политика, соглашение), среди
                       них соцсеть теряется.
                       Порядок: телефон, почта, Facebook — это всё способы
                       связаться. Расписание идёт последним и закрывает
                       блок: оно не канал связи, а примечание к ним. */
                    '<li class="site-footer__social">' +
                      '<a href="' + FACEBOOK_URL + '" target="_blank" rel="noopener">' +
                        FACEBOOK_ICON +
                        '<span>' + t('ftFacebook') + '</span>' +
                      '</a>' +
                    '</li>' +
                    /* ⚠️ Клиентский бот СВОЕГО языка — RU/EN/KA — это три
                       разных бота, и путь в них с сайта был потерян.
                       Развилка по языку жила в script.js (buildContactLinks),
                       её снял коммит b1db0b5, переведя кнопки «Написать в
                       Telegram» в личный чат @job_kot. В его сообщении
                       сказано, что ссылка «Telegram-бот» осталась в подвале,
                       но в подвале стоял тот же личный чат: бот исчез с
                       сайта целиком.
                       Здесь восстановлен именно бот. Кнопки «написать»
                       не трогаем — они ведут к живому человеку осознанно,
                       и это разные вещи: чат — спросить, бот — оставить
                       заявку самому.
                       Параметр start=site_<lang> нужен боту для атрибуции:
                       видно, что человек пришёл с сайта. Язык в ключе — на
                       случай, если в одного бота когда-нибудь сведут
                       несколько языков. */
                    '<li class="site-footer__bot">' +
                      '<a href="' + clientBotUrl() + '" target="_blank" rel="noopener">' +
                        TELEGRAM_ICON +
                        '<span>' + t('ftBot') + '</span>' +
                      '</a>' +
                    '</li>' +
                    '<li class="site-footer__hours">' + CLOCK_ICON + '<span>' + t('ftSchedule') + '</span></li>' +
                  '</ul>' +
                '</div>' +

                '<div class="site-footer__services">' +
                  '<h3>' + t('ftAllServices') + '</h3>' +
                  '<div class="site-footer__cols">' + cols + '</div>' +
                '</div>' +

                '<div class="site-footer__info">' +
                  '<h3>' + t('ftCityInfo') + '</h3>' +
                  /* Карточка города — кнопка выбора, как в шапке:
                     подвал последнее, что видит человек, и смена
                     города здесь экономит ему путь наверх. */
                  '<button type="button" class="site-footer__city" data-open-city>' +
                    '<span class="site-footer__city-icon">' + svg('pin') + '</span>' +
                    '<span class="site-footer__city-body">' +
                      '<span class="site-footer__city-label">' + t('ftYourCity') + '</span>' +
                      '<strong>' + (city.name[LANG] || city.name.ru) + '</strong>' +
                    '</span>' +
                    '<svg class="site-footer__city-arrow" viewBox="0 0 24 24" fill="none" ' +
                    'stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
                    'stroke-linejoin="round" aria-hidden="true">' +
                    '<line x1="5" y1="12" x2="19" y2="12"/>' +
                    '<polyline points="12 5 19 12 12 19"/></svg>' +
                  '</button>' +
                  '<ul class="site-footer__links">' +
                    '<li><a href="' + otherHref + '">' +
                      (other.name[LANG] || other.name.ru) + '</a></li>' +
                    /* ⚠️ Страница набора мастеров в репозиторий редизайна
                       НЕ входит: она остаётся от старого сайта и живёт
                       в его оформлении (чёрно-жёлтом). Ссылка рабочая —
                       /<lang>/masters/ отдаёт 200 и там живая анкета.
                       Подписи взяты с прода слово в слово, чтобы при
                       переходе человек видел знакомый пункт.
                       ⚠️ Прежде здесь стоял запрет «пункта быть не
                       должно: страниц нет, ссылка вела в 404». Он был
                       верен для репозитория редизайна и неверен для
                       прода, где эти страницы проиндексированы и
                       работают. Убирая ссылку, сверяйся с ПРОДОМ, а не
                       с содержимым этой папки. */
                    '<li><a href="/' + LANG + '/masters/">' + t('ftMasters') + '</a></li>' +
                    '<li><a href="/' + LANG + '/#districts">' + t('ftDistricts') + '</a></li>' +
                    '<li><a href="/' + LANG + '/privacy/">' + t('ftPrivacy') + '</a></li>' +
                    '<li><a href="/' + LANG + '/terms/">' + t('ftTerms') + '</a></li>' +
                  '</ul>' +
                '</div>' +

              '</div>' +

              '<div class="site-footer__bottom">' +
                '<span>© ' + new Date().getFullYear() +
                  ' Mastera Georgia · ' + t('ftRights') + '</span>' +
                '<span>' + CITIES.map(function (c) {
                    return c.name[LANG] || c.name.ru;
                }).join(' · ') + '</span>' +
              '</div>' +
            '</div>';

        if (old) {
            old.parentNode.replaceChild(f, old);
        } else {
            // Политика и соглашение: подвала в разметке нет.
            document.body.appendChild(f);
        }
    }

    /* ── Модальное окно заявки ───────────────────────────────
       Кнопки «Оставить заявку» разбросаны по всей странице, а
       форма лежит одна — внизу, в секции #lead. Раньше они просто
       прокручивали к ней, и с первого экрана человек проезжал мимо
       всего содержимого, теряя по дороге намерение.

       Окно — нативный <dialog>. showModal() сам выводит его верхним
       слоем (выше шапки, exit-intent и z-index-ловушек), удерживает
       фокус внутри, закрывает по Esc и возвращает фокус на кнопку,
       с которой открыли. Наконец, закрытие синхронное: прежний
       setTimeout на 200 мс мог спрятать уже заново открытое окно,
       если человек успевал нажать кнопку повторно.

       ⚠️ Форма переносится в диалог ОДИН РАЗ при сборке и больше
       никуда не переезжает. Копировать её нельзя: по id
       clientLeadForm в script.js висят обработчик отправки, районы,
       фото и валидаторы, а getElementById вернул бы только первую
       копию. На месте формы в секции #lead остаётся кнопка, которая
       открывает диалог: иначе секция осталась бы без действия.

       Сборка идёт по load: к этому моменту script.js уже навесил
       обработчики и достроил форму (районы, фото). */

    function buildLeadModal() {
        var form = document.getElementById('clientLeadForm');
        if (!form) return;

        var modal = document.createElement('dialog');
        modal.className = 'lead-modal';
        modal.id = 'clientLeadFormModal';
        modal.setAttribute('aria-labelledby', 'leadModalTitle');
        modal.setAttribute('aria-describedby', 'leadModalLead');

        var cityNow = currentCity();

        modal.innerHTML =
            '<div class="lead-modal__window">' +
              '<div class="lead-modal__head">' +
                '<div class="lead-modal__heading">' +
                  '<div class="section-head__eyebrow">' + t('leadEyebrow') + '</div>' +
                  '<h2 class="lead-modal__title" id="leadModalTitle">' + t('leadTitle') + '</h2>' +
                '</div>' +
                '<button type="button" class="lead-modal__close" aria-label="' + t('close') + '">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
                  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                  '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
                '</button>' +
              '</div>' +
              '<div class="lead-modal__scroll">' +
                '<p class="lead-modal__lead" id="leadModalLead">' + t('leadLead') + '</p>' +
                /* Город показываем всегда, даже когда он уже выбран:
                   человек должен видеть, куда поедет мастер. Кнопка
                   открывает ту же модалку городов, что и в шапке —
                   выбор города это переход на другую страницу, и
                   второго механизма для него заводить нельзя. */
                '<div class="lead-modal__city">' +
                  '<span class="lead-modal__city-label">' + t('leadCity') + '</span>' +
                  /* ⚠️ Подписи «Сменить» здесь нет намеренно. Поле
                     выглядит и ведёт себя как список рядом, а у
                     списка шеврон справа и так означает «можно
                     выбрать другое» — слово только дублировало
                     смысл и утяжеляло строку. */
                  '<button type="button" class="lead-modal__city-btn" data-open-city>' +
                    svg('pin') +
                    '<span>' + (cityNow.name[LANG] || cityNow.name.ru) + '</span>' +
                    '<svg class="lead-modal__city-chev" viewBox="0 0 24 24" fill="none" ' +
                    'stroke="currentColor" stroke-width="2.2" stroke-linecap="round" ' +
                    'stroke-linejoin="round" aria-hidden="true">' +
                    '<polyline points="6 9 12 15 18 9"/></svg>' +
                  '</button>' +
                '</div>' +
                '<div class="lead-modal__slot"></div>' +
              '</div>' +
            '</div>';

        document.body.appendChild(modal);

        var slot = modal.querySelector('.lead-modal__slot');
        var scrollArea = modal.querySelector('.lead-modal__scroll');
        var closeBtn = modal.querySelector('.lead-modal__close');

        // Вместо формы в секции #lead оставляем кнопку-открывашку.
        // Она стоит на прежнем месте формы, до того как узел уедет
        // в диалог, и работает через тот же делегированный клик.
        var openCard = document.createElement('div');
        openCard.className = 'lead-cta-card';
        openCard.innerHTML =
            '<h3 class="lead-cta-card__title">' + t('leadCardTitle') + '</h3>' +
            '<p class="lead-cta-card__text">' + t('leadCardText') + '</p>' +
            '<div class="lead-cta-card__action"></div>' +
            '<p class="lead-cta-card__note">' + t('leadCardNote') + '</p>';

        var opener = document.createElement('button');
        opener.type = 'button';
        opener.className = 'button button--primary button--large lead-cta-card__button';
        opener.setAttribute('data-open-lead', '');
        opener.setAttribute('aria-haspopup', 'dialog');
        opener.textContent = t('finalBtn');
        openCard.querySelector('.lead-cta-card__action').appendChild(opener);
        form.parentNode.insertBefore(openCard, form);

        slot.appendChild(form);
        form.classList.add('lead-form--modal');
        document.documentElement.classList.add('lead-dialog-ready');

        var isOpen = false;

        function open(e) {
            if (e) e.preventDefault();
            if (modal.open) return;

            // showModal сам ставит окно в top layer, переводит фон в
            // inert и отдаёт фокус первому элементу (нашему крестику,
            // а не полю ввода): на телефоне клавиатура не выскакивает
            // за секунду до того, как человек прочитал заголовок.
            modal.showModal();
            isOpen = true;
            lockScroll();
            // Новый сеанс начинается с шапки. Ставить scrollTop ДО
            // showModal поздно: у display:none прокрутка не сбрасывается,
            // и окно открывалось бы сразу на нижнем поле прошлого раза.
            scrollArea.scrollTop = 0;
        }

        // Закрываем синхронно: отложенный setTimeout здесь был бы
        // гонкой. Нажал крестик, за 200 мс открыл форму снова — и
        // старый таймер прятал бы уже новое окно, а блокировка
        // прокрутки оставалась бы включённой до перезагрузки.
        // cleanup отдельно от close(): нативный Esc и close() из
        // script.js приходят сюда через событие close.
        function finishClose() {
            if (!isOpen) return;
            isOpen = false;
            unlockScroll();
        }

        function close() {
            if (!modal.open) return;
            modal.close();
            // Не ждём события close: при отправке формы следом
            // открывается благодарность со своим scroll-lock, и
            // отложенный unlock затёр бы её inline-стили.
            finishClose();
        }

        /* Какие кнопки открывают окно.

           Теперь форма постоянно живёт только в диалоге, поэтому
           открывать его должна КАЖДАЯ ссылка на #lead этой страницы:
           раньше подвал и оглавление оставляли для обычной прокрутки,
           но прокрутили бы к секции, где формы уже нет. Исключение
           одно — ссылка на #lead другой страницы: её отдаём браузеру.

           Слушаем на document, потому что часть кнопок (мобильное
           меню, нижняя панель связи, новые блоки ниже) создаётся
           позже этой функции. */
        document.addEventListener('click', function (e) {
            var a = e.target.closest && e.target.closest('a[href$="#lead"], [data-open-lead]');
            if (!a) return;

            /* Карточка района или услуги без своей страницы
               (data-district / data-service): подставляем выбор в
               форму, чтобы человек не искал его в списке заново.
               Делаем это ДО открытия окна — иначе он увидит, как
               значение подставляется само уже на глазах. */
            var preDistrict = a.getAttribute('data-district');
            var preService = a.getAttribute('data-service');
            if (preDistrict || preService) {
                var form = document.getElementById('clientLeadForm');
                if (form) {
                    if (preDistrict) {
                        var ds = form.querySelector('[name="district"]');
                        // Список строит script.js из DISTRICTS. Если
                        // слага там нет, молча ничего не трогаем:
                        // пустой select лучше неверного района.
                        if (ds && ds.querySelector('option[value="' + preDistrict + '"]')) {
                            ds.value = preDistrict;
                            ds.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                    }
                    if (preService) {
                        var ss = form.querySelector('[name="service"]');
                        /* На лендинге это скрытое поле — туда кладём
                           категорию как есть. На главной это список,
                           и в нём ВОСЕМЬ укрупнённых пунктов, а не
                           все категории бота: «Стиральных машин» и
                           «Компьютерной помощи» среди них нет.

                           ⚠️ Поэтому значение сначала сводим к пункту
                           списка. Без этого присваивание молча не
                           срабатывало (проверено: поле оставалось
                           пустым) — select игнорирует значение, для
                           которого нет option. */
                        if (ss) {
                            var val = preService;
                            if (ss.tagName === 'SELECT' &&
                                !ss.querySelector('option[value="' + val + '"]')) {
                                val = LEAD_SELECT_FALLBACK[val] || '';
                            }
                            if (val) {
                                ss.value = val;
                                ss.dispatchEvent(new Event('change', { bubbles: true }));
                            }
                            /* Точная категория — скрытым полем, рядом
                               со списком. Список укрупнённый, и
                               «Настройка Wi-Fi» через него стала бы
                               «Другое»: заявку увидел бы узкий круг
                               мастеров вместо компьютерщиков.
                               script.js читает это поле первым. */
                            setExactService(form, preService);
                        }
                    }
                }
            }
            // Ссылка на форму ДРУГОЙ страницы (/ru/#lead с лендинга):
            // пусть браузер уходит по ней, формы здесь может не быть.
            var href = a.getAttribute('href') || '';
            if (href.indexOf('#') > 0 && href !== '#lead') return;
            open(e);
        });

        // Крестик — обычный <button>; клик по <line> внутри SVG
        // всплывает до него, поэтому closest() на SVG не нужен.
        closeBtn.addEventListener('click', close);
        modal.addEventListener('close', function () {
            // Событие close приходит асинхронно. Если человек уже успел
            // открыть окно снова, это событие относится к прошлому
            // закрытию и снимать блокировку у нового окна нельзя.
            if (modal.open) return;
            finishClose();
        });

        // Клик по подложке приходит на сам <dialog>: окно занимает
        // весь экран, а .lead-modal__window — только его центр.
        modal.addEventListener('click', function (e) {
            if (e.target === modal) close();
        });

        /* Окно благодарности показывает script.js после успешной
           отправки. Закрываем диалог до показа благодарности.
           Прямой вызов между файлами не заводим: событие уже есть. */
        document.addEventListener('mastera:lead-sent', close);

        // Перешли с другой страницы по /ru/#lead (или открыли такую
        // ссылку): браузер к моменту load уже прокрутил к секции,
        // но форма теперь в диалоге. Открываем его и убираем якорь
        // из адресной строки, чтобы возврат «Назад» не открывал окно
        // повторно уже после закрытия.
        if (location.hash === '#lead') {
            try {
                history.replaceState(null, '', location.pathname + location.search);
            } catch (err) { /* file:// и строгие политики — не критично */ }
            open();
        }
    }

    /* ── Блоки-призывы по странице ───────────────────────────
       Три блока, которые должны стоять на всех 129 страницах.
       Собираем их здесь, а не правим разметку: блоки одинаковые
       везде, и вписанные руками они разошлись бы при первой же
       правке текста — как это уже случилось с .local-content.

       Каждый блок проверяет, нет ли его в разметке: на главных
       финальный призыв свёрстан, второй раз его рисовать не надо. */

    /* Категория бота → пункт списка услуг в форме.

       Список в форме укрупнённый: восемь пунктов вместо двенадцати
       с лишним категорий бота. Карточки новых услуг помечены
       категорией бота (её ждёт /site/new-request), и для предвыбора
       её надо свести к существующему пункту.

       ⚠️ Правим здесь только те категории, которых в списке НЕТ.
       Совпадающие («Сантехника», «Клининг» и прочие) подставляются
       напрямую и в этой карте не нужны. */
    var LEAD_SELECT_FALLBACK = {
        // Посудомойки и стиралки — работа сантехническая: подвод
        // воды и слив. Так же их разбирает resolveBotCategory.
        'Стиральные машины': 'Сантехника',
        // Компьютеры и Wi-Fi: своего пункта в укрупнённом списке
        // нет, показываем «Другое». На заявку это НЕ влияет —
        // точная категория уходит скрытым полем service_exact
        // (ниже), и бот получает «Компьютерная помощь».
        'Компьютерная помощь': 'Другое',
        'Кондиционеры': 'Ремонт',
        'Двери и замки': 'Ремонт'
    };

    /* Точная категория заявки в скрытое поле service_exact.

       ⚠️ Поле создаётся здесь, а не в разметке 129 страниц: иначе
       пришлось бы править их все, и на любой забытой странице
       предвыбор молча терял бы категорию.

       ⚠️ Сбрасываем его, когда человек сам меняет список услуг:
       иначе он выбрал бы «Электрика», а заявка ушла бы с прежней
       категорией карточки — выбор на экране разошёлся бы с тем,
       что получит бот. */
    function setExactService(form, category) {
        var hid = form.querySelector('input[name="service_exact"]');
        if (!hid) {
            hid = document.createElement('input');
            hid.type = 'hidden';
            hid.name = 'service_exact';
            form.appendChild(hid);

            var sel = form.querySelector('select[name="service"]');
            if (sel) {
                sel.addEventListener('change', function (ev) {
                    // Снимаем только при ручном выборе: наши
                    // предвыборы шлют событие программно, у них
                    // isTrusted === false.
                    if (ev.isTrusted) hid.value = '';
                });
            }

            /* ⚠️ Чистим поле и после отправки — на form.reset()
               полагаться НЕЛЬЗЯ. Проверено: reset() возвращает
               скрытому полю значение атрибута value, а у созданного
               скриптом его нет, и поле сохраняет прежнее значение.
               Без этого следующая заявка с той же страницы ушла бы
               с категорией предыдущей карточки — человек выбрал бы
               электрику, а мастерам ушла бы «Компьютерная помощь».

               Слушаем то же событие, что закрывает окно: его шлёт
               openThankYou в script.js после успешной отправки. */
            document.addEventListener('mastera:lead-sent', function () {
                hid.value = '';
            });
        }
        hid.value = category || '';
    }

    /* Телефон страницы — из первой ссылки tel: в разметке.
       Запасной вариант на случай страницы без неё: кнопка звонка
       без href была бы кнопкой в никуда. */
    function pageTel() {
        var a = document.querySelector('a[href^="tel:"]');
        return a ? a.getAttribute('href') : 'tel:+995557645196';
    }

    function buildPageCtas() {
        /* На странице мастеров все три блока ниже — клиентские:
           «не нашли свою услугу», «остались вопросы» и финальное
           «опишите задачу — назовём цену». Мастеру они предлагают
           вызвать мастера, а кнопка ведёт на клиентскую форму
           /<lang>/#lead. Свой финал у страницы есть — .m-final. */
        if (IS_MASTERS_PAGE) return;

        /* На шести главных статический финал уже есть, а вместе с ним
           один срединный .price-cta в объединённой секции услуг и цен.
           Остальные промежуточные промо-блоки (cta-strip, est-card,
           steps-cta, faq-cta, task-cta) только повторяли призыв и
           растягивали страницу. На лендингах статического финала нет:
           там сборщик ниже продолжает работать как раньше. */
        if (document.querySelector('.final-cta:not(.final-cta--built)')) return;

        var main = document.querySelector('main') || document.body;

        /* 1. Полоска после списка услуг: «не нашли свою задачу».
              Узкая и в одну строку — это подсказка, а не блок:
              рядом стоит сетка из двенадцати услуг, и второй
              крупный блок соревновался бы с ней за внимание. */
        var services = document.getElementById('services');
        if (services && !document.querySelector('.cta-strip')) {
            /* Болванка только для разбора HTML — в документ она не
               попадает, берём из неё готовый узел. Класса на ней
               нет намеренно: он бы никуда не доехал. Ширину
               полоске задаёт .container секции, внутрь которой мы
               её кладём. */
            var strip = document.createElement('div');
            strip.innerHTML =
                '<div class="cta-strip">' +
                  '<span class="cta-strip__icon">' + svg('chat') + '</span>' +
                  '<span class="cta-strip__body">' +
                    '<strong>' + t('notFoundTitle') + '</strong>' +
                    '<span>' + t('notFoundText') + '</span>' +
                  '</span>' +
                  '<button type="button" class="cta-strip__btn" data-open-lead>' +
                    t('notFoundBtn') + '</button>' +
                '</div>';
            // Внутрь секции, последним: снаружи полоска оторвалась
            // бы от списка услуг и читалась как отдельный блок.
            var sc = services.querySelector('.container') || services;
            sc.appendChild(strip.firstChild);
        }

        /* 2. Карточка предварительной оценки — ВНУТРИ секции районов,
              последним элементом её контейнера. Человек увидел, что
              его район обслуживают, и тут же получает короткий путь
              рядом с длинным (форма ниже).

              ⚠️ Именно внутрь, а не следующей секцией: снаружи карточка
              прижималась вплотную к границе цветного фона секции (замер:
              секция кончалась на 5696, карточка начиналась там же) и висела
              на белом, оторванная от районов. Внутри она лежит на фоне
              секции и читается как её часть.
              ⚠️ Раньше вставлялась перед #lead. На шести главных это
              работало (там перед #lead как раз #districts), но на 141 лендинге
              перед #lead стоят «Другие услуги» со своим призывом cta-strip,
              и карточка падала третьим призывом подряд с зазорами 104 и 0 px.
              ⚠️ В #how ставить нельзя: там уже строится .steps-cta с такой же
              кнопкой — два призыва вплотную. */
        var lead = document.getElementById('lead');
        var districts = document.getElementById('districts');
        if (lead && !document.querySelector('.est-card')) {
            var est = document.createElement('div');
            est.className = 'est-section';
            est.innerHTML =
                  '<div class="est-card">' +
                    '<div class="est-card__head">' +
                      '<h2 class="est-card__title">' + t('estTitle') + '</h2>' +
                      '<span class="est-card__note">' + t('estNote') + '</span>' +
                    '</div>' +
                    '<button type="button" class="est-card__btn" data-open-lead>' +
                      t('finalBtn') +
                      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
                      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
                      'aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/>' +
                      '<polyline points="12 5 19 12 12 19"/></svg>' +
                    '</button>' +
                  '</div>';
            /* Внутрь контейнера районов, последним элементом —
               так карточка лежит на фоне секции и получает её ширину.
               Без .container внутри секции кладём в саму секцию, а если
               секции районов нет вовсе — по-прежнему отдельным блоком
               перед формой: лучше не на идеальном месте, чем нигде.
               ⚠️ В запасном случае карточке нужен свой .container —
               иначе она растянется на всю ширину окна без полей. */
            var dc = districts && (districts.querySelector('.container') || districts);
            if (dc) {
                est.classList.add('est-section--inside');
                dc.appendChild(est);
            } else {
                var wrap = document.createElement('section');
                wrap.className = 'est-section';
                var inner = document.createElement('div');
                inner.className = 'container';
                inner.appendChild(est.firstChild);
                wrap.appendChild(inner);
                lead.parentNode.insertBefore(wrap, lead);
            }
        }

        /* 2a. Призыв после блока «Четыре шага».
               ⚠️ Дыра найдена замером, а не на глаз: между кнопкой
               в prices (экран 6.3) и est-card (экран 9.3) шло три
               экрана подряд без единой точки действия — секции
               «Почему выбирают» и «Четыре шага».
               После «Почему выбирают» призыв намеренно НЕ ставим:
               секция короткая (0.7 экрана), и два призыва подряд
               на полутора экранах давили бы.

               Тема блока — прозрачность процесса, поэтому и текст
               про неё: снимаем последнее возражение («а вдруг
               втянусь и не смогу отказаться»), а не повторяем
               «оставьте заявку» третий раз.

               ⚠️ Секция how тёмная (.section--dark), поэтому
               карточка светлая: на тёмном фоне тёмная подложка
               est-card не читалась бы вовсе. */
        var how = document.getElementById('how');
        if (how && !document.querySelector('.steps-cta')) {
            var sc2 = document.createElement('div');
            sc2.innerHTML =
                '<div class="steps-cta">' +
                  '<div class="steps-cta__body">' +
                    '<strong class="steps-cta__title">' + t('stepsCtaTitle') + '</strong>' +
                    '<span class="steps-cta__text">' + t('stepsCtaText') + '</span>' +
                  '</div>' +
                  /* ⚠️ button--primary обязателен: класс .button сам по
                     себе цвета не даёт, его задают модификаторы. Без
                     него кнопка оставалась серой — это не стиль сайта,
                     а системный вид <button> в браузере. */
                  '<button type="button" ' +
                    'class="button button--primary button--large steps-cta__btn" ' +
                    'data-open-lead>' + t('stepsCtaBtn') + '</button>' +
                '</div>';
            // Внутрь секции: снаружи блок оторвался бы от шагов и
            // читался как самостоятельный, уже четвёртый призыв.
            var hc = how.querySelector('.container') || how;
            hc.appendChild(sc2.firstChild);
        }

        /* 2b. Призыв после FAQ.
               Тема — «остались вопросы», и это естественный мостик
               к живому разговору, а не к форме. Поэтому здесь
               мессенджер и звонок, а не кнопка заявки: человек,
               дочитавший вопросы и не нашедший своего, хочет
               спросить, а не заполнять поля.

               ⚠️ Ссылки берём из window.buildContactLinks() — той
               же функции, что строит кнопки финального блока и
               контактной полосы. Своя t.me-ссылка разошлась бы с
               ними при смене контакта. Функция живёт в script.js
               (грузится с defer), поэтому при её отсутствии блок
               не строим вовсе — так же поступает финальный CTA. */
        /* ⚠️ Блок стоит после «Почему выбирают», а НЕ после FAQ,
           хотя тема «остались вопросы» просилась туда. Замер
           показал, почему нельзя: между низом блока после FAQ и
           финальным призывом остаётся 104 px (0.14 экрана), и
           кнопка «Написать в Telegram» повторяется в обоих —
           два призыва вплотную читаются как баннерный повтор.
           Здесь же он закрывает вторую половину найденной дыры:
           между кнопкой в prices (экран 6.3) и est-card (9.3). */
        var why = document.getElementById('why');
        /* ⚠️ Если buildContactLinks ещё не подъехала — ждём и
           строим блок позже, а не пропускаем его молча.
           script.js грузится с defer, и порядок выполнения двух
           файлов не гарантирован: при холодной загрузке блок
           просто не появлялся.
           Подписки на 'load' мало: документ часто уже complete
           (так было в проверочном iframe — событие не придёт
           никогда). Поэтому короткий повтор по таймеру. */
        if (why && !document.querySelector('.faq-cta') &&
            typeof window.buildContactLinks !== 'function') {
            if (!buildPageCtas._waitContacts) {
                buildPageCtas._waitContacts = 0;
            }
            if (buildPageCtas._waitContacts < 40) {
                buildPageCtas._waitContacts += 1;
                setTimeout(buildPageCtas, 50);
            }
        }
        if (why && !document.querySelector('.faq-cta') &&
            typeof window.buildContactLinks === 'function') {
            var ct = window.buildContactLinks();
            var tgBtn = ct && ct.tgHref
                ? '<a class="button button--ghost button--large" href="' +
                    ct.tgHref + '" target="_blank" rel="noopener">' +
                    brandIcon('telegram') + ct.labels.tg + '</a>'
                : '';
            /* Звонок здесь — главное действие: человек, у которого
               остались сомнения, быстрее получит ответ голосом, чем
               перепиской. Поэтому кнопка выделена тенью и белым
               фоном («парящая»), а Telegram рядом — спокойной
               ссылкой-призраком. */
            var callBtn =
                '<a class="button button--large faq-cta__call" href="' +
                  pageTel() + '">' + svg('phone') + t('faqCtaCall') + '</a>';
            var fc = document.createElement('div');
            fc.innerHTML =
                '<div class="faq-cta">' +
                  '<div class="faq-cta__body">' +
                    '<strong class="faq-cta__title">' + t('faqCtaTitle') + '</strong>' +
                    '<span class="faq-cta__text">' + t('faqCtaText') + '</span>' +
                  '</div>' +
                  '<div class="faq-cta__actions">' + tgBtn + callBtn + '</div>' +
                '</div>';
            var fqc = why.querySelector('.container') || why;
            fqc.appendChild(fc.firstChild);
        }

        /* 3. Финальный призыв. На главных он свёрстан в разметке —
              там его не трогаем. На лендингах его не было вовсе:
              страница заканчивалась формой, и человек, дочитавший
              до конца, упирался в подвал.

           ⚠️ Главное действие — КНОПКА там, где форма есть на
           странице, и ССЫЛКА на /<lang>/#lead там, где её нет
           (политика, соглашение). Кнопка с data-open-lead на
           такой странице нажималась бы вхолостую: открывать
           нечего, и ничего не происходило бы вообще — проверено,
           клик не делал ни-че-го. */
        if (!document.querySelector('.final-cta')) {
            var hasForm = !!document.getElementById('clientLeadForm');
            var mainAction = hasForm
                ? '<button type="button" class="button button--white button--large" data-open-lead>'
                : '<a class="button button--white button--large" href="/' + LANG + '/#lead">';
            var mainClose = hasForm ? '</button>' : '</a>';

            /* Вторая кнопка — «Написать в WhatsApp». Раньше тут
               стоял звонок, но в переписке клиент успевает
               приложить фото и описать задачу, а по телефону
               диктует адрес на слух.

               Ссылку и подпись берём у buildContactLinks() из
               script.js — той же функции, что питает нижнюю
               панель связи: там текст сообщения уже собран под
               услугу, район и город страницы. Свой экземпляр
               этой логики завёл бы вторую правду.

               ⚠️ script.js подключён ПОСЛЕ redesign.js и тоже с
               defer, поэтому к моменту init() функции может ещё
               не быть. Если её нет — ждём load и строим блок
               тогда; без этого кнопка молча осталась бы
               телефонной. Так же устроен buildContactBar(). */
            if (typeof window.buildContactLinks !== 'function') {
                if (document.readyState !== 'complete') {
                    window.addEventListener('load', buildPageCtas, { once: true });
                }
                return;
            }
            var contacts = window.buildContactLinks();
            var secondAction = contacts && contacts.waHref
                ? '<a class="button button--ghost-dark button--large" href="' +
                      contacts.waHref + '" target="_blank" rel="noopener">' +
                      brandIcon('whatsapp') + contacts.labels.wa + '</a>'
                /* Запасной вариант: если ссылка почему-то не
                   собралась, оставляем звонок — кнопка в никуда
                   хуже телефонной. Номер из разметки, а не
                   константой: он уже стоит в шапке каждой
                   страницы. */
                : '<a class="button button--ghost-dark button--large" href="' +
                      pageTel() + '">' + svg('phone') + t('finalCall') + '</a>';
            var fin = document.createElement('section');
            fin.className = 'final-cta final-cta--built';
            fin.innerHTML =
                '<div class="container">' +
                  '<div class="final-cta__card">' +
                    '<div class="final-cta__text">' +
                      '<div class="section-head__eyebrow">' + t('finalEyebrow') + '</div>' +
                      '<h2>' + t('finalTitle') + '</h2>' +
                      '<p>' + t('finalText') + '</p>' +
                    '</div>' +
                    '<div class="final-cta__actions">' +
                      /* Стрелку здесь больше не рисуем: её даёт
                         правило .button::after в redesign.css —
                         одно на все кнопки действия. Разметка со
                         своим <svg> давала вторую стрелку. */
                      mainAction + t('finalBtn') + mainClose +
                      secondAction +
                    '</div>' +
                  '</div>' +
                '</div>';
            main.appendChild(fin);
        }

        /* ── «Решим вашу задачу сегодня» — сразу после отзывов ──

           Место выбрано не произвольно: прочитав чужой опыт,
           человек готов написать — а ближайшая точка действия шла через
           два экрана (районы и форма).

           ⚠️ Строится ТОЛЬКО там, где есть секция отзывов, то есть на
           шести главных. На лендингах услуг и районов свои призывы,
           и ещё одна тёмная полоса читалась бы как повтор баннера. */
        /* 2c. Блок отзывов на лендингах.
              В разметке он есть только на шести главных: блок писали
              руками, а 141 лендинг генерировался своим шаблоном и
              отзывов не получил. Между тем человек приходит на
              «Электрик в Тбилиси» прямо из поиска и на главную может
              не зайти вовсе — подтверждения доверия он не видел бы
              нигде.

              Собираем тот же блок, что на главных, а не похожий:
              тексты, ссылки и структура совпадают дословно.

              ⚠️ Строим ПЕРЕД .task-cta (блок 3 ниже): тот цепляется
              к .reviews и на лендингах не появился бы, не найдя её.
              Порядок двух блоков в коде — часть логики, не случайность.
              ⚠️ Если .reviews уже есть в разметке (главные) — не
              трогаем: иначе получили бы два блока отзывов подряд. */
        var faqSec = document.getElementById('faq');
        if (faqSec && !document.querySelector('.reviews')) {
            var rvStars5 = t('rvStars5');
            var rvReplyLabel = t('rvReplyLabel');
            var rvTr = t('rvTranslated');
            /* Пометка о переводе — только у нерусских версий:
               русский отзыв и есть оригинал. */
            var trMark = rvTr ? ' <em>' + rvTr + '</em>' : '';

            function reviewCard(letter, name, date, text, reply) {
                return '<article class="review-card">' +
                         '<div class="review-card__top">' +
                           '<span class="review-card__avatar" aria-hidden="true">' + letter + '</span>' +
                           '<span class="review-card__who">' +
                             '<span class="review-card__name">' + name + '</span>' +
                             '<span class="review-card__date">' + date + '</span>' +
                           '</span>' +
                         '</div>' +
                         '<div class="review-card__stars" role="img" aria-label="' + rvStars5 + '">★★★★★</div>' +
                         '<p class="review-card__text">' + text + trMark + '</p>' +
                         /* Ответ сервиса — не украшение: он показывает, что
                            на каждый отзыв здесь отвечают. На главных он
                            есть у всех трёх отзывов. */
                         '<div class="review-card__reply">' +
                           '<span class="review-card__reply-label">' + rvReplyLabel + '</span>' +
                           '<p class="review-card__reply-text">' + reply + '</p>' +
                         '</div>' +
                       '</article>';
            }

            var rv = document.createElement('section');
            rv.className = 'reviews';
            rv.id = 'reviews';
            rv.innerHTML =
                '<div class="container">' +
                  '<div class="section-head">' +
                    '<span class="section-head__eyebrow">' + t('rvEyebrow') + '</span>' +
                    '<h2>' + t('rvH2') + '</h2>' +
                  '</div>' +
                  '<div class="reviews__head">' +
                    '<div class="reviews__head-text">' +
                      '<div class="reviews__score">' +
                        '<span class="reviews__score-num" data-gr-rating>' + grRating() + '</span>' +
                        '<span class="reviews__score-meta">' +
                          '<span class="reviews__stars" role="img" aria-label="' + t('rvStarsLabel') + '">★★★★★</span>' +
                          '<span class="reviews__score-label">' +
                            '<span data-gr-count>' + GR_COUNT + '</span> ' + t('rvCount') + ' ' +
                            '<a href="' + GR_PLACE_URL + '" target="_blank" rel="noopener nofollow">' + t('rvMaps') + '</a>' +
                          '</span>' +
                        '</span>' +
                      '</div>' +
                    '<p class="reviews__head-sub">' + t('rvSub') + '</p>' +
                    '</div>' +
                    '<div class="reviews__actions">' +
                      '<a class="button button--white button--large" href="' + GR_PLACE_URL + '" target="_blank" rel="noopener nofollow">' + t('rvRead') + '</a>' +
                      '<a class="reviews__write-link" href="' + GR_WRITE_URL + '" target="_blank" rel="noopener nofollow">' + t('rvWrite') + '</a>' +
                    '</div>' +
                  '</div>' +
                  '<div class="reviews__grid">' +
                    reviewCard('Т', 'Торнике Катамадзе', t('rvDate1'), t('rvText1'), t('rvReply1')) +
                    reviewCard('N', 'Nikolai Toporkov', t('rvDate2'), t('rvText2'), t('rvReply2')) +
                    reviewCard('7', '777Crazy777', t('rvDate3'), t('rvText3'), t('rvReply3')) +
                  '</div>' +
                '</div>';
            /* Перед FAQ: сначала люди подтверждают, что сервису можно
               верить, потом человек идёт в частные вопросы. На главных
               порядок тот же — отзывы выше FAQ. */
            faqSec.parentNode.insertBefore(rv, faqSec);
        }
        var reviews = document.querySelector('.reviews');
        if (reviews && !document.querySelector('.task-cta')) {
            /* Кнопка ведёт в форму на самой странице, а где её нет —
               ссылкой на /<lang>/#lead. Та же развилка, что у финального
               призыва: data-open-lead без формы нажимался бы вхолостую. */
            var tHasForm = !!document.getElementById('clientLeadForm');
            var tOpen = tHasForm
                ? '<button type="button" class="button button--primary button--large" data-open-lead>'
                : '<a class="button button--primary button--large" href="/' + LANG + '/#lead">';
            var tClose = tHasForm ? '</button>' : '</a>';

            var task = document.createElement('section');
            task.className = 'task-cta';
            task.innerHTML =
                '<div class="container">' +
                  '<div class="task-cta__grid">' +
                    '<div class="task-cta__text">' +
                      '<div class="task-cta__eyebrow">' +
                        'MASTERA <span>/ ' + (currentCity().name[LANG] || currentCity().name.ru) + '</span>' +
                      '</div>' +
                      '<h2 class="task-cta__title">' + t('taskTitle') + '</h2>' +
                      '<p class="task-cta__sub">' + t('taskText') + '</p>' +
                    '</div>' +
                    '<div class="task-cta__actions">' +
                      tOpen + t('taskBtn') + tClose +
                      '<div class="task-cta__hours">' + CLOCK_ICON + '<span>' + t('ftSchedule') + '</span></div>' +
                    '</div>' +
                  '</div>' +
                '</div>';
            reviews.parentNode.insertBefore(task, reviews.nextSibling);
        }
    }

    /* ── Модальное окно выбора города ────────────────────── */

    function buildCityModal() {
        var pill = document.querySelector('.city-pill');
        if (!pill) return;

        var modal = document.createElement('dialog');
        modal.className = 'city-modal';
        modal.setAttribute('aria-labelledby', 'cityModalTitle');
        modal.setAttribute('aria-describedby', 'cityModalLead');

        var cards = CITIES.map(function (c) {
            var isNow = c.slug === currentCity().slug;
            // Сохраняем страницу при переходе:
            // /ru/tbilisi/santehnik-tbilisi/ → /ru/batumi/santehnik-batumi/.
            // На главной — просто главная.
            var parts = location.pathname.split('/').filter(Boolean);
            var idx = -1;
            CITIES.forEach(function (x) {
                var i = parts.indexOf(x.slug);
                if (i !== -1) idx = i;
            });
            // Слаг после города: есть — страница услуги/района,
            // нет — главная города (или корневая /ru/).
            var slugInPath = idx !== -1 ? (parts[idx + 1] || '') : '';
            var href;
            if (slugInPath) {
                // Страница услуги: переходим на ту же услугу в
                // другом городе.
                // ⚠️ Меняется не только город в пути, но и сам
                // слаг: santehnik-tbilisi → santehnik-batumi.
                // Простая подмена сегмента города дала бы
                // /ru/batumi/santehnik-tbilisi/ — несуществующий
                // адрес.
                var svcHere = null;
                SERVICES.forEach(function (s) {
                    for (var key in s.slugs) {
                        if (s.slugs[key] === slugInPath) svcHere = s;
                    }
                });
                // Районная страница «мастер на час в районе»: в
                // SERVICES её нет (там только основная услуга
                // master-na-chas-tbilisi/batumi). Ведём на основную
                // «мастер на час» в другом городе.
                var isDistrict = /^master-na-chas-(?!tbilisi$|batumi$)/.test(slugInPath);
                var target;
                if (svcHere) {
                    target = serviceSlug(svcHere, c.slug);
                } else if (isDistrict) {
                    target = 'master-na-chas-' + c.slug;
                } else {
                    target = '';
                }
                if (target && READY_PAGES.indexOf(c.slug + '/' + target) !== -1) {
                    var copy = parts.slice();
                    copy[idx] = c.slug;
                    copy[idx + 1] = target;
                    href = '/' + copy.join('/') + '/';
                } else {
                    // Этой услуги в выбранном городе ещё нет —
                    // ведём на главную выбранного города, а не в ошибку.
                    href = '/' + LANG + '/' + (c.slug === CITIES[0].slug ? '' : c.slug + '/');
                }
            } else {
                // Главная города: ведём на главную выбранного
                // города. Тбилиси — корень /ru/, Батуми — /ru/batumi/.
                href = '/' + LANG + '/' + (c.slug === CITIES[0].slug ? '' : c.slug + '/');
            }
            return '<a class="city-card' + (isNow ? ' is-current' : '') + '" href="' + href +
                   '" data-city="' + c.slug + '">' +
                   '<span class="city-card__icon">' + svg('pin') + '</span>' +
                   '<span class="city-card__body">' +
                   '<strong>' + (c.name[LANG] || c.name.ru) + '</strong>' +
                   '<span class="city-card__note">' + (c.note[LANG] || c.note.ru) + '</span>' +
                   '</span></a>';
        }).join('');

        modal.innerHTML =
            '<div class="city-modal__window">' +
              '<button type="button" class="city-modal__close" data-close aria-label="' + t('close') + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
                'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
              '</button>' +
              '<div class="section-head__eyebrow">' + t('geo') + '</div>' +
              '<h2 class="city-modal__title" id="cityModalTitle">' + t('chooseCity') + '</h2>' +
              '<p class="city-modal__lead" id="cityModalLead">' + t('cityLead') + '</p>' +
              '<div class="city-modal__grid">' + cards + '</div>' +
            '</div>';

        document.body.appendChild(modal);

        function open(e) {
            if (e) e.preventDefault();
            if (modal.open) return;
            modal.showModal();
            // Страница под окном не должна прокручиваться.
            lockScroll();
            var first = modal.querySelector('.city-card');
            if (first) first.focus();
        }

        function close() {
            if (modal.open) modal.close();
        }

        // Нативный Esc тоже приходит сюда событием close. Один выход
        // из парного lockScroll() на каждое закрытие, без таймеров.
        modal.addEventListener('close', function () {
            // Как и у окна заявки: старое событие close могло прийти
            // уже после повторного открытия. Пока диалог открыт, не
            // трогаем общий счётчик блокировки прокрутки.
            if (!modal.open) unlockScroll();
        });

        pill.addEventListener('click', open);

        // ⚠️ Кнопка города в мобильном меню создаётся позже этой
        // модалки, поэтому слушаем через document, а не вешаем
        // обработчик на сам элемент — его в этот момент ещё нет.
        document.addEventListener('click', function (e) {
            if (e.target.closest && e.target.closest('[data-open-city]')) open(e);
        });

        modal.addEventListener('click', function (e) {
            // Подложка теперь ::backdrop, а клик по ней приходит на сам
            // <dialog> (окно занимает весь экран).
            if (e.target === modal) { close(); return; }
            var n = e.target;
            while (n && n !== modal) {
                if (n.getAttribute && n.getAttribute('data-close') !== null) {
                    close();
                    return;
                }
                n = n.parentNode;
            }

            // Карточка города — обычная ссылка на главную этого
            // города (/ru/ или /ru/batumi/). Браузер уходит по ней
            // сам, перехватывать нечего: город определяется адресом
            // страницы, а не состоянием в памяти.
            if (!e.target.closest('.city-card')) return;
            close();
        });
    }

    /* ── Телефон под глазом ──────────────────────────────────
       Номер показан частично, полностью открывается по клику.
       Это не защита от роботов (номер лежит в разметке), а
       конверсия: чтобы узнать телефон, посетитель делает шаг,
       и этот шаг виден в статистике.

       ⚠️ Звонок остаётся рабочим и до раскрытия: href="tel:"
       настоящий. Прятать его смысла нет — на телефоне человек
       жмёт по номеру, а не разглядывает его. */

    function maskPhone(num) {
        // +995 557 645 196 → +995 557 …
        //
        // Открыты код страны и оператора, остаток — многоточие.
        // Посетитель видит, что номер настоящий и местный, но
        // позвонить по нему не может, не раскрыв.
        //
        // ⚠️ Решение владельца 21.11.2026: было `(557) ***-**-96`,
        // стало `557 …`. Звёздочки с двумя открытыми цифрами
        // шумели в шапке; многоточие даёт то же — видно, что за
        // глазком скрыт остаток номера, но без ряби.
        var digits = num.replace(/[^\d]/g, '');
        if (digits.length < 9) return num;

        var country = digits.slice(0, 3);   // 995
        var operator = digits.slice(3, 6);  // 557

        return '+' + country + ' ' + operator + ' …';
    }

    function buildPhoneReveal() {
        var links = document.querySelectorAll('.topbar__phone');

        Array.prototype.forEach.call(links, function (link) {
            if (link.dataset.masked) return;

            var full = link.textContent.trim();
            link.dataset.masked = '1';
            link.dataset.full = full;

            var num = document.createElement('span');
            num.className = 'topbar__phone-num';
            num.textContent = maskPhone(full);

            var eye = document.createElement('span');
            eye.className = 'topbar__phone-eye';
            eye.setAttribute('role', 'button');
            eye.setAttribute('tabindex', '0');
            eye.setAttribute('aria-label', t('showPhone'));
            eye.innerHTML =
                '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
                '<path d="M12 5C7 5 3.1 8.1 1 12c2.1 3.9 6 7 11 7s8.9-3.1 11-7c-2.1-3.9-6-7-11-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>' +
                '</svg>';

            link.textContent = '';
            link.appendChild(num);
            link.parentNode.insertBefore(eye, link.nextSibling);

            var revealed = false;

            function reveal(e) {
                // Глаз раскрывает номер, но не уводит на звонок:
                // иначе на десктопе клик открыл бы приложение.
                if (e) { e.preventDefault(); e.stopPropagation(); }
                // Защита от повторного вызова: на сенсорном экране
                // pointerdown и click приходят оба, и без флага номер
                // раскрывался бы дважды, а eye.remove() падал бы.
                if (revealed) return;
                revealed = true;
                num.textContent = link.dataset.full;
                eye.remove();
            }

            // ⚠️ pointerdown, а не click: на телефоне между касанием и
            // click проходит заметная пауза (браузер ждёт, не будет ли
            // это двойной тап или свайп). Человеку кажется, что сайт
            // подвис, и он жмёт второй раз. pointerdown срабатывает в
            // момент касания — номер раскрывается сразу.
            //
            // click оставлен запасным путём: pointer-события есть не
            // везде, а клавиатурный Enter вообще приходит только так.
            eye.addEventListener('pointerdown', reveal);
            eye.addEventListener('click', reveal);
            eye.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') reveal(e);
            });
        });
    }

    /* ── Мобильное меню ────────────────────────────────────
       Ниже 1120 px пункты меню скрыты, ниже 768 — ещё город и
       кнопка заявки. До этой правки они просто исчезали: на
       телефоне в шапке оставались логотип и язык, а попасть в
       услуги или оставить заявку из шапки было нельзя.

       Панель собирается из тех же данных, что и выпадающее меню
       услуг, плюс ссылки разметки — отдельного списка в HTML нет,
       иначе он разошёлся бы с десктопным. */

    function buildBurger() {
        var actions = document.querySelector('.header-actions');
        var header = document.querySelector('.site-header');
        if (!actions || !header) return;

        var cityObj = currentCity();
        var city = cityObj.slug;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'burger';
        btn.setAttribute('aria-label', t('openMenu'));
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'mobile-menu');
        btn.innerHTML = '<span></span><span></span><span></span>';
        actions.appendChild(btn);

        var menu = document.createElement('div');
        menu.className = 'mobile-menu';
        menu.id = 'mobile-menu';
        menu.hidden = true;
        menu.setAttribute('aria-hidden', 'true');

        var inner = document.createElement('div');
        inner.className = 'container mobile-menu__inner';

        // 1. Город — открывает ту же модалку, что и кнопка шапки
        //    на десктопе.
        var cityBtn = document.createElement('button');
        cityBtn.type = 'button';
        cityBtn.className = 'mobile-menu__city';
        cityBtn.setAttribute('data-open-city', '');
        cityBtn.innerHTML = svg('pin') +
            // ⚠️ Сразу текущий город, а не «Выберите город»:
            // город известен из адреса страницы, и приглашение
            // выбрать то, что уже выбрано, только путает.
            '<span class="mobile-menu__city-label">' +
            (cityObj.name[LANG] || cityObj.name.ru) + '</span>' +
            '<svg class="mobile-menu__city-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<polyline points="9 18 15 12 9 6"/></svg>';
        inner.appendChild(cityBtn);

        // 2. Пункты основного меню — из разметки, чтобы названия
        //    и якоря не пришлось держать в двух местах.
        //    ⚠️ Только прямые потомки: внутри .site-nav к этому
        //    моменту лежит панель выпадающих услуг, и простой
        //    .site-nav a поймал бы все двенадцать — список услуг
        //    задвоился бы (проверено: 16 ссылок вместо 4).
        var navLinks = document.querySelectorAll('.site-nav > a[href]');
        if (navLinks.length) {
            var navGroup = document.createElement('div');
            navGroup.className = 'mobile-menu__group';
            Array.prototype.forEach.call(navLinks, function (src) {
                var a = document.createElement('a');
                a.href = src.getAttribute('href');
                a.className = 'mobile-menu__link';
                a.textContent = (src.textContent || '').trim();
                navGroup.appendChild(a);
            });
            inner.appendChild(navGroup);
        }

        // 3. Услуги. Заголовок нужен: без него список читается как
        //    продолжение пунктов меню.
        var head = document.createElement('p');
        head.className = 'mobile-menu__head';
        head.textContent = t('services');
        inner.appendChild(head);

        var group = document.createElement('div');
        group.className = 'mobile-menu__group';
        SERVICES.forEach(function (s, i) {
            var a = document.createElement('a');
            a.className = 'mobile-menu__link mobile-menu__link--svc';
            a.href = serviceHref(s, city);
            a.innerHTML = '<span class="mobile-menu__icon">' + svg(s.icon) + '</span>' +
                          '<span>' + (s.name[LANG] || s.name.ru) + '</span>';
            group.appendChild(a);
        });
        inner.appendChild(group);

        // 4. Телефон и заявка — внизу, как у донора: до них
        //    долистывают, уже решившись.
        //    ⚠️ Языков здесь нет намеренно: свёрнутая кнопка
        //    языка помещается в шапке на любой ширине (55 px
        //    против прежних 110 у трёх кнопок), и второй список
        //    в меню был бы дублем.
        var phoneSrc = document.querySelector('.topbar__phone');
        if (phoneSrc) {
            var tel = document.createElement('a');
            tel.className = 'mobile-menu__phone';
            tel.href = phoneSrc.getAttribute('href');

            /* ⚠️ Номер ЗАКРЫТ и открывается глазком — как и везде на
               сайте. Раньше здесь он стоял открытым («сюда долистали
               намеренно»), но это ломало смысл маскировки: сборщики
               номеров листают страницу целиком и забирали его из
               меню, пока в шапке он был закрыт. Решение владельца
               10.11.2026 — прятать во всех местах без исключений.

               Полный номер берём из data-full у топбара: туда его
               кладёт buildPhoneReveal() при маскировке. Если меню
               собралось раньше неё, data-full ещё нет — тогда
               читаем видимый текст. */
            var fullNum = (phoneSrc.getAttribute('data-full') ||
                           phoneSrc.textContent || '').trim();

            var telNum = document.createElement('span');
            telNum.className = 'mobile-menu__phone-num';
            telNum.textContent = maskPhone(fullNum);
            tel.appendChild(telNum);

            var telEye = document.createElement('span');
            telEye.className = 'mobile-menu__phone-eye';
            telEye.setAttribute('role', 'button');
            telEye.setAttribute('tabindex', '0');
            telEye.setAttribute('aria-label', t('showPhone'));
            telEye.innerHTML =
                '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
                '<path d="M12 5C7 5 3.1 8.1 1 12c2.1 3.9 6 7 11 7s8.9-3.1 11-7c-2.1-3.9-6-7-11-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm0-6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/>' +
                '</svg>';
            tel.appendChild(telEye);

            function revealMenuPhone(e) {
                // Глазок только раскрывает номер и не звонит: иначе
                // первое же касание уводило бы в набор, и человек не
                // успел бы увидеть, какой номер набирает.
                if (e) { e.preventDefault(); e.stopPropagation(); }
                telNum.textContent = fullNum;
                telEye.remove();
            }

            telEye.addEventListener('click', revealMenuPhone);
            telEye.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') revealMenuPhone(e);
            });

            /* ⚠️ Пока номер скрыт, сама ссылка звонить не должна:
               иначе смысл маскировки теряется — достаточно нажать
               на строку, и номер уйдёт в набор нераскрытым. После
               раскрытия обработчик снимается и ссылка работает. */
            tel.addEventListener('click', function (e) {
                if (telEye.isConnected) {
                    e.preventDefault();
                    revealMenuPhone(e);
                }
            });

            inner.appendChild(tel);
        }

        var cta = document.createElement('a');
        cta.className = 'button button--primary mobile-menu__cta';
        // На странице услуги якорь #lead ведёт на её собственную
        // форму; на главной — тоже на свою. Берём ссылку из кнопки
        // шапки, чтобы не расходиться с ней.
        var headCta = document.querySelector('.header-actions .button');
        cta.href = headCta ? headCta.getAttribute('href') : '#lead';
        cta.textContent = t('callMaster');
        inner.appendChild(cta);

        menu.appendChild(inner);
        header.parentNode.insertBefore(menu, header.nextSibling);

        // ⚠️ Панель прижата к низу шапки, но шапка sticky, а
        // топбар над ней прокручивается: до прокрутки низ шапки на
        // 113 px, после — на 77. Жёсткий top в CSS разошёлся бы с
        // ней, поэтому считаем по факту при каждом открытии.
        function placeUnderHeader() {
            menu.style.top = Math.round(header.getBoundingClientRect().bottom) + 'px';
        }

        function open() {
            placeUnderHeader();
            menu.hidden = false;
            // ⚠️ Принудительный пересчёт стилей, а не
            // requestAnimationFrame: браузер должен увидеть
            // элемент видимым ДО класса, иначе переход не
            // проиграется — но в фоновой вкладке кадры не
            // выдаются, и обратный вызов rAF не приходит вовсе.
            // Меню тогда не открывается совсем: hidden снят, а
            // класса нет. Проверено — ровно так и было.
            void menu.offsetHeight;
            menu.classList.add('is-open');
            btn.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
            btn.setAttribute('aria-label', t('closeMenu'));
            menu.setAttribute('aria-hidden', 'false');
            // ⚠️ Класс в CSS ничего не красит (проверено: правил с
            // .menu-open в redesign.css нет) — он остаётся только
            // как признак состояния для скриптов и отладки.
            // Прокрутку держит общая lockScroll().
            document.body.classList.add('menu-open');
            lockScroll();
        }

        function close() {
            menu.classList.remove('is-open');
            btn.classList.remove('is-open');
            btn.setAttribute('aria-expanded', 'false');
            btn.setAttribute('aria-label', t('openMenu'));
            menu.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('menu-open');
            unlockScroll();
            // Прячем после перехода: hidden сразу оборвал бы его.
            setTimeout(function () {
                if (!menu.classList.contains('is-open')) menu.hidden = true;
            }, 220);
        }

        btn.addEventListener('click', function () {
            menu.classList.contains('is-open') ? close() : open();
        });

        // Переход по ссылке внутри меню закрывает его: якорь на той
        // же странице адрес не меняет, и панель осталась бы висеть
        // поверх того, к чему человек прокрутился.
        //
        // ⚠️ Якорь на ЭТОЙ же странице требует особого обращения, иначе
        // он не работает вовсе. Пока меню открыто, lockScroll() держит
        // body в position: fixed, а unlockScroll() при закрытии
        // возвращает страницу на запомненную позицию
        // (window.scrollTo(0, scrollLockY)). Порядок получался такой:
        // браузер прыгал к якорю → close() снимал блокировку → scrollTo
        // утаскивал обратно. Снаружи это выглядело как мёртвая ссылка:
        // нажимаешь «Как работаем», «Районы», «Вопросы» — и остаёшься
        // там же, где был. Ссылки на другие страницы не ломались:
        // там возврат позиции уже ни на что не влияет.
        //
        // Поэтому для своего якоря переход берём на себя: гасим
        // штатное поведение, закрываем меню и прокручиваем к цели
        // ПОСЛЕ снятия блокировки.
        menu.addEventListener('click', function (e) {
            var a = e.target.closest && e.target.closest('a');
            if (!a) return;

            var href = a.getAttribute('href') || '';
            // Свой якорь — это «#id» длиннее одного символа. Голый «#»
            // ведёт наверх и цели не имеет, его отдаём браузеру.
            var svoyYakor = href.charAt(0) === '#' && href.length > 1;

            if (!svoyYakor) { close(); return; }

            var cel = null;
            try {
                cel = document.getElementById(decodeURIComponent(href.slice(1)));
            } catch (err) {
                cel = document.getElementById(href.slice(1));
            }
            // Якоря с таким id на странице нет (например, пункт меню
            // общий для всех страниц, а секция есть не везде) — пусть
            // браузер решает сам, мы только закрываем панель.
            if (!cel) { close(); return; }

            e.preventDefault();
            close();

            // ⚠️ Ждём снятия блокировки, а не прокручиваем сразу.
            // unlockScroll() внутри close() выполняется синхронно, но
            // свой scrollTo он делает последним — прокрутка отсюда
            // попала бы под него. setTimeout(0) ставит нас в очередь
            // следующим, когда позиция уже восстановлена.
            setTimeout(function () {
                // Отступ на шапку: она sticky и накрыла бы собой
                // заголовок секции, к которой прокрутились.
                var shapka = header.getBoundingClientRect().height || 0;
                var verh = cel.getBoundingClientRect().top +
                           (window.pageYOffset || document.documentElement.scrollTop || 0) -
                           shapka - 12;
                if (verh < 0) verh = 0;

                // Плавность — только если человек её не отключил
                // в системе: при prefers-reduced-motion анимация
                // прокрутки ему противопоказана.
                var bezAnimacii = window.matchMedia &&
                    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

                try {
                    window.scrollTo({
                        top: verh,
                        behavior: bezAnimacii ? 'auto' : 'smooth'
                    });
                } catch (err) {
                    // Старые браузеры не знают объектной формы scrollTo.
                    window.scrollTo(0, verh);
                }

                // Адрес меняем вручную: preventDefault его не обновил,
                // а ссылка на секцию должна оставаться копируемой.
                if (window.history && window.history.pushState) {
                    window.history.pushState(null, '', href);
                }
            }, 0);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('is-open')) close();
        });

        // ⚠️ Возврат на десктоп при открытом меню: без этого панель
        // остаётся в DOM с классом is-open, а блокировка прокрутки
        // на body висит, и страница не скроллится при закрытом с
        // виду меню.
        window.addEventListener('resize', function () {
            if (!menu.classList.contains('is-open')) return;
            if (window.innerWidth > 1120) { close(); return; }
            placeUnderHeader();
        });

        // Страховка: при открытом меню фон держит lockScroll(), так
        // что прокрутке взяться неоткуда. Но если она всё же
        // случится (внешний скрипт, восстановление позиции при
        // возврате назад), панель должна идти за низом шапки —
        // иначе между ними откроется щель. Замер на старом коде:
        // шапка уходила со 113 на 77, а панель оставалась на 113.
        window.addEventListener('scroll', function () {
            if (menu.classList.contains('is-open')) placeUnderHeader();
        }, { passive: true });
    }

    /* ── Подпись города в шапке ───────────────────────────
       Страховка на случай, если в разметке страницы осталось
       чужое название: приводим подпись к городу из адреса.
       Ссылки услуг здесь не трогаем — они уже построены под
       нужный город в buildServicesDropdown(). */
    function syncCityLabel(slug) {
        var city = null;
        CITIES.forEach(function (c) { if (c.slug === slug) city = c; });
        if (!city) return;

        var labels = document.querySelectorAll(
            '.city-pill__label, .mobile-menu__city-label');
        Array.prototype.forEach.call(labels, function (el) {
            el.textContent = city.name[LANG] || city.name.ru;
        });

        var cards = document.querySelectorAll('.city-card');
        Array.prototype.forEach.call(cards, function (c) {
            c.classList.toggle('is-current', c.getAttribute('data-city') === slug);
        });
    }

    // Поиск по полному прайсу лендинга: строки фильтруются по
    // названию, пустые категории прячутся целиком.
    /* ── Нижняя панель связи: WhatsApp и Telegram ────────────
       Закреплена внизу экрана и не исчезает при прокрутке: на
       телефоне клиент решается написать в произвольный момент,
       а кнопки формы к этому времени уже уехали вверх.

       Ссылки берём из buildContactLinks() в script.js — там
       текст сообщения собирается под услугу, район и город
       страницы и выбирается бот по языку. Свой экземпляр этой
       логики здесь завёл бы вторую правду: правка текста в
       одном месте тихо разошлась бы с другим.

       Панель только для мобильных: на десктопе связь есть в
       шапке и подвале, и полоса внизу там лишь закрывала бы
       содержимое. Показ/скрытие — в CSS по max-width. */
    function buildContactBar() {
        if (document.querySelector('.contact-bar')) return;   // уже построена

        // ⚠️ buildContactLinks живёт в script.js, а тот подключён
        // ПОСЛЕ redesign.js и тоже с defer — к моменту init() его
        // код ещё не выполнен, и функции нет. Поэтому панель ждёт
        // полной загрузки, иначе молча не строится (проверено).
        if (typeof window.buildContactLinks !== 'function') {
            if (document.readyState !== 'complete') {
                window.addEventListener('load', buildContactBar, { once: true });
            }
            return;
        }

        var links = window.buildContactLinks();
        if (!links || !links.waHref || !links.tgHref) return;

        var caption = {
            ru: { wa: 'WhatsApp', tg: 'Telegram' },
            en: { wa: 'WhatsApp', tg: 'Telegram' },
            ge: { wa: 'WhatsApp', tg: 'Telegram' }
        }[LANG] || { wa: 'WhatsApp', tg: 'Telegram' };

        var bar = document.createElement('nav');
        bar.className = 'contact-bar';
        // Подпись для скринридера: без неё панель объявляется
        // безымянной группой ссылок.
        bar.setAttribute('aria-label', links.labels.open);

        bar.innerHTML =
            '<a class="contact-bar__btn contact-bar__btn--wa" href="' + links.waHref + '"' +
            ' target="_blank" rel="noopener" aria-label="' + links.labels.wa + '">' +
                '<span class="contact-bar__ico" aria-hidden="true">' +
                    '<img src="/image/whatsapp-icon.webp' + ASSET_V + '" alt="" width="96" height="96"' +
                    ' decoding="async">' +
                '</span>' +
                '<span>' + caption.wa + '</span>' +
            '</a>' +
            '<a class="contact-bar__btn contact-bar__btn--tg" href="' + links.tgHref + '"' +
            ' target="_blank" rel="noopener" aria-label="' + links.labels.tg + '">' +
                '<span class="contact-bar__ico" aria-hidden="true">' +
                    '<img src="/image/telegram-icon.webp' + ASSET_V + '" alt="" width="96" height="96"' +
                    ' decoding="async">' +
                '</span>' +
                '<span>' + caption.tg + '</span>' +
            '</a>';

        document.body.appendChild(bar);
        // Поле снизу у страницы, чтобы панель не накрывала подвал
        // и последние строки текста.
        //
        // ⚠️ Раньше отступ ставился инлайном (document.body.style).
        // Инлайн сильнее любой медиазапроса, поэтому при расширении
        // окна панель пряталась, а 76 px пустоты под подвалом
        // оставались навсегда. Теперь JS только вешает класс, а
        // величину отступа задаёт CSS внутри того же
        // @media (max-width: 768px), что и саму панель: исчезает
        // панель — исчезает и отступ, пересчитывать ничего не надо.
        document.body.classList.add('has-contact-bar');

        /* На мобильном постоянно висящая поверх текста капсула всё
           равно мешала бы читать. Прячем её при движении вниз, а при
           движении вверх и у конца страницы сразу возвращаем. Скролл
           читаем через rAF, чтобы обработчик не дёргал layout на
           каждом событии. inert не даёт фокусу попасть в невидимую
           панель; если фокус уже внутри — не скрываем. */
        var lastY = window.scrollY || window.pageYOffset || 0;
        var frame = 0;
        function syncContactBar() {
            frame = 0;
            var y = window.scrollY || window.pageYOffset || 0;
            var delta = y - lastY;
            lastY = y;
            if (window.innerWidth > 768) {
                bar.classList.remove('is-hidden');
                bar.removeAttribute('inert');
                return;
            }
            var atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 12;
            // В первом экране панель тоже не нужна: hero занят своим
            // главным действием. Показываем её, только когда человек
            // листает вверх или уже у конца страницы.
            var hide = !atEnd && (y < 96 || delta > 8) &&
                       !bar.contains(document.activeElement);
            bar.classList.toggle('is-hidden', hide);
            if (hide) bar.setAttribute('inert', '');
            else bar.removeAttribute('inert');
        }
        window.addEventListener('scroll', function () {
            if (!frame) frame = window.requestAnimationFrame(syncContactBar);
        }, { passive: true });
        syncContactBar();
    }

    function init() {
        // ⚠️ Порядок не произвольный. Бургер собирает панель из уже
        // готовой шапки: пункты меню берёт из .site-nav, телефон —
        // из data-full, куда его кладёт маскировка. Поставить его
        // первым — значит получить панель без услуг и с закрытым
        // маской номером.
        // ⚠️ buildLangSwitch идёт ПОСЛЕ бургера: он заменяет
        // .lang-switch на свою кнопку, а бургер читает оттуда
        // список языков для мобильного меню. Поменять местами —
        // значит остаться на телефоне без выбора языка вовсе: в
        // шапке он ниже 420 px скрыт.
        buildServicesDropdown();
        /* ⚠️ По load, а не сразу: меню районов читает справочник
           из script.js, а тот подключён ниже и на этот момент ещё
           не выполнен. См. комментарий у самой функции. */
        window.addEventListener('load', function () {
            buildDistrictsDropdown();
            // Тот же справочник из script.js, та же причина ждать
            // load: местности в карточках районов на главных.
            fillDistrictHints();
            // Центрируем ПОСЛЕ сборки обоих меню: до неё пункт
            // «Районы» — обычная ссылка, и мерить нечего.
            centerDropdownPanels();
        }, { once: true });

        // Сразу — чтобы панель услуг встала по центру, не дожидаясь
        // картинок страницы: load может прийти заметно позже.
        centerDropdownPanels();

        /* Ширина окна меняет и место кнопки, и центр экрана.
           Пересчёт отложен кадром: resize приходит пачками, а
           считать раскладку на каждое событие незачем. */
        var centerTimer = null;
        window.addEventListener('resize', function () {
            clearTimeout(centerTimer);
            centerTimer = setTimeout(centerDropdownPanels, 120);
        });
        buildPageCtas();
        /* Подвал строим до окна заявки: оно ищет форму, а подвал
           её не трогает — порядок тут только ради предсказуемости
           разметки на момент остальных сборок. */
        buildFooter();
        /* ⚠️ Окно заявки — только по load. Оно переносит в себя
           живую форму #clientLeadForm, а её достраивает script.js
           (районы, блок фото) и на неё же вешает отправку. Этот
           файл грузится ПЕРВЫМ, и на DOMContentLoaded форма ещё
           полуфабрикат — в окно уехал бы пустой селект районов.
           Тот же приём, что у buildContactBar и меню районов. */
        window.addEventListener('load', buildLeadModal, { once: true });
        buildCityModal();
        buildPhoneReveal();
        buildBurger();
        buildLangSwitch();
        buildContactBar();

        // Подпись города приводим к адресу страницы: в разметке
        // части страниц зашито «Тбилиси» независимо от города.
        syncCityLabel(currentCity().slug);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
