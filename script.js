// ============================================
// ОПТИМИЗИРОВАННЫЙ SCRIPT.JS — MULTILINGUAL
// Языки: RU / KA / GE
// ============================================

// ============================================
// ГЛОБАЛЬНЫЕ ПЕРЕВОДЫ (все alert и тексты)
// ============================================

const i18n = {
    ru: {
        phoneInvalid:        'Пожалуйста, введите корректный грузинский номер телефона в формате: +995XXXXXXXXX (9 цифр после +995)',
        nameInvalid:         'Пожалуйста, введите имя буквами — без цифр и символов (минимум 2 буквы)',
        phoneOperator:       'Пожалуйста, введите корректный код оператора. Номер должен начинаться с +995 и далее 55, 56, 57, 58, 59, 51-54, 68, 70-79, 90-99',
        // Иностранный номер: проверяем только правдоподобность длины (E.164).
        // Код страны не навязываем — у приезжих клиентов номер домашней страны.
        phoneForeignInvalid: 'Проверьте номер телефона: укажите его с кодом страны, например +7 916 123 45 67',
        telegramInvalid:     'Пожалуйста, введите корректный Telegram username (например: @username) или номер телефона',
        submitError:         'Ошибка при отправке. Попробуйте ещё раз.',
        // Причины отказа бота, понятные человеку. Во всех случаях заявка уже
        // продублирована на почту, поэтому про потерю не говорим.
        submitContactInText: 'Уберите телефон и ссылки из описания задачи — контакты вы уже указали в полях выше. Заявка принята, мы свяжемся с вами.',
        submitTooMany:       'Вы отправили несколько заявок подряд. Заявка уже у нас — мы свяжемся с вами в ближайшее время.',
        submitTooLong:       'Описание слишком длинное — опишите задачу короче, остальное расскажете мастеру.',
        submitProfanity:     'Пожалуйста, перефразируйте описание задачи.',
        // Надпись на кнопке, пока заявка уходит. Отправка с фото занимает
        // 4–10 секунд, и без обратной связи человек жал кнопку повторно,
        // думая, что промахнулся.
        submitSending:       'Отправляем…',
        telegramRequiredMaster: 'Пожалуйста, укажите Telegram — верификация мастера проходит в Telegram-боте',
        specialtyOtherRequired: 'Пожалуйста, укажите вашу специальность',
        masterFinishTelegram:   '✅ Продолжить в Telegram',
        // Быстрая форма первого экрана: человек оставляет только контакт.
        heroConsent:         'Пожалуйста, подтвердите согласие на обработку данных',
        heroContactEmpty:    'Пожалуйста, укажите номер WhatsApp',
        heroContactInvalid:  'Проверьте номер WhatsApp: для Грузии — 9 цифр, например 555 123 456. Для другой страны — с кодом, например +7 916 123 45 67.',
        photoLabel:          '📷 Фото проблемы (по желанию, до 3)',
        photoAdd:            'Прикрепить фото',
        photoTooMany:        'Можно прикрепить не более 3 фото',
        photoBadType:        'Можно прикреплять только изображения',
        photoTooBig:         'Файл слишком большой (до 10 МБ)',
        photoRemove:         'Удалить',
        urgentLabel:         '🚨 Срочный заказ',
        leadGroupTask:       'Детали задачи',
        leadGroupContact:    'Где вам удобнее общаться?',
        leadContactHint:     'Выберите WhatsApp или Telegram — мастер напишет вам в выбранный мессенджер и уточнит задачу и время выезда.',
        leadWhatsappPlaceholder: 'Например: +995 555 123 456',
        leadWhatsappRecognized: 'Номер WhatsApp: ',
        leadWhatsappLeft: 'Осталось {n} {word}. Для Грузии нужно 9: например, 555 123 456.',
        leadWhatsappLeftIntl: 'Осталось {n} {word}. Для иностранного номера нужно не меньше 9 цифр с кодом страны: например, +7 916 123 45 67.',
        leadWhatsappLeft995: 'Осталось {n} {word} после +995. Например: 555 123 456.',
        leadWhatsappRepeated: 'Похоже, это не настоящий номер. Укажите настоящий номер WhatsApp, например 555 123 456.',
        leadWhatsappRepeatedIntl: 'Похоже, это не настоящий номер. Укажите номер с кодом страны, например +7 916 123 45 67.',
        leadWhatsappCountryCode: 'Проверьте код страны после +. Например, +7 916 123 45 67.',
        leadChooseService:   'Какая задача?',
        leadDetailsSummary:  'Добавить детали (необязательно)',
        leadMessageOptional: 'Коротко опишите задачу (необязательно)',
        leadNoDetails:       'Подробности клиент не указал — уточняем при связи.',
        leadPhoneLabel:      'Телефон (необязательно, для звонка)',
        addressInDescription: 'Укажите в описании только суть задачи, без адреса. Точный адрес вы сообщите мастеру лично, когда он возьмёт заявку.',
        // ⚠️ Коротко — по ширине поля, а не «на глаз». Прежние 60 символов
        // обрезались и на десктопе (поле 378px в правой колонке модалки),
        // и тем более на мобильном, где остаётся всего 264px под текст.
        // Замеряно в браузере: этот вариант — 191px, влезает на обоих
        // размерах с запасом. Смысл сохранён: перечислено, что принимаем.
        // Правя текст, проверяй ширину — подсказка, которой не видно
        // целиком, не подсказывает ничего.
        districtOtherPlaceholder:  'Район, ориентир, метро',
        districtOtherRequired:     'Пожалуйста, укажите район или ближайший ориентир — без этого мастер не поймёт, куда ехать',
        // Подписи полей форм для скринридера (aria-label). На экране их не
        // видно: поля опознаются по placeholder, а он для скринридера не
        // подпись — исчезает при вводе и читается не всеми программами.
        // Особенно важно для <select>: без подписи он объявляется просто
        // «список, свёрнут», и человек не понимает, что именно выбирает.
        a11yName:                  'Ваше имя',
        a11yPhone:                 'Номер телефона',
        a11yTelegram:              'Telegram',
        a11yWhatsapp:              'WhatsApp',
        a11yDistrict:              'Район',
        a11yService:               'Категория работ',
        a11yMessage:               'Описание задачи',
        a11yPhotos:                'Фотографии задачи (до 3 штук)',
        a11yDistrictOther:         'Уточните район или ориентир',
        // Бейдж в окне благодарности. До этого текст был зашит в HTML каждой
        // из 105 страниц и успел разъехаться: на лендингах «15–60 минут», на
        // главных «30–60». Теперь источник один — словарь, HTML не трогаем.
        // Окно благодарности. Собирается в JS (см. buildThankYouModal):
        // в разметке страниц его нет, поэтому до 08.11.2026 клиент
        // основной формы не видел подтверждения вообще.
        thanksTitle:               'Заявка принята!',
        thanksText:                'Заявка уже у мастеров. Свяжемся с вами, чтобы уточнить детали и назвать цену.',
        thanksTextHero:            'Мы получили ваш номер. Напишем в WhatsApp, уточним задачу и назовём цену.',
        // Ночной вариант для быстрой формы: обещать WhatsApp «в течение часа»
        // в 02:00 — значит не сдержать слово. Отдельный текст нужен потому,
        // что общий ночной говорит «свяжемся», а здесь у нас только номер
        // WhatsApp — человек ждал бы звонка.
        thanksTextHeroNight:       'Мы получили ваш номер. Напишем в WhatsApp с {time} — или раньше, если мастер освободится ночью.',
        thanksClose:               'Понятно',
        thanksBadgeLabel:          'Среднее время отклика',
        thanksBadgeValue:          'до часа в рабочее время',
        // Ночной вариант. Показывается в «тихие часы» бота: обещать отклик за
        // час в 01:30 — значит гарантированно его не сдержать и потерять
        // клиента утром, хотя заявка в системе есть и мастер её возьмёт.
        // ⚠️ Подпись не повторяет заголовок окна («Заявка принята!») — иначе
        // одна и та же фраза стоит в окне дважды подряд и выглядит ошибкой.
        thanksBadgeLabelNight:     'Время ответа',
        thanksBadgeValueNight:     'На связи с {time}',
        // Заявка уходит мастерам сразу (ночью — беззвучно), поэтому про
        // «возможно, раньше» говорим честно: ночные заявки иногда берут.
        thanksTextNight:           'Ваша заявка уже у мастеров. Свяжемся с {time} — или раньше, если кто-то возьмёт её ночью.',
        // Для срочных ночных «свяжемся утром» читается как отказ, поэтому
        // текст другой: срочность видна мастерам, но ночью откликов меньше.
        thanksTextNightUrgent:     'Срочную заявку мастера видят сразу. Ночью откликов меньше, поэтому ответ может занять больше времени.',
    },
    ka: {
        phoneInvalid:        'გთხოვთ, შეიყვანოთ სწორი ქართული ტელეფონის ნომერი ფორმატში: +995XXXXXXXXX (9 ციფრი +995-ის შემდეგ)',
        nameInvalid:         'გთხოვთ, შეიყვანოთ სახელი მხოლოდ ასოებით — ციფრებისა და სიმბოლოების გარეშე (მინიმუმ 2 ასო)',
        phoneOperator:       'გთხოვთ, შეიყვანოთ სწორი ოპერატორის კოდი. ნომერი უნდა იწყებოდეს +995-ით და შემდეგ 55, 56, 57, 58, 59, 51-54, 68, 70-79, 90-99',
        phoneForeignInvalid: 'შეამოწმეთ ტელეფონის ნომერი: მიუთითეთ ქვეყნის კოდით, მაგალითად +7 916 123 45 67',
        telegramInvalid:     'გთხოვთ, შეიყვანოთ სწორი Telegram მომხმარებლის სახელი (მაგ: @username) ან ტელეფონის ნომერი',
        submitError:         'გაგზავნისას მოხდა შეცდომა. სცადეთ კიდევ ერთხელ.',
        submitContactInText: 'წაშალეთ ტელეფონი და ბმულები დავალების აღწერიდან — კონტაქტები უკვე მიუთითეთ ზემოთ. განაცხადი მიღებულია, დაგიკავშირდებით.',
        submitTooMany:       'თქვენ რამდენიმე განაცხადი გააგზავნეთ ზედიზედ. განაცხადი უკვე მიღებულია — მალე დაგიკავშირდებით.',
        submitTooLong:       'აღწერა ძალიან გრძელია — აღწერეთ მოკლედ, დანარჩენს ხელოსანს უამბობთ.',
        submitProfanity:     'გთხოვთ, გადააფორმულიროთ დავალების აღწერა.',
        submitSending:       'იგზავნება…',
        telegramRequiredMaster: 'გთხოვთ, მიუთითოთ Telegram — ხელოსნის ვერიფიკაცია მიმდინარეობს Telegram-ბოტში',
        specialtyOtherRequired: 'გთხოვთ, მიუთითოთ თქვენი სპეციალობა',
        masterFinishTelegram:   '✅ გაგრძელება Telegram-ში',
        heroConsent:         'გთხოვთ, დაადასტუროთ თანხმობა მონაცემთა დამუშავებაზე',
        heroContactEmpty:    'გთხოვთ, მიუთითოთ WhatsApp-ის ნომერი',
        heroContactInvalid:  'შეამოწმეთ WhatsApp-ის ნომერი: საქართველოსთვის — 9 ციფრი, მაგალითად 555 123 456. სხვა ქვეყნისთვის — კოდთან ერთად, მაგალითად +7 916 123 45 67.',
        photoLabel:          '📷 პრობლემის ფოტო (სურვილისამებრ, 3-მდე)',
        photoAdd:            'ფოტოს მიმაგრება',
        photoTooMany:        'შეგიძლიათ მიამაგროთ მაქსიმუმ 3 ფოტო',
        photoBadType:        'შესაძლებელია მხოლოდ სურათების მიმაგრება',
        photoTooBig:         'ფაილი ძალიან დიდია (10 მბ-მდე)',
        photoRemove:         'წაშლა',
        urgentLabel:         '🚨 სასწრაფო შეკვეთა',
        leadGroupTask:       'ამოცანის დეტალები',
        leadGroupContact:    'სად მოგწეროთ?',
        leadContactHint:     'აირჩიეთ WhatsApp ან Telegram — ოსტატი მოგწერთ არჩეულ მესენჯერში, დააზუსტებს ამოცანას და ვიზიტის დროს.',
        leadWhatsappPlaceholder: 'მაგალითად: +995 555 123 456',
        leadWhatsappRecognized: 'WhatsApp-ის ნომერი: ',
        leadWhatsappLeft: 'დარჩა {n} {word}. საქართველოსთვის საჭიროა 9 ციფრი: მაგალითად, 555 123 456.',
        leadWhatsappLeftIntl: 'დარჩა {n} {word}. უცხო ქვეყნის ნომრისთვის საჭიროა მინიმუმ 9 ციფრი ქვეყნის კოდთან ერთად: მაგალითად, +7 916 123 45 67.',
        leadWhatsappLeft995: '+995-ის შემდეგ დარჩა {n} {word}. მაგალითად: 555 123 456.',
        leadWhatsappRepeated: 'ეს არ ჰგავს ნამდვილ ნომერს. შეიყვანეთ ნამდვილი WhatsApp-ის ნომერი, მაგალითად 555 123 456.',
        leadWhatsappRepeatedIntl: 'ეს არ ჰგავს ნამდვილ ნომერს. მიუთითეთ ნომერი ქვეყნის კოდით, მაგალითად +7 916 123 45 67.',
        leadWhatsappCountryCode: 'შეამოწმეთ ქვეყნის კოდი +-ის შემდეგ. მაგალითად, +7 916 123 45 67.',
        leadChooseService:   'რა გჭირდებათ?',
        leadDetailsSummary:  'დაამატეთ დეტალები ან ფოტო (სურვილისამებრ)',
        leadMessageOptional: 'მოკლედ აღწერეთ ამოცანა (სურვილისამებრ)',
        leadNoDetails:       'კლიენტმა დეტალები არ მიუთითა — დავაზუსტებთ მიმოწერაში.',
        leadPhoneLabel:      'ტელეფონი (არასავალდებულო, ზარისთვის)',
        addressInDescription: 'აღწერაში მიუთითეთ მხოლოდ დავალება, მისამართის გარეშე. ზუსტი მისამართი უთხარით ხელოსნას, როდესაც იგი აიღებს განაცხადს.',
        districtOtherPlaceholder:  'რაიონი, ორიენტირი, მეტრო',
        districtOtherRequired:     'გთხოვთ, მიუთითოთ რაიონი ან უახლოესი ორიენტირი — ამის გარეშე ხელოსანი ვერ გაიგებს, სად უნდა მივიდეს',
        // Ველების სახელები სკრინრიდერისთვის (aria-label) — ეკრანზე არ ჩანს.
        a11yName:                  'თქვენი სახელი',
        a11yPhone:                 'ტელეფონის ნომერი',
        a11yTelegram:              'Telegram',
        a11yWhatsapp:              'WhatsApp',
        a11yDistrict:              'რაიონი',
        a11yService:               'სამუშაოს კატეგორია',
        a11yMessage:               'დავალების აღწერა',
        a11yPhotos:                'დავალების ფოტოები (3-მდე)',
        a11yDistrictOther:         'დააზუსტეთ რაიონი ან ორიენტირი',
        thanksTitle:               'განაცხადი მიღებულია!',
        thanksText:                'განაცხადი უკვე ხელოსნებთანაა. დაგიკავშირდებით დეტალების დასაზუსტებლად და ფასის დასახელებლად.',
        thanksTextHero:            'მივიღეთ თქვენი ნომერი. მოგწერთ WhatsApp-ში, დავაზუსტებთ ამოცანას და დავასახელებთ ფასს.',
        thanksTextHeroNight:       'მივიღეთ თქვენი ნომერი. მოგწერთ WhatsApp-ში {time}-დან — ან უფრო ადრე, თუ ხელოსანი ღამით გათავისუფლდება.',
        thanksClose:               'გასაგებია',
        thanksBadgeLabel:          'პასუხის საშუალო დრო',
        thanksBadgeValue:          'ერთ საათამდე სამუშაო დროს',
        thanksBadgeLabelNight:     'პასუხის დრო',
        thanksBadgeValueNight:     'დაგიკავშირდებით {time}-დან',
        thanksTextNight:           'თქვენი განაცხადი უკვე ხელოსნებთანაა. დაგიკავშირდებით {time}-დან — ან უფრო ადრე, თუ ვინმე ღამით აიღებს.',
        thanksTextNightUrgent:     'სასწრაფო განაცხადს ხელოსნები მაშინვე ხედავენ. ღამით პასუხები ნაკლებია, ამიტომ მოლოდინი შეიძლება გაგრძელდეს.',
    },
    en: {
        phoneInvalid:        'Please enter a valid Georgian phone number in the format: +995XXXXXXXXX (9 digits after +995)',
        nameInvalid:         'Please enter your name using letters only — no digits or symbols (at least 2 letters)',
        phoneOperator:       'Please enter a valid operator code. The number must start with +995 followed by 55, 56, 57, 58, 59, 51-54, 68, 70-79, 90-99',
        phoneForeignInvalid: 'Please check the phone number: include the country code, for example +7 916 123 45 67',
        telegramInvalid:     'Please enter a valid Telegram username (e.g. @username) or phone number',
        submitError:         'An error occurred while submitting. Please try again.',
        submitContactInText: 'Please remove phone numbers and links from the task description — you have already provided your contacts above. The request has been received, we will get in touch.',
        submitTooMany:       'You have sent several requests in a row. We already have your request and will contact you shortly.',
        submitTooLong:       'The description is too long — keep it short, you can tell the rest to the specialist.',
        submitProfanity:     'Please rephrase the task description.',
        submitSending:       'Sending…',
        telegramRequiredMaster: 'Please provide your Telegram — master verification is done in the Telegram bot',
        specialtyOtherRequired: 'Please specify your specialty',
        masterFinishTelegram:   '✅ Continue in Telegram',
        heroConsent:         'Please confirm your consent to data processing',
        heroContactEmpty:    'Please enter your WhatsApp number',
        heroContactInvalid:  'Check the WhatsApp number: for Georgia — 9 digits, e.g. 555 123 456. For another country — include the code, e.g. +7 916 123 45 67.',
        photoLabel:          '📷 Photo of the problem (optional, up to 3)',
        photoAdd:            'Attach photo',
        photoTooMany:        'You can attach up to 3 photos',
        photoBadType:        'Only images can be attached',
        photoTooBig:         'File is too large (up to 10 MB)',
        photoRemove:         'Remove',
        urgentLabel:         '🚨 Urgent order',
        leadGroupTask:       'Task details',
        leadGroupContact:    'Where should we message you?',
        leadContactHint:     'Choose WhatsApp or Telegram — the specialist will message you in the selected messenger and confirm the task and arrival time.',
        leadWhatsappPlaceholder: 'Example: +995 555 123 456',
        leadWhatsappRecognized: 'WhatsApp number: ',
        leadWhatsappLeft: '{n} {word} left. Georgia needs 9 digits: for example, 555 123 456.',
        leadWhatsappLeftIntl: '{n} {word} left. A foreign number needs at least 9 digits including the country code: for example, +7 916 123 45 67.',
        leadWhatsappLeft995: '{n} {word} left after +995. For example: 555 123 456.',
        leadWhatsappRepeated: 'This doesn’t look like a real number. Enter a real WhatsApp number, for example 555 123 456.',
        leadWhatsappRepeatedIntl: 'This doesn’t look like a real number. Enter a number with its country code, for example +7 916 123 45 67.',
        leadWhatsappCountryCode: 'Check the country code after +. For example, +7 916 123 45 67.',
        leadChooseService:   'What do you need?',
        leadDetailsSummary:  'Add details or a photo (optional)',
        leadMessageOptional: 'Briefly describe the task (optional)',
        leadNoDetails:       'The client did not provide details — we’ll clarify in chat.',
        leadPhoneLabel:      'Phone (optional, for calls)',
        addressInDescription: 'Describe only the task, without the address. Share the exact address with the specialist directly once they take the request.',
        districtOtherPlaceholder:  'District, landmark, metro',
        districtOtherRequired:     'Please specify the district or a nearby landmark — without it the specialist will not know where to go',
        // Field names for screen readers (aria-label) — not visible on screen.
        a11yName:                  'Your name',
        a11yPhone:                 'Phone number',
        a11yTelegram:              'Telegram',
        a11yWhatsapp:              'WhatsApp',
        a11yDistrict:              'District',
        a11yService:               'Service category',
        a11yMessage:               'Task description',
        a11yPhotos:                'Task photos (up to 3)',
        a11yDistrictOther:         'Specify the district or a landmark',
        thanksTitle:               'Request received!',
        thanksText:                'Your request is already with our specialists. We will contact you to confirm the details and name the price.',
        thanksTextHero:            'We have your number. We will message you on WhatsApp, confirm the task and name the price.',
        thanksTextHeroNight:       'We have your number. We will message you on WhatsApp from {time} — or sooner, if a specialist is free tonight.',
        thanksClose:               'Got it',
        thanksBadgeLabel:          'Average response time',
        thanksBadgeValue:          'within an hour during working hours',
        thanksBadgeLabelNight:     'Response time',
        thanksBadgeValueNight:     'We reply from {time}',
        thanksTextNight:           'Your request is already with our specialists. We will get in touch from {time} — or sooner, if someone picks it up tonight.',
        thanksTextNightUrgent:     'Specialists see urgent requests right away. At night there are fewer of them online, so a reply may take longer.',
    }
};

// Версия статики — та же, что в ?v= у <script> и в ASSET_VERSION (sw.js).
// Нужна, чтобы проверить, какой файл реально исполняется у посетителя:
// в консоли `MASTERA_VERSION` отвечает сразу, без сверки размеров и дат.
// Поднимается скриптом bump-version.py вместе с остальными местами.
const MASTERA_VERSION = '529';
window.MASTERA_VERSION = MASTERA_VERSION;

// Личный чат владельца сервиса: сюда ведут кнопки «Написать в Telegram»
// — и CTA на главных, и нижняя панель связи. Это живой диалог, а не бот.
// ⚠️ Не путать со ссылкой «Telegram-бот» в подвале: та ведёт на
// клиентского бота по языку страницы и задана прямо в разметке.
const TELEGRAM_CHAT_URL = 'https://t.me/job_kot';

// Зеркало is_valid_fio в боте (validators.py): там имя проверяется isalpha(),
// и цифры отклоняются. Без проверки здесь мусорное имя уходит в анкете мастера
// в бота, тот её браковал — и мастер вводил заново всё, что заполнил на сайте.
const NAME_PATTERN = /^[\p{L}]{2,}(?:[\s-][\p{L}]{2,})*$/u;

// Тот же смысл для атрибута pattern: браузер компилирует его БЕЗ флага 'u',
// и \p{L} там не работает как класс букв — проверка пропускала бы даже цифры.
// Диапазоны: латиница, кириллица, грузинский (мхедрули).
//
// ⚠️ Обе константы объявлены ЗДЕСЬ, в начале файла, а не рядом с
// validateName ниже. initNamePatternAttr() вызывается из initModalForms()
// по DOMContentLoaded, а тег <script> стоит с defer: документ к этому
// моменту бывает уже разобран не до конца, и обращение к const из
// временной мёртвой зоны падало с «Cannot access 'NAME_PATTERN_ATTR'
// before initialization» — маска имени не проставлялась ни на одной
// странице. const не поднимается, поэтому объявление обязано быть выше
// любого вызова.
const NAME_PATTERN_ATTR =
    '[A-Za-zÀ-ÖØ-öø-ÿĀ-žА-Яа-яЁёა-ჰ]{2,}' +
    '(?:[ \\-][A-Za-zÀ-ÖØ-öø-ÿĀ-žА-Яа-яЁёა-ჰ]{2,})*[ ]*';

// Соответствие «поле формы → ключ подписи в i18n».
// Ключи селекторов намеренно по name/типу, а не по id: id есть не у всех
// полей, а разметка форм одинакова на всех страницах.
// ⚠️ Здесь же, в начале файла, и по той же причине, что NAME_PATTERN_ATTR
// выше: applyFieldLabels() вызывается по DOMContentLoaded, то есть раньше,
// чем разбор файла доходит до середины.
const A11Y_FIELD_LABELS = [
    ['input[name="name"]',        'a11yName'],
    ['input[name="phone"]',       'a11yPhone'],
    ['input[name="telegram"]',    'a11yTelegram'],
    ['input[name="whatsapp"]',    'a11yWhatsapp'],
    ['select[name="district"]',   'a11yDistrict'],
    ['select[name="service"]',    'a11yService'],
    ['textarea[name="message"]',  'a11yMessage'],
    ['input[name="district_other"]',  'a11yDistrictOther'],
    ['.lead-photo-input',         'a11yPhotos'],
];

// Глобальная переменная текущего языка
// window.__FORCE_LANG__ устанавливается в языковых подстраницах (/ru/, /ge/, /en/)
let currentLang = window.__FORCE_LANG__ || 'ru';

// Вспомогательная функция — получить перевод
function t(key) {
    return (i18n[currentLang] || i18n.ru)[key] || i18n.ru[key] || key;
}


// Сообщает в GA4, что форма отказала человеку, и по какой причине.
//
// Зачем: в аналитику уходили ТОЛЬКО успехи (lead_form, generate_lead_client),
// поэтому отказы были невидимы. Клиент, которому форма сказала «нет», просто
// исчезал из статистики, и мы узнавали о проблеме от него самого — если он
// вообще писал. Так было 01.11.2026 и 09.12.2026.
//
// Причина — понятный код (contactRequired, nameInvalid, phoneOperator…):
// он уже описывает проблему и не содержит данных клиента.
//
// Это НЕ ошибка отправки: здесь форма работает правильно, просто человек
// не прошёл проверку. Сбои отправки шлёт reportFormError в канал бота.
function trackFormReject(reasonKey, formName) {
    try {
        if (typeof gtag !== 'function') return;
        gtag('event', 'lead_form_reject', {
            reject_reason: String(reasonKey || 'unknown'),
            form_name: formName || 'lead_form',
            page_path: location.pathname
        });
    } catch (e) {
        // Аналитика не должна мешать человеку заполнять форму.
    }
}


// Показ отказа человеку + отметка в GA4 одной строкой. Принимает КЛЮЧ, а не
// готовый текст: ключ уходит в аналитику как причина, текст — человеку.
function rejectWith(reasonKey, formName) {
    trackFormReject(reasonKey, formName);
    alert(t(reasonKey));
}

// ============================================
// ИНИЦИАЛИЗАЦИЯ
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initModalForms();
    initClientLeadFormTracking();
    initHeroQuickForm();
    // Окно при уходе со страницы — последнее предложение связаться.
    initExitOffer();
    initClientPhotoUpload();
    initClientDistrictOptions();
    initClientUrgentOption();
    initClientLeadFormLayout();
    initOnlineCounter();
    initFAQ();
    initMasterLeadFormTracking();
    // Списки анкеты мастера. Стоит ПЕРЕД applyFieldLabels(): та
    // проставляет подписи уже существующим полям, а города и
    // районы появляются только здесь.
    initMasterFormSelects();
    applyFieldLabels();
});

/* Подписи полей — ещё раз после полной загрузки.
   ⚠️ Окно заявки и нижняя панель контактов собираются в
   redesign.js по событию load, то есть ПОЗЖЕ обработчика выше:
   на DOMContentLoaded их полей в документе ещё нет, и первый
   вызов их не застаёт. Повторный проход подписывает и их.
   Повтор безопасен: applyFieldLabels только проставляет
   aria-label и ничего не накапливает.

   ⚠️ Раньше applyFieldLabels вызывался ТОЛЬКО из setLanguage,
   а тот остался от старого сайта с переключением языка на лету
   и в редизайне не вызывается никогда (у каждого языка свой
   адрес). Из-за этого подписи не проставлялись вовсе, и аудит
   доступности показывал 9 полей без подписи: телефон, имя,
   Telegram, WhatsApp, район, услуга и описание задачи.
   Скринридер объявлял их как «поле ввода, пусто», а <select> —
   как «список, свёрнут», не называя, что именно выбирают.

   ⚠️ Сама подписка на load живёт В КОНЦЕ ФАЙЛА, а не здесь.
   Тег <script> стоит с defer, поэтому документ к моменту разбора
   нередко уже 'complete', и ветка с немедленным вызовом
   срабатывала прямо на этой строке — когда const A11Y_FIELD_LABELS
   (объявлен ниже) ещё в временной мёртвой зоне. В консоли падало
   «Cannot access 'A11Y_FIELD_LABELS' before initialization», и
   подписи не проставлялись ни разу. const не поднимается, поэтому
   вызов обязан стоять после объявления. */
// ============================================
// 2. АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
// ============================================

// Появление карточек по скроллу убрано вместе с CSS-анимациями появления.
// Функция ставила .section-card в opacity:0 и возвращала видимость только
// когда карточка попадала во вьюпорт. Пока элемент прозрачен, он не
// засчитывается в LCP, а в среде без отрисовки кадров (фоновая вкладка,
// рендер поисковика) IntersectionObserver мог не сработать вовсе — и
// карточки услуг оставались невидимыми. Контент показывается сразу.

// ============================================
// 3. ПЛАВНАЯ ПРОКРУТКА
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;

            /* Кнопки-призывы на #lead открывают окно заявки
               (делегированный обработчик в redesign.js). Слушатель
               здесь висит на самом элементе и срабатывает первым.
               Пока окно ещё собирается (window.load), якорь нельзя
               отпускать: иначе браузер или плавная прокрутка уведут
               человека к нижней секции. Запоминаем нажатие — modal
               откроется в конце buildLeadModal. После готовности
               выходим без preventDefault: клик обработает redesign.js. */
            if (href === '#lead') {
                e.preventDefault();
                if (!document.documentElement.classList.contains('lead-dialog-ready')) {
                    window.__leadOpenPending = true;
                }
                return;
            }

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}
// Соответствие «поле формы → ключ подписи в i18n».
// Ключи селекторов намеренно по name/типу, а не по id: id есть не у всех
// полей, а разметка форм одинакова на всех 108 страницах.
/* A11Y_FIELD_LABELS объявлен в начале файла —
   см. комментарий там о временной мёртвой зоне при defer. */

/**
 * Проставляет полям форм aria-label — подпись, которую читает скринридер.
 *
 * Зачем это нужно. Поля опознаются только по placeholder, а он подписью не
 * считается: исчезает при вводе и читается не всеми программами. Хуже всего
 * с <select> — у них placeholder'а нет вовсе, и без подписи скринридер
 * объявляет «список, свёрнут», не называя, что выбирают. Аудит доступности
 * помечает это как critical.
 *
 * Почему в JS, а не атрибутом в разметке: подписи переводятся вместе со
 * страницей (вызов стоит в setLanguage), и правка одна на все 108 страниц
 * вместо 108 одинаковых правок в HTML.
 *
 * На внешний вид не влияет: aria-label не отображается, placeholder и
 * оформление остаются как были.
 */
function applyFieldLabels() {
    const lang = ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru';
    const dict = i18n[lang] || i18n.ru;

    A11Y_FIELD_LABELS.forEach(function (pair) {
        const selector = pair[0];
        const text = dict[pair[1]];
        if (!text) return;
        document.querySelectorAll(selector).forEach(function (el) {
            // Скрытые служебные поля (honeypot _gotcha, hidden service на
            // лендингах) озвучивать не нужно — скринридер их и так пропускает,
            // а лишний aria-label сбивает с толку при отладке.
            if (el.type === 'hidden') return;
            // У клиентской формы теперь настоящие видимые <label for>.
            // aria-label поверх них подменял бы подпись для скринридера.
            if (el.labels && el.labels.length) return;
            el.setAttribute('aria-label', text);
        });
    });
}

function setLanguage(lang) {
    // Обновляем глобальную переменную
    currentLang = lang;

    // Активная кнопка
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // HTML lang атрибут
    document.documentElement.lang = lang;

    // Переводим все элементы с data-атрибутами
    document.querySelectorAll('[data-ru], [data-ka], [data-en]').forEach(element => {
        // Отдельная ветка для .hero-title убрана вместе с эффектом печатной
        // машинки: она существовала только чтобы снять курсор перед переводом.
        // Сам перевод делает общий код ниже — он же обрабатывает hero-title.
        const text = element.dataset[lang];
        if (text) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = text;
            } else if (element.tagName === 'OPTION') {
                element.textContent = text;
            } else if (element.hasAttribute('content')) {
                element.setAttribute('content', text);
            } else {
                element.textContent = text;
            }
        }
    });

    // Placeholders через отдельные атрибуты
    document.querySelectorAll('[data-ru-placeholder], [data-ka-placeholder], [data-en-placeholder]').forEach(element => {
        const placeholder = element.dataset[lang + 'Placeholder'];
        if (placeholder) element.placeholder = placeholder;
    });

    // Подписи полей форм для скринридера — на текущем языке страницы.
    applyFieldLabels();

    // Title страницы
    const titleElement = document.querySelector('title');
    if (titleElement && titleElement.dataset[lang]) {
        titleElement.textContent = titleElement.dataset[lang];
    }

    // Суффиксы счётчиков статистики
    document.querySelectorAll('.stat-number[data-suffix-ru], .stat-number[data-suffix-ka], .stat-number[data-suffix-en]').forEach(element => {
        const suffixKey = lang === 'en' ? 'suffixEn' : lang === 'ka' ? 'suffixKa' : 'suffixRu';
        const newSuffix = element.dataset[suffixKey];
        if (newSuffix) {
            element.dataset.suffix = newSuffix;
            if (element.dataset.animated === 'true') {
                const target = parseInt(element.dataset.target, 10);
                element.textContent = target + newSuffix;
            } else {
                element.textContent = '0' + newSuffix;
            }
        }
    });

    // Meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && metaDesc.dataset[lang]) {
        metaDesc.setAttribute('content', metaDesc.dataset[lang]);
    }

    // title-атрибуты на полях ввода (браузерные подсказки при нативной валидации)
    document.querySelectorAll('input[type="tel"][pattern]').forEach(el => {
        el.title = t('phoneInvalid');
    });
    document.querySelectorAll('input[name="telegram"][pattern]').forEach(el => {
        el.title = t('telegramInvalid');
    });
}

// ============================================
// 8. МОДАЛЬНЫЕ ОКНА
// ============================================

function initModalForms() {
    // Закрытие по клику вне модального окна
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Окно заявки — нативный <dialog> (buildLeadModal в
            // redesign.js), его Esc обрабатывает сам браузер.
            closeThankYou();
        }
    });

    initPhoneFormatting();
    initNamePatternAttr();
}

// Сколько цифр стоит после +995. Ровно как в боте (validators.is_valid_phone:
// 995 + 9 цифр). Ввод обрезается по этой длине — лишние цифры не набрать.
const PHONE_SUBSCRIBER_DIGITS = 9;

// Приводит грузинский номер к виду +995XXXXXXXXX (код страны + 9 цифр).
//
// ⚠️ Отдельно разбирается НЕПОЛНЫЙ код страны («+99», «+9»). Он появляется,
// когда человек стирает номер и доходит до префикса. Без этого остаток «99»
// не считался кодом, и к нему спереди дописывалось «995»: «+995» → Backspace →
// «+99599». Префикс размножался, и очистить поле было невозможно.
function formatGeorgianPhone(raw) {
    const src = (raw || '').trimStart();
    let digits = (raw || '').replace(/\D/g, '');
    if (!digits) return '';

    // Иностранный номер НЕ переделываем в грузинский. Клиент ставит «+» и свой
    // код страны («+7 916 …»), а прежняя маска сносила его и склеивала
    // «995» + цифры: российский +79161234567 превращался в +995 791 612 345 —
    // существующий по виду, но чужой номер. Заявка уходила мастеру с ним, и
    // дозвониться было нельзя. Клиентка из Тбилиси (01.11.2026) не смогла
    // оставить заявку именно поэтому.
    //
    // Признак «номер не грузинский» — явный «+» с кодом, отличным от 995.
    // Без «+» поведение прежнее: короткий местный набор («555123456») по-прежнему
    // получает код страны сам.
    if (src.startsWith('+') && !digits.startsWith('995')) {
        return '+' + digits.substring(0, 15);
    }

    if (digits === '9' || digits === '99') {
        digits = '995';
    } else if (digits.startsWith('995')) {
        // уже с кодом страны — оставляем как есть
    } else if (digits.startsWith('99') && digits.length > 2) {
        digits = '995' + digits.substring(2);
    } else {
        digits = '995' + digits;
    }

    digits = digits.replace(/^9950+/, '995');
    digits = digits.substring(0, 3 + PHONE_SUBSCRIBER_DIGITS);

    const country = digits.substring(0, 3);
    const subscriber = digits.substring(3);
    const groups = subscriber.match(/.{1,3}/g) || [];
    return '+' + country + (groups.length ? ' ' + groups.join(' ') : '');
}

// WhatsApp мастера/клиента может быть привязан к номеру ЛЮБОЙ страны — человек
// переехал в Грузию, а мессенджер остался на домашнем номере. Поэтому здесь
// никакого «+995» не навязываем: оставляем ведущий «+» (если был) и цифры.
//
// Упрощённая схема сайта (v526): локальный 9-значный → +995, 0 + 9 → +995,
// остальное — международный + с кодом страны. Явный «+» при 9 цифрах не
// считаем грузинским локальным: его оставляем как международный номер.
// «00» превращаем в «+». Валидацию длины и одинаковых цифр делает
// whatsappValidationIssue ниже.
function normalizeWhatsappPhone(value) {
    const raw = String(value || '').trim();
    const explicitPlus = raw.startsWith('+');
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (!explicitPlus && digits.length === PHONE_SUBSCRIBER_DIGITS) return '+995' + digits;
    if (!explicitPlus && digits.length === PHONE_SUBSCRIBER_DIGITS + 1 && digits.charAt(0) === '0') return '+995' + digits.slice(1);
    return '+' + digits.substring(0, 15);
}

// Значение поля WhatsApp «как увидит клиент»: цифры и максимум один плюс.
// Местный 9-значный и 0 + 9 остаются без плюса в поле (итог +995 показывает
// синяя строка). Иностранный набор 10–15 цифр получает видимый «+» сразу
// при вводе; «00» превращается в «+» после появления первых цифр кода.
function formatWhatsAppFieldValue(value) {
    const raw = String(value || '');
    const digits = raw.replace(/\D/g, '').substring(0, 15);
    if (!digits) return '';
    if (raw.trimStart().startsWith('+')) return '+' + digits;
    if (digits.indexOf('00') === 0 && digits.length > 2 && digits.charAt(2) !== '0') {
        return '+' + digits.slice(2);
    }
    if (digits.charAt(0) !== '0' && digits.length >= 10) return '+' + digits;
    return digits;
}

// Telegram-ник: первый буквенный символ сразу получает ведущий «@», как в
// самом Telegram. Чисто цифровой ввод не трогаем — это запасной телефон.
function formatTelegramFieldValue(value) {
    const raw = String(value || '').trimStart();
    if (!raw || /^\d+$/.test(raw)) return raw;
    if (!raw.startsWith('@') && !/[A-Za-z_]/.test(raw)) return raw;
    const username = raw.replace(/@/g, '');
    return username ? '@' + username : '@';
}

// Упрощённая проверка сайта: не принимаем слишком короткий номер и номер из
// одних одинаковых цифр. Коды операторов и план нумерации стран не проверяем.
// Максимум 15 цифр уже ограничивает обработчик ввода.
function whatsappIsRepeated(digits) {
    return /^(\d)\1+$/.test(digits);
}

function whatsappValidationIssue(value) {
    const raw = String(value || '').trim();
    if (!raw) return 'empty';
    if (!/^\+?[0-9\s().-]+$/.test(raw)) return 'format';
    let digits = raw.replace(/\D/g, '');
    if (!digits) return 'incomplete_intl';
    const international = raw.startsWith('+') || digits.startsWith('00');
    if (digits.length >= PHONE_SUBSCRIBER_DIGITS && whatsappIsRepeated(digits)) return 'repeated';
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (!digits) return 'incomplete_intl';

    // +995 — единственный код страны, который узнаём отдельно: для него
    // по-прежнему нужны 9 цифр абонента после кода (всего 12).
    if (digits.startsWith('995') && (international || digits.length >= 10)) {
        if (digits.length < 12) return 'incomplete_995';
        if (digits.length !== 12) return 'invalid';
        const subscriber = digits.slice(3);
        if (whatsappIsRepeated(subscriber)) return 'repeated';
        return '';
    }

    if (international) {
        if (digits.length < 9) return 'incomplete_intl';
        if (digits.length > 15) return 'invalid';
        if (digits.charAt(0) === '0') return 'country_code';
        if (whatsappIsRepeated(digits)) return 'repeated';
        return '';
    }

    // 0 + 9 цифр — привычный местный набор через ноль. Одного нуля и
    // восьми цифр ещё недостаточно: говорим «Осталась 1 цифра».
    if (digits.charAt(0) === '0') {
        if (digits.length < 10) return 'incomplete_local';
        if (digits.length === 10) {
            if (whatsappIsRepeated(digits.slice(1))) return 'repeated';
            return '';
        }
        return 'invalid';
    }
    if (digits.length < 9) return 'incomplete_local';
    if (digits.length > 15) return 'invalid';
    if (whatsappIsRepeated(digits)) return 'repeated';
    // 9 цифр — местный; 10–15 — иностранный с кодом, плюс подставит поле.
    return '';
}

function isValidWhatsAppContact(value) {
    return whatsappValidationIssue(value) === '';
}

function normalizeGeorgianPhone(value) {
    const digits = (value || '').replace(/\D/g, '');
    if (!digits) return '';
    // Обрезка «код страны + 9 цифр» верна только для Грузии. Для иностранного
    // номера она калечила контакт: немецкий «+49 151 23456789» (13 цифр)
    // обрезался до «+49 151 2345 6» — по такому номеру не дозвониться.
    // Для не-грузинских держим общий потолок E.164 (15 цифр), как в
    // normalizeWhatsappPhone и normalize_whatsapp бота.
    const limit = digits.startsWith('995') ? 3 + PHONE_SUBSCRIBER_DIGITS : 15;
    return '+' + digits.substring(0, limit);
}

// Форматирование телефонных номеров
function initPhoneFormatting() {
    // Берём оба поля телефона: клиентскую заявку (#leadPhone) и анкету мастера
    // (#masterLeadPhone). Раньше селектор знал только о клиентском, и анкета
    // мастера оставалась БЕЗ маски: подсказка обещала «+995 5XX XXX XXX», а
    // нативный pattern из HTML («^\+995[0-9]{9}$») пробелов не знал и такой
    // номер отклонял. Привычный местный набор «555123456» тоже не проходил —
    // дописывать код страны было некому. Единственный рабочий способ ввода,
    // слитный «+995555123456», в подсказке не значился: мастер упирался в
    // «Введите данные в указанном формате» без шанса понять, чего от него ждут.
    const phoneInputs = document.querySelectorAll('#leadPhone, #masterLeadPhone');
    const whatsappInputs = document.querySelectorAll('input[name="whatsapp"]');
    const PREFIX_LEN = '+995'.length;

    // Нативный pattern из HTML («^\+995[0-9]{9}$») не знает про пробелы, которые
    // расставляет маска, поэтому полностью введённый «+995 555 123 456» считался
    // бы ошибочным. Но просто снять pattern нельзя: тогда у поля остаётся один
    // required, и подставленный при фокусе префикс «+995» уже делает его :valid —
    // CSS красит рамку зелёным на пустом номере, человек думает, что ввод принят.
    // Поэтому pattern не убираем, а заменяем на тот же шаблон С пробелами.
    const PHONE_PATTERN_ATTR = '\\+995 ?[0-9]{3} ?[0-9]{3} ?[0-9]{3}';

    phoneInputs.forEach(input => {
        // Жёсткий pattern вешаем ТОЛЬКО на анкету мастера: мастер работает в
        // Грузии, его рабочий номер местный. В клиентской форме (#leadPhone)
        // номер необязателен и может быть любой страны — нативная проверка
        // браузера там блокировала бы отправку у приезжего клиента ещё до
        // нашей валидации, без внятного объяснения.
        const isClientLead = input.id === 'leadPhone';
        if (!isClientLead) input.setAttribute('pattern', PHONE_PATTERN_ATTR);

        function clampCaret() {
            if (!input.value.startsWith('+995')) return;
            const start = input.selectionStart, end = input.selectionEnd;
            if (start === 0 && end === input.value.length) return;
            if (start < PREFIX_LEN || end < PREFIX_LEN) {
                input.setSelectionRange(Math.max(start, PREFIX_LEN), Math.max(end, PREFIX_LEN));
            }
        }

        input.addEventListener('input', (e) => {
            const el = e.target;
            el.value = formatGeorgianPhone(el.value);
            // Каретку к хвосту двигаем только когда номер реально грузинский:
            // у иностранного «+995» в начале нет, и прыжок курсора сбивал ввод.
            if (el.value.startsWith('+995') && el.selectionStart < PREFIX_LEN) {
                el.setSelectionRange(el.value.length, el.value.length);
            }
        });

        input.addEventListener('keydown', (e) => {
            if (e.key !== 'Backspace' && e.key !== 'Delete') return;
            const el = e.target;
            if (!el.value.startsWith('+995')) return;
            const start = el.selectionStart, end = el.selectionEnd;
            if (start === 0 && end === el.value.length) return;
            if (start !== end) return;
            if ((e.key === 'Backspace' && start <= PREFIX_LEN) ||
                (e.key === 'Delete' && start < PREFIX_LEN)) {
                e.preventDefault();
                el.setSelectionRange(PREFIX_LEN, PREFIX_LEN);
            }
        });

        input.addEventListener('click', clampCaret);
        input.addEventListener('keyup', clampCaret);

        input.addEventListener('focus', (e) => {
            // В клиентской форме префикс НЕ подставляем: номер необязателен и
            // может быть иностранным. Автоподстановка «+995» заставляла клиента
            // с чужим номером сначала стирать префикс, а оставленный в поле
            // «+995» выглядел как начатый ввод.
            if (!isClientLead && e.target.value === '') e.target.value = '+995';
            requestAnimationFrame(() => {
                if (e.target.value.startsWith('+995') && e.target.selectionStart < PREFIX_LEN) {
                    e.target.setSelectionRange(e.target.value.length, e.target.value.length);
                }
            });
        });

        input.addEventListener('blur', (e) => {
            if (e.target.value === '+995') e.target.value = '';
        });
    });

    // WhatsApp НЕ форматируем под грузинский шаблон: номер может быть любой
    // страны. Раньше здесь стоял formatGeorgianPhone(), и британский
    // «+44 7700 900123» превращался в «+995 447 700 900» — чужой несуществующий
    // номер, по которому с мастером было не связаться.
    // Чистим мусорные символы. Местный номер остаётся без плюса, а
    // иностранный получает видимый «+» сам — до нажатия «Отправить».
    whatsappInputs.forEach(input => {
        const MAX_DIGITS = 15;

        input.addEventListener('input', (e) => {
            const el = e.target;
            const raw = el.value;
            const caret = el.selectionStart == null ? raw.length : el.selectionStart;
            const digitsBefore = raw.slice(0, caret).replace(/\D/g, '').length;
            const formatted = formatWhatsAppFieldValue(raw);
            const digits = formatted.replace(/\D/g, '').substring(0, MAX_DIGITS);
            const prefix = formatted.startsWith('+') ? '+' : '';
            el.value = prefix + digits;
            // Возвращаем курсор после того же количества цифр, что было до
            // него: правка в середине номера не перебрасывает в конец.
            const pos = prefix.length + Math.min(digitsBefore, digits.length);
            el.setSelectionRange(pos, pos);
        });
        // Страховка для автозаполнения/вставки, которые не прислали input:
        // к моменту ухода из поля плюс всё равно уже виден в самом поле.
        input.addEventListener('blur', (e) => {
            const formatted = formatWhatsAppFieldValue(e.target.value);
            if (formatted !== e.target.value) e.target.value = formatted;
        });
    });

    document.querySelectorAll('input[name="telegram"]').forEach(input => {
        input.addEventListener('input', (e) => {
            const el = e.target;
            const raw = el.value;
            const caret = el.selectionStart == null ? raw.length : el.selectionStart;
            const formatted = formatTelegramFieldValue(raw);
            if (formatted === raw) return;
            el.value = formatted;
            const addedAt = formatted.startsWith('@') && !raw.startsWith('@') ? 1 : 0;
            const pos = Math.max(0, Math.min(formatted.length, caret + addedAt));
            el.setSelectionRange(pos, pos);
        });
    });
}

// ============================================
// 9. ВАЛИДАЦИЯ — ОБЩИЕ ФУНКЦИИ
// ============================================

const VALID_OPERATOR_CODES = ['55','56','57','58','59','51','52','53','54','68','70','71','72','74','75','77','79','90','91','92','93','94','95','96','97','98','99'];
const PHONE_PATTERN    = new RegExp('^\\+995[0-9]{' + PHONE_SUBSCRIBER_DIGITS + '}$');
const TELEGRAM_PATTERN = /^(@[a-zA-Z0-9_]{5,32}|[0-9]{9,15})$/;

// Имя: только буквы (кириллица, латиница, грузинский алфавит), пробелы и дефис
// для составных имён («Анна-Мария», «Giorgi Beridze»). Каждое слово — от 2 букв.
//
/* NAME_PATTERN и NAME_PATTERN_ATTR объявлены в начале файла —
   см. комментарий там о временной мёртвой зоне при defer. */

function validateName(nameInput) {
    if (!nameInput) return true;
    const val = nameInput.value.trim();
    if (!val) return true;   // пустое поле ловит required самого браузера

    if (!NAME_PATTERN.test(val)) {
        rejectWith('nameInvalid');
        nameInput.focus();
        return false;
    }
    return true;
}

// Проставляет полям имени нативную проверку «только буквы» на всех страницах —
// через JS, без правки HTML каждого лендинга (как районы выше).
function initNamePatternAttr() {
    document.querySelectorAll('#clientLeadForm input[name="name"]')
        .forEach(function (input) {
            if (input.getAttribute('pattern')) return;   // уже задано в разметке
            input.setAttribute('pattern', NAME_PATTERN_ATTR);
            input.setAttribute('title', t('nameInvalid'));
        });
}

function validatePhone(phoneInput) {
    if (!phoneInput) return true;
    const digits = phoneInput.value.replace(/\D/g, '');

    // Послабления ниже — ТОЛЬКО для клиентской заявки (#leadPhone). Мастер
    // работает в Грузии, его рабочий номер местный и обязателен, поэтому для
    // анкеты мастера правила остаются прежними: +995 и код оператора.
    const isClientLead = phoneInput.id === 'leadPhone';

    // Пустой телефон — это НЕ ошибка. Обязателен контакт, а не конкретно номер:
    // форма требует Telegram или WhatsApp, и именно по ним
    // сервис связывается с клиентом. Прежде validatePhone вызывался всегда и на
    // пустом поле собирал «+», который не проходил PHONE_PATTERN, — человек
    // получал «введите корректный грузинский номер» и не мог отправить заявку
    // вообще, даже заполнив Telegram.
    if (!digits && isClientLead) return true;

    // Иностранный номер принимаем как есть. Клиенты сервиса — часто приезжие,
    // и у них российский/украинский/европейский номер, на который привязан
    // мессенджер. Требовать +995 значило отказывать им в заявке: клиентка
    // 01.11.2026 из-за этого ушла писать в Telegram вручную.
    // Проверяем лишь правдоподобность длины по E.164 (10–15 цифр),
    // как это делает normalize_whatsapp в боте.
    const isGeorgian = digits.startsWith('995');
    if (!isGeorgian && isClientLead) {
        if (digits.length < 10 || digits.length > 15) {
            rejectWith('phoneForeignInvalid');
            phoneInput.focus();
            return false;
        }
        return true;
    }

    const val = '+' + digits;
    if (!PHONE_PATTERN.test(val)) {
        rejectWith('phoneInvalid');
        phoneInput.focus();
        return false;
    }

    const code = digits.substring(3, 5);
    if (!VALID_OPERATOR_CODES.includes(code)) {
        rejectWith('phoneOperator');
        phoneInput.focus();
        return false;
    }

    return true;
}

function validateTelegram(telegramInput) {
    if (!telegramInput) return true;
    const val = telegramInput.value.trim();
    if (!val) return true; // необязательное поле — проверяем только если заполнено

    if (!TELEGRAM_PATTERN.test(val)) {
        rejectWith('telegramInvalid');
        telegramInput.focus();
        return false;
    }
    return true;
}
// ============================================
// 10. ЛИД-ФОРМА КЛИЕНТА
// ============================================

// Адрес эндпоинта бота для приёма заявок с сайта (напрямую, без секрета).
// Защита от спама на стороне бота: проверка домена-источника + honeypot.
//
// ⚠️ Это НАШ поддомен (CNAME на Railway, проксируется Cloudflare), а не
// технический адрес вида *.up.railway.app. Так и должно быть: прежний адрес
// принадлежал Railway, и переименование сервиса или переезд на другой хостинг
// тихо убили бы приём заявок — сайт ответа не ждёт (fire-and-forget), человек
// всё равно увидел бы «Заявка отправлена», а лид не дошёл бы до мастеров.
// Теперь любой переезд — это правка DNS, а не правка сайта.
const BOT_REQUEST_URL = 'https://bot.mastera.ge/site/new-request';
const BOT_FORM_ERROR_URL = 'https://bot.mastera.ge/site/form-error';

// ============================================
// 9.9 РАЙОНЫ ТБИЛИСИ — ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ
// ============================================
//
// Раньше список районов лежал в HTML каждой страницы, и они разъехались: где-то
// 8 районов, где-то 10, Мтацминда и Крцаниси были не везде. Теперь весь список
// живёт ЗДЕСЬ и строится скриптом (buildDistrictSelect), а в HTML достаточно
// пустого <select name="district"> — добавление района правится в одном месте.
//
// Поля записи:
//   slug  — value в <option> и ключ маппинга в канон-RU для бота;
//   ru/en/ka — подпись района на языке страницы;
//   hintRu/hintEn/hintKa — популярные местности района (подсказка в подписи).
//
// Подсказки хранятся здесь как справочные данные, но НЕ показываются в селекте:
// на мобильном длинные подписи делают выбор района неудобным. Клиент выбирает
// крупный район, а для «Другого» есть отдельное поле с ориентиром.
//
// ВАЖНО: slug → канон-RU обязан совпадать с ключами config.locations бота, иначе
// заявка молча уедет в «Другой». Chugureti по-английски у бота — Chughureti
// (locales/geo.py), держим ту же форму.
const DISTRICTS = [
    { slug: 'Vake',        ru: 'Ваке',        en: 'Vake',        ka: 'ვაკე',
      hintRu: 'Верхний Ваке, Нижний Ваке, Мухатгверди',
      hintEn: 'Upper Vake, Lower Vake, Mukhatgverdi',
      hintKa: 'ზემო ვაკე, ქვემო ვაკე, მუხათგვერდი' },
    { slug: 'Saburtalo',   ru: 'Сабуртало',   en: 'Saburtalo',   ka: 'საბურთალო',
      hintRu: 'Верхний Сабуртало, Нижний Сабуртало, Политехнический',
      hintEn: 'Upper Saburtalo, Lower Saburtalo, Politekhnikuri',
      hintKa: 'ზემო საბურთალო, ქვემო საბურთალო, პოლიტექნიკური' },
    { slug: 'Mtatsminda',  ru: 'Мтацминда',   en: 'Mtatsminda',  ka: 'მთაწმინდა',
      hintRu: 'Центр, Вера, Сололаки',
      hintEn: 'Center, Vera, Sololaki',
      hintKa: 'ცენტრი, ვერა, სოლოლაკი' },
    { slug: 'Didube',      ru: 'Дидубе',      en: 'Didube',      ka: 'დიდუბე',
      hintRu: 'Дидубе-Чугурети, Автовокзал, Светицховели',
      hintEn: 'Didube-Chughureti, Bus Station, Svetitskhoveli',
      hintKa: 'დიდუბე-ჩუღურეთი, ავტოსადგური, სვეტიცხოველი' },
    { slug: 'Chugureti',   ru: 'Чугурети',    en: 'Chughureti',  ka: 'ჩუღურეთი',
      hintRu: 'Грмагеле, Авлабари, Метехи',
      hintEn: 'Grmaghele, Avlabari, Metekhi',
      hintKa: 'გრმაღელე, ავლაბარი, მეტეხი' },
    { slug: 'Isani',       ru: 'Исани',       en: 'Isani',       ka: 'ისანი',
      hintRu: 'Навтлуги, Вазисубани, Мтацминда-Исани',
      hintEn: 'Navtlugi, Vazisubani, Mtatsminda-Isani',
      hintKa: 'ნავთლუღი, ვაზისუბანი, მთაწმინდა-ისანი' },
    { slug: 'Samgori',     ru: 'Самгори',     en: 'Samgori',     ka: 'სამგორი',
      hintRu: 'Восток, Лило, Дампало',
      hintEn: 'Vostok, Lilo, Dampalo',
      hintKa: 'აღმოსავლეთი, ლილო, დამპალო' },
    { slug: 'Gldani',      ru: 'Глдани',      en: 'Gldani',      ka: 'გლდანი',
      hintRu: 'Темка, Муштаиди, Ахметели',
      hintEn: 'Temka, Mushtaidi, Akhmeteli',
      hintKa: 'თემქა, მუშთაიდი, ახმეტელი' },
    { slug: 'Nadzaladevi', ru: 'Надзаладеви', en: 'Nadzaladevi', ka: 'ნაძალადევი',
      hintRu: 'Вокзал, Дидубе Рынок, Церетели',
      hintEn: 'Station, Didube Market, Tsereteli',
      hintKa: 'ვაგზალი, დიდუბის ბაზარი, წერეთელი' },
    { slug: 'Krtsanisi',   ru: 'Крцаниси',    en: 'Krtsanisi',   ka: 'კრწანისი',
      hintRu: 'Понтичала, Лочини, Аэропорт',
      hintEn: 'Ponichala, Lochini, Airport',
      hintKa: 'ფონიჭალა, ლოჭინი, აეროპორტი' },
    /* ⚠️ Пять районов ниже добавлены 08.11.2026. Дигоми,
       Варкетили и Ортачала до этого значились МЕСТНОСТЯМИ в
       подсказках Дидубе, Самгори и Исани — оттуда они убраны
       в этой же правке. Оставить их в обоих местах нельзя:
       одно место предлагалось бы двумя пунктами списка, и
       клиент выбирал бы наугад, а район уходит мастеру в
       карточке заявки.

       ⚠️ В выпадающем меню шапки этих районов НЕТ намеренно
       (решение владельца): меню строится по DISTRICT_PAGES в
       redesign.js, куда их не вносим, пока нет своих страниц.
       Кнопка «Все районы» ведёт в блок «География», где они
       есть. Появятся страницы — добавить строки туда. */
    { slug: 'Digomi',      ru: 'Дигоми',      en: 'Digomi',      ka: 'დიღომი',
      hintRu: 'Дигоми, Вашлиджвари, Третий массив',
      hintEn: 'Digomi, Vashlijvari, Third Massif',
      hintKa: 'დიღომი, ვაშლიჯვარი, მესამე მასივი' },
    { slug: 'Varketili',   ru: 'Варкетили',   en: 'Varketili',   ka: 'ვარკეთილი',
      hintRu: 'Варкетили 1-4, Явнана, Гарекахети',
      hintEn: 'Varketili 1-4, Iavnana, Garekakheti',
      hintKa: 'ვარკეთილი 1-4, იავნანა, გარეკახეთი' },
    { slug: 'Mukhiani',    ru: 'Мухиани',     en: 'Mukhiani',    ka: 'მუხიანი',
      hintRu: 'Мухиани, Санзона, Квемо Мухиани',
      hintEn: 'Mukhiani, Sanzona, Kvemo Mukhiani',
      hintKa: 'მუხიანი, სანზონა, ქვემო მუხიანი' },
    { slug: 'Avchala',     ru: 'Авчала',      en: 'Avchala',     ka: 'ავჭალა',
      hintRu: 'Авчала, Земо Авчала, Глдани-Нахаловка',
      hintEn: 'Avchala, Zemo Avchala, Gldani-Nakhalovka',
      hintKa: 'ავჭალა, ზემო ავჭალა, გლდანი-ნახალოვკა' },
    { slug: 'Ortachala',   ru: 'Ортачала',    en: 'Ortachala',   ka: 'ორთაჭალა',
      hintRu: 'Ортачала, Абанотубани, Нижний Вера',
      hintEn: 'Ortachala, Abanotubani, Lower Vera',
      hintKa: 'ორთაჭალა, აბანოთუბანი, ქვემო ვერა' }
];

// ── Районы Батуми ──
// Отдельный список: сервис работает в двух городах, и заявка рассылается
// мастерам ТОЛЬКО своего города (бот фильтрует по city точным совпадением).
// Названия ru — канонические: именно они уходят в бота и должны совпадать
// с config.yaml (cities → Батуми).
const BATUMI_DISTRICTS = [
    { slug: 'OldBatumi',   ru: 'Старый Батуми',   en: 'Old Batumi',      ka: 'ძველი ბათუმი',
      hintRu: 'Приморский бульвар, Пьяцца, Порт',
      hintEn: 'Seaside Boulevard, Piazza, Port',
      hintKa: 'ზღვისპირა ბულვარი, პიაცა, პორტი' },
    { slug: 'NewBoulevard', ru: 'Новый бульвар',  en: 'New Boulevard',   ka: 'ახალი ბულვარი',
      hintRu: 'Алфавитная башня, Дельфинарий, Ардагани',
      hintEn: 'Alphabet Tower, Dolphinarium, Ardagani',
      hintKa: 'ანბანის კოშკი, დელფინარიუმი, არდაგანი' },
    { slug: 'Khimshiashvili', ru: 'Химшиашвили', en: 'Khimshiashvili',   ka: 'ხიმშიაშვილი',
      hintRu: 'Тбел Абусеридзе, Инасаридзе, Ангиса',
      hintEn: 'Tbel Abuseridze, Inasaridze, Angisa',
      hintKa: 'თბელ აბუსერიძე, ინასარიძე, ანგისა' },
    { slug: 'BatumiAirport', ru: 'Аэропорт Батуми', en: 'Batumi Airport', ka: 'ბათუმის აეროპორტი',
      hintRu: 'Хелвачаури, Гонио, Квариати',
      hintEn: 'Khelvachauri, Gonio, Kvariati',
      hintKa: 'ხელვაჩაური, გონიო, კვარიათი' },
    { slug: 'BoniGorodok', ru: 'Бони-Городок',   en: 'Boni-Gorodok',     ka: 'ბონი-გოროდოკი',
      hintRu: 'Джавахишвили, Тамар Мепе, Аджария',
      hintEn: 'Javakhishvili, Tamar Mepe, Adjara',
      hintKa: 'ჯავახიშვილი, თამარ მეფე, აჭარა' }
];

// Города сервиса. Значение ru — каноническое для бота (users.city / requests.city).
const CITIES = [
    { value: 'Тбилиси', ru: 'Тбилиси', en: 'Tbilisi', ka: 'თბილისი', districts: DISTRICTS },
    { value: 'Батуми',  ru: 'Батуми',  en: 'Batumi',  ka: 'ბათუმი',  districts: BATUMI_DISTRICTS }
];

// ⚠️ Отдаём справочник наружу. script.js — не модуль и не IIFE, но
// объявления на верхнем уровне сделаны через const: у таких привязок
// область видимости — сам скрипт, и свойства window они НЕ создают
// (в отличие от var). Без этой строки redesign.js видел бы
// window.MASTERA_CITIES как undefined, молча не строил бы меню районов,
// и пункт «Районы» остался бы обычной ссылкой — ошибка тихая.
//
// Передаём именно CITIES, а не два массива по отдельности: в нём уже
// лежит связка «город → его районы», а меню шапки выбирает список по
// городу страницы. Копии списка не делаем — единый источник районов
// остаётся здесь (правило «один список районов» в CLAUDE.md).
window.MASTERA_CITIES = CITIES;

// Подписи служебных опций, которых нет в config.locations бота:
//   Other — «мой район не в списке» (клиентская форма), уточняется текстом;
//   All   — «работаю по всему городу» (форма мастера).
const DISTRICT_SPECIAL = {
    Other: { ru: 'Другой район', en: 'Other district', ka: 'სხვა რაიონი', bot: 'Другой' },
    All:   { ru: 'Все районы',   en: 'All districts',  ka: 'ყველა რაიონი', bot: 'Все районы' }
};

// Район на сайте выбирается слугами (Vake, Saburtalo...), а бот ждёт названия
// по-русски. Карта собирается из DISTRICTS автоматически — отдельный список
// больше не ведём, рассинхрон невозможен.
const BOT_DISTRICT_MAP = DISTRICTS.concat(BATUMI_DISTRICTS).reduce(function (map, d) {
    map[d.slug] = d.ru;
    return map;
}, { Other: DISTRICT_SPECIAL.Other.bot, All: DISTRICT_SPECIAL.All.bot });

// Город КЛИЕНТСКОЙ заявки — по URL страницы, а не вопросом в форме.
//
// Клиент оставляет заявку в момент проблемы, и каждое лишнее поле теряет часть
// людей. Раз он открыл батумский лендинг — он в Батуми, спрашивать нечего.
// Заодно пара «город + район» согласована автоматически: список районов в форме
// на этой странице тоже батумский (см. clientDistrictsForPage).
//
// Бот рассылает заявку мастерам ТОЛЬКО этого города (фильтр city в
// get_masters_by_rating), поэтому значение должно быть канон-RU из config.yaml.
// Район, зашитый в разметку лендинга (<option ... selected>), снятый ОДИН РАЗ
// при загрузке скрипта — до того, как buildDistrictSelect() пересоберёт список
// и этот <option> из DOM исчезнет. Именно по нему определяется город страницы.
var PAGE_DISTRICT_SLUG = (function () {
    var opt = document.querySelector('#clientLeadForm select[name="district"] option[selected]');
    return opt ? (opt.getAttribute('value') || '') : '';
})();

function botCityFromUrl() {
    // Город страницы. Порядок проверок важен.
    //
    // 1) По РАЙОНУ лендинга (PAGE_DISTRICT_SLUG). Проверять URL на подстроку
    //    «batumi» недостаточно: у районов novy-bulvar, khimshiashvili и
    //    boni-gorodok названия города в slug нет, и заявка уходила бы в Тбилиси
    //    с батумским районом — пара рассогласована, рассылка не нашла бы ни
    //    одного мастера, и заявка молча пропала бы.
    //
    //    Значение берём из снимка выше, а не из живого селекта: список районов
    //    строит buildDistrictSelect(), который сам спрашивает город у этой
    //    функции. На момент вызова селект ещё тбилисский, а предвыбор уже
    //    затёрт — получался замкнутый круг.
    var byDistrict = PAGE_DISTRICT_SLUG ? cityFromDistrictSlug(PAGE_DISTRICT_SLUG) : '';
    if (byDistrict) return byDistrict;

    // 2) По URL — для страниц без района: хабы (/ru/batumi/) и сервисные
    //    лендинги вида santehnik-batumi.
    return window.location.pathname.includes('batumi') ? 'Батуми' : 'Тбилиси';
}



// ============================================
// КАНАЛ ПРИВЛЕЧЕНИЯ (source) — для сверки GA4 с заявками в боте
// ============================================
//
// Зачем. GA4 считает НАЖАТИЯ по каналам, бот — реальные сделки. Связать их
// было нечем: заявка не знала, откуда пришёл человек. Отсюда разрыв «68
// событий generate_lead_client против 14 сделок» — какие из них принесли
// деньги, увидеть не получалось. Теперь заявка несёт канал с собой.
//
// Значение уезжает в вебхук полем source и ложится в requests.source.
// Белый список значений продублирован в боте (ALLOWED_REQUEST_SOURCES):
// вебхук открыт наружу, своей проверке сайта там не доверяют.

var SOURCE_STORAGE_KEY = 'mg_src';
var SOURCE_TTL_MS = 30 * 24 * 60 * 60 * 1000;   // 30 дней — окно атрибуции Ads

function detectVisitSource() {
    // Канал ТЕКУЩЕГО захода. Порядок проверок — от надёжного к слабому.
    var params = new URLSearchParams(window.location.search);

    // 1) Реклама. gclid Google ставит сам при включённом автотеггинге, он
    //    надёжнее utm: utm можно забыть проставить, gclid появляется всегда.
    if (params.get('gclid') || params.get('gbraid') || params.get('wbraid')) return 'paid';

    var medium = (params.get('utm_medium') || '').toLowerCase();
    if (medium === 'cpc' || medium === 'ppc' || medium === 'paid') return 'paid';
    if (medium) return 'referral';   // размеченная ссылка, но не реклама

    // 2) Реферер. Пустой — прямой заход или переход из приложения.
    var ref = '';
    try { ref = document.referrer || ''; } catch (e) { ref = ''; }
    if (!ref) return 'direct';

    var host = '';
    try { host = new URL(ref).hostname.toLowerCase(); } catch (e) { return 'direct'; }

    // Переход внутри сайта каналом не считается: источник уже сохранён
    // при первом заходе, и перезаписывать его на 'referral' нельзя.
    if (host === window.location.hostname) return '';

    // 3) ИИ-ассистенты. В GA4 это заметный канал (13 сеансов за 21–24.11,
    //    5 ключевых событий), поэтому выделяем отдельно от органики.
    if (/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)$/.test(host)) {
        return 'ai';
    }

    // 4) Поисковики — органика (реклама отсеяна выше по gclid/utm).
    if (/(^|\.)(google\.[a-z.]+|bing\.com|yandex\.[a-z]+|duckduckgo\.com|search\.brave\.com|ecosia\.org|yahoo\.com)$/.test(host)) {
        return 'organic';
    }

    return 'referral';
}

function rememberVisitSource() {
    // Запоминаем ПЕРВЫЙ значимый источник на 30 дней.
    //
    // Почему первый, а не последний: человек кликает рекламу, уходит думать,
    // через день возвращается напрямую и оставляет заявку. По последнему
    // касанию заслуга досталась бы 'direct', и реклама выглядела бы
    // бесполезной. Окно 30 дней совпадает с окном атрибуции Ads.
    var now = Date.now();
    var fresh = detectVisitSource();
    if (!fresh) return;                     // переход внутри сайта — не трогаем

    try {
        var saved = JSON.parse(localStorage.getItem(SOURCE_STORAGE_KEY) || 'null');
        if (saved && saved.src && (now - saved.ts) < SOURCE_TTL_MS) {
            // Уже есть свежая метка. Перезаписываем только ради рекламы:
            // новый платный клик — новая оплаченная сессия, её и засчитываем.
            if (fresh !== 'paid') return;
        }
        localStorage.setItem(SOURCE_STORAGE_KEY, JSON.stringify({ src: fresh, ts: now }));
    } catch (e) {
        // Приватный режим или запрет хранилища — молча работаем без памяти,
        // источник определится по текущему заходу в getVisitSource().
    }
}

function getVisitSource() {
    // Значение для отправки в бот. Сохранённое важнее текущего: заявку
    // оставляют часто не в тот заход, когда пришли по рекламе.
    try {
        var saved = JSON.parse(localStorage.getItem(SOURCE_STORAGE_KEY) || 'null');
        if (saved && saved.src && (Date.now() - saved.ts) < SOURCE_TTL_MS) return saved.src;
    } catch (e) { /* хранилище недоступно — ниже определим по текущему заходу */ }
    return detectVisitSource() || 'direct';
}

// Запомнить источник как можно раньше: до того, как человек уйдёт бродить
// по страницам и реферер сменится на внутренний.
// ─────────────────────────────────────────────────────────────
// РЕКЛАМНЫЙ КЛИК: ключ, тип соответствия и идентификатор клика.
//
// Нужны только для служебной карточки заявки в канале мониторинга:
// мастеру эти данные не отправляются. Google Ads подставляет ключ
// и тип соответствия через ValueTrack-параметры adkw/admt (их
// настраивают в шаблоне отслеживания), а gclid автотеггинг
// добавляет сам. Если ключа нет (динамические объявления, AI Max
// без ключа), gclid всё равно сохраняем — бот попробует выяснить
// ключ через Google Ads API.
// ─────────────────────────────────────────────────────────────
var AD_CLICK_STORAGE_KEY = 'mg_adclick';

function normalizeAdMatchType(raw) {
    var value = String(raw || '').trim().toLowerCase();
    // ValueTrack {matchtype}: e — точное, p — фразовое, b — широкое.
    if (value === 'e' || value === 'exact') return 'exact';
    if (value === 'p' || value === 'phrase') return 'phrase';
    if (value === 'b' || value === 'broad') return 'broad';
    return '';
}

function detectAdClick() {
    var params = new URLSearchParams(window.location.search);
    var gclid = (params.get('gclid') || '').trim().slice(0, 512);
    var keyword = (params.get('adkw') || '').trim().slice(0, 128);
    var matchType = normalizeAdMatchType(params.get('admt'));
    // Новый рекламный клик узнаём по gclid или по нашему ключу. Без них
    // это обычный переход (или переход по сохранённой ссылке) — старое
    // касание не стираем.
    if (!gclid && !keyword) return null;
    return {gclid: gclid, keyword: keyword, match_type: matchType, ts: Date.now()};
}

function rememberAdClick() {
    var fresh = detectAdClick();
    if (!fresh) {
        // Новый платный заход без наших рекламных параметров (например, по
        // одним UTM) не должен унаследовать ключ прошлого клика.
        if (detectVisitSource() === 'paid') {
            try { localStorage.removeItem(AD_CLICK_STORAGE_KEY); } catch (e) {}
        }
        return;
    }
    try {
        localStorage.setItem(AD_CLICK_STORAGE_KEY, JSON.stringify(fresh));
    } catch (e) {
        // Приватный режим или запрет хранилища — просто не запоминаем.
    }
}

function getAdClickPayload() {
    try {
        var saved = JSON.parse(localStorage.getItem(AD_CLICK_STORAGE_KEY) || 'null');
        if (!saved || !(Date.now() - saved.ts < SOURCE_TTL_MS)) return null;
        if (!saved.gclid && !saved.keyword) return null;
        return {
            gclid: String(saved.gclid || ''),
            ad_keyword: String(saved.keyword || ''),
            ad_match_type: String(saved.match_type || ''),
            ad_click_at: Number(saved.ts) || 0
        };
    } catch (e) {
        return null;
    }
}

rememberVisitSource();
rememberAdClick();


// ============================================
// 📊 КАНАЛ В ССЫЛКАХ НА БОТА
// ============================================
// ЗАЧЕМ. Заявка с сайта канал сохраняла, а заявка из бота — нет. Человек,
// пришедший по рекламе и нажавший «Telegram», терялся для аналитики
// целиком: за 22.11–01.12 это 27 обращений из 89, то есть 30%.
//
// КАК. Канал уезжает в параметр ?start=, который у ссылки уже есть:
// site_ru → site_ru-paid. Второй параметр дописать НЕЛЬЗЯ — у Telegram
// start= один на всех, ссылка стала бы нерабочей. Бот читает формат как
// «site_<язык>[-<канал>]», старые ссылки без канала работают как раньше.
//
// ⚠️ ПОЧЕМУ ЭТО ЗДЕСЬ, А НЕ ТОЛЬКО В clientBotUrl() (redesign.js).
// Ссылку создаёт redesign.js, и логичнее было бы дописывать канал там —
// я так и сделал сначала. На живом сайте не сработало: redesign.js
// подключён ПЕРВЫМ и строит футер на DOMContentLoaded, когда этот файл
// ещё не исполнился и getVisitSource() не существует. Проверка
// typeof внутри clientBotUrl() молча отдавала ссылку без канала.
// Поэтому дописываем здесь, по готовому DOM: к этому моменту футер уже
// собран, а функция определена. В clientBotUrl() проверка оставлена —
// она сработает, если порядок подключения когда-нибудь поменяют.
//
// ⚠️ Только ссылки БОТОВ (t.me/mastera_*_bot). Личный чат владельца
// (t.me/job_kot) параметр не обработает — там живой человек, и
// «site_ru-paid» уехало бы ему в переписку первым сообщением.
//
// ⚠️ Чего это НЕ чинит: WhatsApp (36 обращений, 40%) и звонки (9, 10%).
// В WhatsApp скрытый параметр не передать. Половина обращений останется
// без канала — известное ограничение, а не недоделка.
function markBotLinksWithSource() {
    var src = getVisitSource();
    if (!src) return;

    var links = document.querySelectorAll('a[href*="t.me/mastera_"]');
    for (var i = 0; i < links.length; i++) {
        var href = links[i].getAttribute('href') || '';

        // Рефералка мастера (?start=master…) — не наш случай, каналом
        // она не является, бот читает её своим разбором.
        if (href.indexOf('start=master') !== -1) continue;

        // Канал уже дописан (повторный вызов) — второй раз не клеим.
        if (/[?&]start=site_[a-z]{2}-/.test(href)) continue;

        if (/[?&]start=site_[a-z]{2}$/.test(href)) {
            // Обычный случай: ?start=site_ru → ?start=site_ru-paid
            links[i].setAttribute('href', href + '-' + src);
        } else if (href.indexOf('start=') === -1) {
            // Ссылка из вёрстки, без параметра вовсе (их 50 в HTML, и
            // redesign.js перезаписывает не каждую). Язык берём из
            // имени бота, чтобы бот прочёл формат как обычно.
            var m = href.match(/mastera_([a-z]{2})_bot/);
            var lang = m ? m[1] : 'ru';
            links[i].setAttribute(
                'href', href + (href.indexOf('?') === -1 ? '?' : '&') +
                        'start=site_' + lang + '-' + src);
        }
    }
}

// Футер собирает redesign.js на DOMContentLoaded, а он подключён раньше
// этого файла — поэтому ждём load, когда разметка точно готова. Плюс
// один прогон сразу: на страницах, где футер уже в вёрстке, ссылка
// получит канал не дожидаясь картинок.
markBotLinksWithSource();
if (document.readyState !== 'complete') {
    window.addEventListener('load', markBotLinksWithSource, { once: true });
}


// ============================================
// 🔗 CLIENT ID GA4 — склейка заявки с сеансом аналитики
// ============================================
// ЗАЧЕМ. Канал (source выше) отвечает на вопрос «откуда пришёл человек».
// client_id отвечает на другой: «какой именно сеанс GA4 это был». Без него
// сделку нельзя вернуть в GA4 через Measurement Protocol так, чтобы Google
// понял, КАКОЙ клик её принёс: событие прилетело бы без привязки к сеансу.
//
// Сегодня поле не используется — оно копится в боте про запас, чтобы в
// январе переход на оптимизацию по сделкам стал настройкой, а не новой
// правкой сайта с ожиданием нового месяца данных.
//
// ⚠️ GA4 здесь грузится ЛЕНИВО (см. <head>: скрипт подключается после
// первого скролла/клика). Заполнивший форму человек заведомо что-то нажимал,
// поэтому к отправке счётчик обычно готов. Но «обычно» — не «всегда»:
// отправка заявки не вправе зависеть от рекламного скрипта. Отсюда два
// независимых пути и мягкий отказ, если не сработал ни один.

var GA_MEASUREMENT_ID = 'G-7SLML317LT';
var gaClientIdCache = '';

function readGaClientIdFromCookie() {
    // Запасной путь: куку _ga ставит сам GA4, она переживает перезагрузку.
    // Формат: GA1.1.1234567890.1700000000, где client_id — две последние
    // части. Берём именно их, а не всю строку: GA ждёт «число.число».
    try {
        var m = document.cookie.match(/(?:^|;\s*)_ga=([^;]+)/);
        if (!m) return '';
        var parts = decodeURIComponent(m[1]).split('.');
        if (parts.length < 4) return '';
        var cid = parts.slice(-2).join('.');
        return /^\d+\.\d+$/.test(cid) ? cid : '';
    } catch (e) {
        return '';
    }
}

function requestGaClientId() {
    // Основной путь: спрашиваем у самого gtag. Ответ приходит колбэком,
    // поэтому результат кладём в кеш заранее, а не в момент отправки формы.
    try {
        if (typeof window.gtag !== 'function') return;
        window.gtag('get', GA_MEASUREMENT_ID, 'client_id', function (cid) {
            if (typeof cid === 'string' && /^\d+\.\d+$/.test(cid)) gaClientIdCache = cid;
        });
    } catch (e) {
        // Счётчик не загрузился или заблокирован — останется путь через куку.
    }
}

function getGaClientId() {
    // Значение для отправки. Пустая строка — нормальный исход (блокировщик
    // рекламы, приватный режим, отказ от кук), заявка уходит как обычно.
    if (gaClientIdCache) return gaClientIdCache;
    var fromCookie = readGaClientIdFromCookie();
    if (fromCookie) gaClientIdCache = fromCookie;
    return gaClientIdCache;
}

// Спрашиваем сразу и ещё раз позже: на первом проходе GA4 обычно ещё не
// подгрузился, а к моменту заполнения формы уже успевает.
requestGaClientId();
setTimeout(requestGaClientId, 3000);
window.addEventListener('pointerdown', function () { setTimeout(requestGaClientId, 1200); }, { passive: true, once: true });


// Районы для КЛИЕНТСКОЙ формы — по городу страницы (см. botCityFromUrl).
// Показывать тбилисские районы на батумском лендинге нельзя: заявка ушла бы
// с районом чужого города и не нашла бы ни одного мастера.
function clientDistrictsForPage() {
    return botCityFromUrl() === 'Батуми' ? BATUMI_DISTRICTS : DISTRICTS;
}

// Город по slug района. Районы Тбилиси и Батуми НЕ пересекаются
// (проверено в config.yaml бота), поэтому суффиксы вида StariGradNS, как в
// Сербии, здесь не нужны — slug однозначно определяет город.
// '' означает «город неизвестен» — вызывающий решает, что делать дальше.
function cityFromDistrictSlug(slug) {
    if (!slug || slug === 'All') return '';   // «все районы» без города — город неизвестен
    if (slug === 'AllTB') return 'Тбилиси';
    if (slug === 'AllBA') return 'Батуми';
    var found = CITIES.find(function (c) {
        return c.districts.some(function (d) { return d.slug === slug; });
    });
    return found ? found.value : '';
}

// Подпись района на языке страницы; с подсказкой местностей — для <option>.
function districtLabel(entry, lang, withHint) {
    const name = entry[lang] || entry.ru;
    if (!withHint) return name;
    const hintKey = 'hint' + lang.charAt(0).toUpperCase() + lang.slice(1);
    const hint = entry[hintKey] || entry.hintRu;
    return hint ? name + ' — ' + hint : name;
}

// Категория работ в EN/GE формах выбирается на своём языке, а бот принимает только
// канонические русские названия (specialties в config.yaml). Без этого маппинга
// заявки с английской/грузинской форм бот отбраковывает (на email они всё равно уходят).
// RU-значения уже канонические — проходят через fallback в sendLeadToBot без записи здесь.
// Категория работ приходит на языке страницы, а бот принимает только канонические
// русские названия (specialties в config.yaml). У мастеров категория ВСЕГДА по-русски,
// поэтому любую подпись сайта приводим к канону.
//
// service берётся из двух мест: <select name="service"> на главных формах и
// <input type="hidden" name="service"> на страницах услуг/районов (там подписи
// свободные и с суффиксом района: «Handyman — Vake», «Мастер на час — Дидубе»,
// «ოსტატი საათით — გლდანი», «Home Repairs», «ავეჯის აწყობა» и т.п.).
// Сопоставляем НЕ по точному совпадению, а по ключевым словам (RU/EN/GE) — тогда
// новые страницы районов не ломают маппинг.
function resolveBotCategory(rawService) {
    const s = (rawService || '').toString().trim().toLowerCase();
    if (!s) return 'Другое';
    // Порядок важен: сначала специфичные категории, потом «мастер на час» как широкий фолбэк.
    const rules = [
        [['сантехник', 'plumb', 'სანტექნიკა'], 'Сантехника'],
        [['электрик', 'electric', 'ელექტრიკა'], 'Электрика'],
        [['мебел', 'furniture', 'ავეჯ'], 'Мебель'],
        [['грузчик', 'mover', 'მზიდ', 'გადაზიდვ'], 'Грузчики'],
        [['клининг', 'уборк', 'clean', 'დასუფთავება'], 'Клининг'],
        // Компьютерная помощь — ДО «Ремонта»: подпись «Ремонт компьютеров»
        // содержит слово «ремонт» и иначе уехала бы в бытовой ремонт квартир.
        [['компьютер', 'computer', 'კომპიუტერ'], 'Компьютерная помощь'],
        // Стиралка и посудомойка — ДО «Ремонта»: подпись «Ремонт стиральных
        // машин» содержит «ремонт», а работа это сантехническая (подключение
        // к воде и канализации), и прайс на неё лежит в «Сантехнике».
        [['стиральн', 'посудомоеч', 'washing machine', 'dishwasher',
          'სარეცხი მანქან', 'ჭურჭლის სარეცხ'], 'Сантехника'],
        // Кондиционеры и двери — ДО «Ремонта» по той же причине: «Ремонт
        // кондиционеров» и «Ремонт дверей» иначе уехали бы в бытовой ремонт
        // квартир. Обе работы ведёт категория «Ремонт», но правило должно
        // сработать на своём слове, а не на широком «ремонт».
        [['кондиционер', 'сплит-систем', 'air conditioner', 'conditioner',
          'კონდიციონერ'], 'Ремонт'],
        // Маркеры намеренно длинные и однозначные. Короткие корни здесь
        // НЕЛЬЗЯ: «замк» ловит «замкнуло проводку» (электрика), 'lock' —
        // block/clock/«blocked drain» (засор, сантехника), 'კარ' — 'კარადა'
        // (шкаф, мебель). Проверено на списке обиходных слов.
        [['двер', 'дверн', 'door', 'дверного замка', 'door lock',
          'კარის'], 'Ремонт'],
        // Бойлеры и водонагреватели — «Сантехника»: работа идёт по
        // трубам и воде, и прайс на неё лежит там же.
        // ⚠️ Правило стоит ДО «Ремонта» и ДО «мастера на час»:
        // подпись «Ремонт и установка бойлеров» содержит и «ремонт»,
        // и «установ» — без этой строки заявка уехала бы в бытовой
        // ремонт квартир или к мастеру на час, мимо сантехников.
        [['бойлер', 'водонагреват', 'boiler', 'water heater',
          'ბოილერ', 'წყალგამაცხელებელ'], 'Сантехника'],
        // Wi-Fi, роутеры и домашняя сеть — «Компьютерная помощь».
        // ⚠️ Тоже ДО «мастера на час»: «Настройка Wi-Fi» иначе
        // поймалась бы широким фолбэком. Маркер 'wi-fi' пишем и
        // без дефиса: в заявках встречается и «вайфай», и «wifi».
        [['wi-fi', 'wifi', 'вай-фай', 'вайфай', 'роутер', 'router',
          'ვაი-ფაი', 'როუტერ'], 'Компьютерная помощь'],
        [['ремонт', 'repair', 'რემონტ'], 'Ремонт'],
        // «Мастер на час», «Handyman …», «ოსტატი საათით …», навеска/монтаж — работа мастера на час.
        [['мастер на час', 'handyman', 'ოსტატი საათით', 'навеск', 'монтаж',
          'mounting', 'installation', 'დაკიდება', 'მონტაჟ'], 'Мастер на час'],
    ];
    for (const [keys, canon] of rules) {
        if (keys.some(k => s.includes(k))) return canon;
    }
    return 'Другое';
}

// Отправка клиентской заявки в Telegram-бота через прокси.
// Не блокирует пользователя и не зависит от ответа — заявка в любом случае уйдёт на email.
function generateSiteIdempotencyKey(prefix) {
    try {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
            return prefix + '_' + window.crypto.randomUUID();
        }
    } catch (e) {}
    return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2);
}

// Дубли могут прийти из двух разных форм одной страницы: быстрой в первом
// экране и основной в модальном окне. У них разные idempotency_key, поэтому
// общий на страницу guard не даёт отправить тот же WhatsApp повторно.
// Pending снимается только при ошибке; после успеха номер держится 3 минуты.
const LEAD_SUBMISSION_GUARD_WINDOW_MS = 3 * 60 * 1000;
const leadSubmissionGuard = new Map();

function leadSubmissionGuardKey(value) {
    const raw = String(value || '').trim();
    return raw && isValidWhatsAppContact(raw) ? normalizeWhatsappPhone(raw) : '';
}

function claimLeadSubmission(key) {
    if (!key) return true;
    const now = Date.now();
    for (const [savedKey, state] of leadSubmissionGuard) {
        if (!state.pending && now - state.at >= LEAD_SUBMISSION_GUARD_WINDOW_MS) {
            leadSubmissionGuard.delete(savedKey);
        }
    }
    if (leadSubmissionGuard.has(key)) return false;
    leadSubmissionGuard.set(key, { pending: true, at: now });
    return true;
}

function confirmLeadSubmission(key) {
    if (!key) return;
    leadSubmissionGuard.set(key, { pending: false, at: Date.now() });
}

function releaseLeadSubmission(key) {
    const state = leadSubmissionGuard.get(key);
    if (state && state.pending) leadSubmissionGuard.delete(key);
}

async function postBotJson(url, payload, timeoutMs = 12000) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            // Не используем keepalive для заявок с фото: Base64-тело может превышать лимит браузера ~64 КБ.
            keepalive: !(Array.isArray(payload.photos) && payload.photos.length > 0),
            ...(controller ? { signal: controller.signal } : {})
        });
        const text = await response.text();
        let data = null;
        try { data = text ? JSON.parse(text) : null; } catch (e) {}
        if (!response.ok || !data || data.ok !== true) {
            const reason = data && data.error ? data.error : ('HTTP ' + response.status);
            const err = new Error('Bot rejected lead: ' + reason);
            // Код причины нужен форме, чтобы объяснить человеку, ЧТО не так.
            // Без него любой отказ выглядел одинаково — «Ошибка при отправке.
            // Попробуйте ещё раз», — и совет «попробуйте ещё раз» был вредным:
            // повтор того же текста отвергался снова.
            err.botError = reason;
            throw err;
        }
        return data;
    } finally {
        if (timer) clearTimeout(timer);
    }
}

// Переводит код отказа бота в понятную человеку фразу.
//
// Коды приходят из handle_site_request (main.py). Общий текст оставляем только
// для неизвестных причин: раньше ЛЮБОЙ отказ показывался как «Ошибка при
// отправке. Попробуйте ещё раз», и человек либо повторял тот же текст (и снова
// получал отказ), либо уходил. Во всех случаях заявка уже продублирована на
// почту, поэтому сообщения не обещают потерю.
function botErrorMessage(code) {
    switch (code) {
        case 'address_in_text':  return t('addressInDescription');
        case 'contact_in_text':  return t('submitContactInText');
        case 'too many requests': return t('submitTooMany');
        case 'too_long':         return t('submitTooLong');
        case 'profanity':        return t('submitProfanity');
        default:                 return t('submitError');
    }
}

// Сообщает в бот, что форма не смогла отправить заявку. Бот пересылает это
// в канал мониторинга, где сигнал видит админ.
//
// Зачем: до 09.12.2026 о поломках формы узнавали ТОЛЬКО от клиентов, которые
// не смогли оставить заявку и написали в WhatsApp. Такой клиент — редкость:
// остальные закрывают вкладку. Ошибка оставалась в console.error у них на
// компьютере и до нас не доходила.
//
// Контакт клиента прикладываем — но ТОЛЬКО когда заявка не ушла совсем
// (kind='send_failed'). Смысл ровно один: позвонить человеку самим и спасти
// заявку. Без контакта сигнал сообщает о потере, но не даёт её отыграть.
//
// При kind='bot_rejected' контакт НЕ нужен: заявка продублирована на почту,
// она там целиком, и дёргать её копию в канал незачем.
//
// Имя и описание задачи не шлём: для звонка хватает контакта, а описание
// может быть длинным и попасть в канал целиком. Канал — рабочая лента
// админов, не хранилище заявок.
//
// Всплеск склеиваем: при падении сервера ошибка возникает у каждого
// посетителя, и слать сигнал на каждую — залить канал. Считаем повторы
// внутри вкладки и отправляем с нарастающей паузой.
let formErrorCount = 0;
let formErrorLastSent = 0;
const FORM_ERROR_MIN_GAP_MS = 60 * 1000;   // не чаще раза в минуту из одной вкладки

// Собирает контакт из полей формы для сигнала о потерянной заявке.
// Берём ровно то, по чему можно связаться: телефон, Telegram, WhatsApp.
//
// ⚠️ В быстрой форме шапки поле тоже зовётся phone, но просит номер
// WhatsApp (placeholder «Номер WhatsApp»). Подписать его «Tel» значило бы
// сказать админу «звони», тогда как человек ждёт сообщение в мессенджере.
// Поэтому подпись берём по смыслу формы, а не по имени поля.
function collectLeadContact(form) {
    if (!form) return '';
    const val = (sel) => {
        const el = form.querySelector(sel);
        return el && el.value ? String(el.value).trim() : '';
    };
    const parts = [];
    const phone = val('input[name="phone"]');
    const tg    = val('input[name="telegram"]');
    const wa    = val('input[name="whatsapp"]');
    // Быстрая форма: одно поле, и это WhatsApp.
    const isHeroForm = form.classList && form.classList.contains('v-float-form__row');
    if (phone) parts.push((isHeroForm ? 'WhatsApp: ' : 'Tel: ') + phone);
    if (tg)    parts.push('Telegram: ' + tg);
    if (wa)    parts.push('WhatsApp: ' + wa);
    return parts.join(' · ').slice(0, 200);
}

function reportFormError(kind, detail, form) {
    try {
        formErrorCount += 1;
        const now = Date.now();
        if (formErrorLastSent && now - formErrorLastSent < FORM_ERROR_MIN_GAP_MS) return;
        formErrorLastSent = now;

        const body = JSON.stringify({
            kind: kind,
            detail: String(detail || '').slice(0, 300),
            page: location.pathname.slice(0, 200),
            count: formErrorCount,
            // Только для потерянной заявки — см. шапку функции.
            contact: kind === 'send_failed' ? collectLeadContact(form) : '',
            honeypot: ''
        });

        // keepalive — чтобы сигнал ушёл, даже если человек закрывает вкладку
        // сразу после ошибки. Именно так и поступает большинство.
        fetch(BOT_FORM_ERROR_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: body,
            keepalive: true
        }).catch(() => {});
    } catch (e) {
        // Сигнал об ошибке не должен сам ломать форму.
    }
}


async function sendLeadToBot(formData, idempotencyKey) {
    const get = (k) => (formData.get(k) || '').toString().trim();

    const phone    = normalizeGeorgianPhone(get('phone'));
    const telegramRaw = get('telegram');
    const whatsappRaw = get('whatsapp');
    // Отправляем оба корректно заполненных контакта. Недописанный скрытый
    // черновик (например, оставшийся после переключения канала) не шлём.
    const telegram = TELEGRAM_PATTERN.test(telegramRaw) ? telegramRaw : '';
    const whatsapp = isValidWhatsAppContact(whatsappRaw) ? normalizeWhatsappPhone(whatsappRaw) : '';
    const name     = get('name');

    // Подпись к номеру нужна наравне с Telegram и WhatsApp: в карточке
    // мастера строки идут столбиком, и без неё номер висел голым рядом с
    // подписанными соседями — читалось как недоделка.
    //
    // ⚠️ Подпись НЕ переводим, хотя рядом есть i18n. Эта строка уходит в бота
    // как есть (contact_hidden шифруется и показывается мастеру без всякой
    // локализации), а читает её МАСТЕР, язык которого не связан с языком
    // клиента: грузинская заявка «ტელეფონი:» ничего не сказала бы мастеру,
    // работающему на русском. «Tel.» понятен на всех трёх языках — как и
    // соседние Telegram/WhatsApp, которые тоже не переводятся.
    const contactParts = [];
    if (phone)    contactParts.push('📱 Tel.: ' + phone);
    if (telegram) contactParts.push('✈️ Telegram: ' + telegram);
    if (whatsapp) contactParts.push('🟢 WhatsApp: ' + whatsapp);

    // В описание идёт ТОЛЬКО задача клиента. Имя уходит отдельным полем payload.name
    // — бот кладёт его в name_hidden (шифрованное) и печатает мастеру строкой
    // «👤 Имя:», как у заявок из бота.
    //
    // ⚠️ Раньше имя вклеивалось сюда строкой «Имя: X», потому что handle_site_request
    // поле name терял. Это давало три тихих проблемы: имя лежало в БД открытым
    // текстом, карточка сайта не совпадала с карточкой бота, а служебная строка
    // попадала в AI-оценку и модерацию описания. Не возвращать: бот имя принимает.
    // ⚠️ Ярлык «Задача:» сюда НЕ добавляем: его ставит сам шаблон
    // карточки мастера (new_order_alert в locales/master_*.py), и
    // мастера видели «📝 Задача: Задача: ...» — слово дважды.
    // Вдобавок ярлык с сайта всегда русский, а шаблон переводится:
    // англоязычный мастер получал «Task: Задача: ...».
    // Шлём только сам текст задачи, подпись — забота бота.
    const descParts = [];
    descParts.push(get('message') || t('leadNoDetails'));

    const districtOther = get('district_other');

    const payload = {
        city:        botCityFromUrl(),
        name:        name,
        phone:       phone,
        district:    BOT_DISTRICT_MAP[get('district')] || get('district') || 'Другой',
        subdistrict: districtOther || 'Не указан',
        /* Категория: обычно из списка услуг, но карточка услуги без
           своей страницы может задать её точнее.

           ⚠️ Список в форме укрупнённый — восемь пунктов. Заявка с
           карточки «Настройка Wi-Fi» через него стала бы «Другое»
           и ушла бы узкому кругу мастеров вместо тех, кто чинит
           компьютеры. Поэтому карточка кладёт свою категорию в
           скрытое поле service_exact (его ставит redesign.js), и
           она имеет приоритет. Поле пустое — работает прежний
           разбор по списку. */
        category:    resolveBotCategory(get('service_exact') || get('service')),
        description: descParts.join('\n'),
        address:     'Не указан',
        /* Заглушки здесь быть не должно: 13.12.2026 в канал пришли
           заявки с надписью «Нет контакта» вместо телефона — мастеру
           некуда звонить, а клиент ждёт ответа. Пустую строку бот
           отклонит как missing fields, и это правильнее выдуманного
           текста, который выглядит как заполненное поле. */
        contact:     contactParts.join('\n'),
        honeypot:    get('_gotcha'),
        lang:        ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru',
        urgent:      !!(document.getElementById('leadUrgent') && document.getElementById('leadUrgent').checked),
        photos:      leadPhotoDataUrls.slice(0, MAX_LEAD_PHOTOS),
        idempotency_key: idempotencyKey,
        // 📊 Канал привлечения — для сверки GA4 с реальными сделками в боте.
        source:      getVisitSource(),
        // 🎯 Рекламный ключ и стоимость клика — только для служебной карточки
        // в нашем канале; в текст для мастера они не попадают.
        ...(getAdClickPayload() || {}),
        // 🔗 Сеанс GA4 — чтобы в будущем вернуть сделку в аналитику адресно.
        client_id:   getGaClientId()
    };

    return await postBotJson(BOT_REQUEST_URL, payload);
}
// ============================================
// 10.0 ФОТО ПРОБЛЕМЫ В КЛИЕНТСКОЙ ФОРМЕ (до 3, по желанию)
// ============================================

const MAX_LEAD_PHOTOS = 3;          // максимум фото на заявку
const LEAD_PHOTO_MAX_BYTES = 10 * 1024 * 1024;  // ограничение на исходный файл (10 МБ)
let leadPhotoDataUrls = [];          // сжатые dataURL для отправки в бота

// Сжимает изображение через <canvas> до ~1280px по длинной стороне (JPEG ~0.7).
// Возвращает Promise<dataURL>. На ошибке — отклоняется.
function compressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('read error'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('decode error'));
            img.onload = () => {
                const MAX = 1280;
                let { width, height } = img;
                if (width > MAX || height > MAX) {
                    const k = Math.min(MAX / width, MAX / height);
                    width = Math.round(width * k);
                    height = Math.round(height * k);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                canvas.getContext('2d').drawImage(img, 0, 0, width, height);
                resolve(canvas.toDataURL('image/jpeg', 0.7));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

// Инжектит блок загрузки фото в clientLeadForm (как initClientDistrictOptions — без правки HTML).
function initClientPhotoUpload() {
    const form = document.getElementById('clientLeadForm');
    if (!form) return;
    if (form.querySelector('.lead-photo-wrap')) return; // уже добавлено

    const wrap = document.createElement('div');
    wrap.className = 'lead-photo-wrap';

    const label = document.createElement('label');
    label.className = 'lead-photo-label';
    label.textContent = t('photoLabel');

    const input = document.createElement('input');
    input.type = 'file';
    input.name = 'photo';            // попадёт в FormData → Formspree приложит оригиналы к email
    input.accept = 'image/*';
    input.multiple = true;
    input.className = 'lead-photo-input';
    // Подпись для скринридера: у <input type="file"> нет placeholder'а, и без
    // неё поле объявляется просто «кнопка выбора файла».
    input.setAttribute('aria-label', t('a11yPhotos'));
    // Прячем нативный input: его текст («Выбрать файлы / Файлы не выбраны») задаётся
    // локалью браузера и не переводится. Вместо него — своя кнопка с переводом.

    // Кастомная кнопка вместо нативной «Выбрать файлы»
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lead-photo-btn';
    btn.textContent = t('photoAdd');
    btn.addEventListener('click', () => input.click());

    const previews = document.createElement('div');
    previews.className = 'lead-photo-previews';

    wrap.appendChild(label);
    wrap.appendChild(input);
    wrap.appendChild(btn);
    wrap.appendChild(previews);

    // Вставляем перед блоком согласия/кнопкой отправки (или в конец формы)
    const consent = form.querySelector('.consent-label') || form.querySelector('button[type="submit"]');
    if (consent) form.insertBefore(wrap, consent);
    else form.appendChild(wrap);

    function renderPreviews() {
        previews.innerHTML = '';
        leadPhotoDataUrls.forEach((url, idx) => {
            const item = document.createElement('div');
            item.className = 'lead-photo-thumb';
            const im = document.createElement('img');
            im.src = url;
            const rm = document.createElement('button');
            rm.type = 'button';
            rm.className = 'lead-photo-remove';
            rm.setAttribute('aria-label', t('photoRemove'));
            rm.textContent = '×';
            rm.addEventListener('click', () => {
                leadPhotoDataUrls.splice(idx, 1);
                renderPreviews();
            });
            item.appendChild(im);
            item.appendChild(rm);
            previews.appendChild(item);
        });
    }

    input.addEventListener('change', async () => {
        const files = Array.from(input.files || []);
        input.value = ''; // позволяем выбрать те же файлы повторно после удаления
        for (const file of files) {
            if (leadPhotoDataUrls.length >= MAX_LEAD_PHOTOS) { alert(t('photoTooMany')); break; }
            if (!file.type.startsWith('image/')) { alert(t('photoBadType')); continue; }
            if (file.size > LEAD_PHOTO_MAX_BYTES) { alert(t('photoTooBig')); continue; }
            try {
                leadPhotoDataUrls.push(await compressImage(file));
            } catch (e) {
                console.error('compressImage error:', e);
            }
        }
        renderPreviews();
    });

    // Доступно снаружи для очистки после успешной отправки
    initClientPhotoUpload._reset = () => { leadPhotoDataUrls = []; renderPreviews(); };
}


// ⚠️ Слоя мастеров нет В ЭТОМ РЕПОЗИТОРИИ: здесь ни анкеты, ни модалок,
// ни вызова /site/new-master. Клиентская заявка уходит в
// /site/new-request — это всё, что умеет редизайн.
//
// Но на ПРОДЕ страницы /<lang>/masters/ живы: отдают 200, стоят в
// sitemap.xml, проиндексированы, и на них рабочая анкета (шлёт на
// Formspree, не боту). В футере на них стоит ссылка «Для мастеров».
// Поэтому прежняя формулировка «слоя мастеров нет вовсе» неверна и
// уже привела к потере ссылки при редизайне.
//
// Правило: решая судьбу /masters/, сверяйся с продом, а не с
// содержимым этой папки. Саму страницу предстоит переверстать в новом
// оформлении — до тех пор она остаётся от старого сайта.

// ============================================
// 10.1 КАСКАД: РАЙОН → ПОДРАЙОН (данные из бота, config.yaml)
// ============================================

// Пересобирает <select name="district"> из DISTRICTS — один список на все страницы.
// Раньше районы лежали в HTML каждой страницы и разъехались (8/9/11 опций, Мтацминда
// и Крцаниси не везде): клиент не находил свой район и жал «Другой». Теперь HTML-опции
// полностью заменяются сгенерированными.
//
// Что сохраняется из исходного HTML:
//   • плейсхолдер (<option value="">) с его подписью и data-* переводами;
//   • предвыбранный район лендинга (<option selected>, напр. Ваке на /master-na-chas-vake/);
//   • служебная опция «Все районы» (All) — она есть только в форме мастера.
//
// :param withHints: добавлять ли к подписи справочные местности.
//     В клиентской форме — нет: на мобильном длинные подписи мешают быстрому выбору.
//     В форме мастера — также нет.
function buildDistrictSelect(select, withHints) {
    if (!select) return;

    const lang = ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru';

    // Запоминаем исходное состояние ДО очистки списка.
    const placeholder = select.querySelector('option[value=""]');
    const hadAll = !!select.querySelector('option[value="All"]');
    const hadOther = !!select.querySelector('option[value="Other"]');
    // Что было выбрано: value непустой — это предвыбор лендинга, его и восстановим.
    const preselected = select.value;

    // Собираем опцию с data-* переводами: при смене языка setLanguage переведёт её сам
    // (в нём есть ветка для OPTION), без повторной пересборки списка.
    const makeOption = (value, labels) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.setAttribute('data-ru', labels.ru);
        opt.setAttribute('data-en', labels.en);
        opt.setAttribute('data-ka', labels.ka);
        opt.textContent = labels[lang] || labels.ru;
        return opt;
    };

    select.innerHTML = '';

    // 1. Плейсхолдер «Выберите район» — переносим из HTML как есть (подписи у форм разные:
    //    «Выберите район» у клиента, «Район работы» у мастера).
    if (placeholder) select.appendChild(placeholder);

    // 2. Районы бота — по ГОРОДУ СТРАНИЦЫ (см. clientDistrictsForPage).
    //    На батумском лендинге тбилисские районы показывать нельзя: заявка
    //    ушла бы с районом чужого города и не нашла бы ни одного мастера.
    clientDistrictsForPage().forEach(function (d) {
        select.appendChild(makeOption(d.slug, {
            ru: districtLabel(d, 'ru', withHints),
            en: districtLabel(d, 'en', withHints),
            ka: districtLabel(d, 'ka', withHints)
        }));
    });

    // 3. Служебные опции — в том же составе, что были в HTML этой формы.
    //    «Все районы» только у мастера, «Другой» — у клиента (там его уточняют текстом).
    if (hadAll) select.appendChild(makeOption('All', DISTRICT_SPECIAL.All));
    if (hadOther) select.appendChild(makeOption('Other', DISTRICT_SPECIAL.Other));

    // 4. Возвращаем предвыбор лендинга (район страницы) — он пережил пересборку.
    if (preselected) select.value = preselected;
}
// Собирает список районов в клиентской форме и включает уточнение для «Другого».
function initClientDistrictOptions() {
    const form = document.getElementById('clientLeadForm');
    if (!form) return;
    const districtSel = form.querySelector('select[name="district"]');
    if (!districtSel) return;

    buildDistrictSelect(districtSel, false);  // только названия районов
    initDistrictOtherInput(form, districtSel);
}

// Уточнение района для варианта «Другой»: без него заявка приходит мастеру как
// «Район: Другой» — мастер не понимает, ехать ли ему, и либо не берёт заявку,
// либо выкупает контакт вслепую за 10 ₾.
//
// Поле появляется ТОЛЬКО при выборе «Другой» и тогда же становится обязательным.
// Значение уходит боту в subdistrict (а не в district): поле уже есть в контракте,
// бот умеет показывать «Район, Подрайон» (notifications.py), менять бота не нужно.
// Карточка мастера становится «🇬🇪 Район: Другой, Вазисубани».
function initDistrictOtherInput(form, select) {
    if (form.querySelector('input[name="district_other"]')) return; // уже добавлено

    const input = document.createElement('input');
    input.type = 'text';
    input.name = 'district_other';
    // form-control — общее оформление полей нового дизайна. Без него поле
    // оставалось голым системным input'ом посреди формы: рамка 1.6px inset,
    // высота 21px против 51px у соседей. В старом style.css класса
    // .form-control нет, поэтому страницы прежнего дизайна не затронуты.
    input.className = 'district-other-input form-control';
    // data-*-placeholder → плейсхолдер переводится в setLanguage при смене языка.
    input.setAttribute('data-ru-placeholder', i18n.ru.districtOtherPlaceholder);
    input.setAttribute('data-en-placeholder', i18n.en.districtOtherPlaceholder);
    input.setAttribute('data-ka-placeholder', i18n.ka.districtOtherPlaceholder);
    input.placeholder = t('districtOtherPlaceholder');
    input.setAttribute('aria-label', t('a11yDistrictOther'));
    input.style.display = 'none';   // скрыто, пока не выбран «Другой»
    input.minLength = 3;            // «ок» и прочие отписки не пройдут

    select.insertAdjacentElement('afterend', input);

    function sync() {
        const isOther = select.value === 'Other';
        input.style.display = isOther ? '' : 'none';
        input.required = isOther;
        if (!isOther) input.value = '';   // чтобы скрытое поле не уехало в заявку
    }
    select.addEventListener('change', sync);
    sync();
}

// Инжектит галочку «Срочный заказ» в клиентскую форму на всех страницах —
// через JS, без правки HTML каждой страницы (как фото/районы выше).
// Галочка необязательная и по умолчанию снята. У неё НЕТ name — она не уходит
// в Formspree; состояние читается в sendLeadToBot и шлётся боту полем urgent.
function initClientUrgentOption() {
    const form = document.getElementById('clientLeadForm');
    if (!form) return;
    if (form.querySelector('.lead-urgent-label')) return; // уже добавлено

    // Точка вставки ищется ДО создания нашей метки, иначе querySelector('.consent-label')
    // зацепил бы её саму (у неё тот же класс consent-label для одинакового вида).
    const consent = form.querySelector('.consent-label') || form.querySelector('button[type="submit"]');

    const label = document.createElement('label');
    // Тот же класс, что у строки согласия → идентичный стиль (в т.ч. компактный чекбокс,
    // иначе общий стиль формы растягивает input на всю ширину). Своя метка — для guard.
    label.className = 'consent-label lead-urgent-label';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'leadUrgent';   // без name — в Formspree не уходит, читаем в sendLeadToBot

    const span = document.createElement('span');
    // data-атрибуты → строка переводится автоматически при смене языка (см. setLanguage)
    span.setAttribute('data-ru', i18n.ru.urgentLabel);
    span.setAttribute('data-ka', i18n.ka.urgentLabel);
    span.setAttribute('data-en', i18n.en.urgentLabel);
    span.textContent = t('urgentLabel');

    label.appendChild(input);
    label.appendChild(span);

    // Вставляем прямо над строкой согласия (или перед кнопкой отправки, если согласия нет)
    if (consent) form.insertBefore(label, consent);
    else form.appendChild(label);
}

// Постоянные подписи и порядок полей полной заявки. В HTML всех страниц
// поля исторически лежали с placeholder-подписями, сначала шли контакты,
// а задача — в конце. Здесь один раз перестраиваем DOM после того, как
// script.js уже добавил район-уточнение, фото и срочность. Сами поля и их
// id/name не переименовываем: обработчики, Formspree и бот видят прежний
// контракт. Перемещение узлов сохраняет все навешанные события.
function initClientLeadFormLayout() {
    const form = document.getElementById('clientLeadForm');
    if (!form || form.dataset.layoutReady === '1') return;
    form.dataset.layoutReady = '1';

    const q = (selector) => form.querySelector(selector);
    const nameInput = q('input[name="name"]');
    const phoneInput = q('input[name="phone"]');
    const telegramInput = q('input[name="telegram"]');
    const whatsappInput = q('input[name="whatsapp"]');
    const telegramPatternAttr = telegramInput ? telegramInput.getAttribute('pattern') : null;
    const districtSelect = q('select[name="district"]');
    const serviceSelect = q('select[name="service"]');
    const messageInput = q('textarea[name="message"]');
    const districtOther = q('input[name="district_other"]');
    const telegramSeparator = q('.lead-form__or');
    const photoWrap = q('.lead-photo-wrap');
    const urgentLabel = q('.lead-urgent-label');
    const consentLabel = q('.lead-form__consent');
    const consent = q('#leadConsent');
    const submitBtn = q('button[type="submit"]');

    const ids = [
        [nameInput, 'leadName'], [telegramInput, 'leadTelegram'],
        [whatsappInput, 'leadWhatsapp'], [districtSelect, 'leadDistrict'],
        [serviceSelect, 'leadService'], [messageInput, 'leadMessage'],
        [districtOther, 'leadDistrictOther']
    ];
    ids.forEach(function (pair) {
        if (pair[0] && !pair[0].id) pair[0].id = pair[1];
    });

    // Подсказки браузеру для быстрого заполнения с телефона. У Telegram и
    // WhatsApp цифровая клавиатура и без автозамены/капса в username.
    if (nameInput) nameInput.setAttribute('autocomplete', 'name');
    if (phoneInput) {
        phoneInput.setAttribute('autocomplete', 'tel');
        phoneInput.setAttribute('inputmode', 'tel');
    }
    if (whatsappInput) {
        whatsappInput.type = 'tel';
        whatsappInput.setAttribute('autocomplete', 'tel');
        whatsappInput.setAttribute('inputmode', 'tel');
        whatsappInput.setAttribute('data-ru-placeholder', i18n.ru.leadWhatsappPlaceholder);
        whatsappInput.setAttribute('data-ka-placeholder', i18n.ka.leadWhatsappPlaceholder);
        whatsappInput.setAttribute('data-en-placeholder', i18n.en.leadWhatsappPlaceholder);
        whatsappInput.placeholder = t('leadWhatsappPlaceholder');
    }
    if (telegramInput) {
        telegramInput.setAttribute('autocomplete', 'off');
        telegramInput.setAttribute('autocapitalize', 'none');
        telegramInput.setAttribute('spellcheck', 'false');
    }

    function addLabel(control, text, required) {
        if (!control || !control.id || control.type === 'hidden') return null;
        const label = document.createElement('label');
        label.className = 'lead-form__label';
        label.htmlFor = control.id;
        label.textContent = text;
        if (required) {
            const mark = document.createElement('span');
            mark.className = 'lead-form__required';
            mark.setAttribute('aria-hidden', 'true');
            mark.textContent = ' *';
            label.appendChild(mark);
        }
        control.insertAdjacentElement('beforebegin', label);
        // Это уже видимая подпись: старый aria-label не должен её подменять.
        control.removeAttribute('aria-label');
        return label;
    }

    const taskTitle = document.createElement('h3');
    taskTitle.className = 'lead-form__group-title';
    taskTitle.textContent = t('leadGroupTask');

    const serviceLabel = addLabel(serviceSelect, t('leadChooseService'), true);
    const districtLabel = addLabel(districtSelect, t('a11yDistrict'), true);
    const districtOtherLabel = addLabel(districtOther, t('a11yDistrictOther'), true);
    const messageLabel = addLabel(messageInput, t('leadMessageOptional'), false);

    if (districtOtherLabel && districtSelect && districtOther) {
        const syncOtherLabel = function () {
            districtOtherLabel.hidden = districtOther.style.display === 'none';
        };
        districtSelect.addEventListener('change', syncOtherLabel);
        form.addEventListener('reset', function () { setTimeout(syncOtherLabel, 0); });
        syncOtherLabel();
    }

    const photoInput = q('.lead-photo-input');
    const photoLabel = q('.lead-photo-label');
    if (photoInput && photoLabel) {
        if (!photoInput.id) photoInput.id = 'leadPhoto';
        photoLabel.htmlFor = photoInput.id;
        photoInput.removeAttribute('aria-label');
    }

    const contactTitle = document.createElement('h3');
    contactTitle.className = 'lead-form__group-title';
    contactTitle.textContent = t('leadGroupContact');

    const contactHint = document.createElement('p');
    contactHint.className = 'lead-form__group-note';
    contactHint.id = 'leadContactHint';
    contactHint.textContent = t('leadContactHint');

    // Одна спокойная строка под полем: пока ввод распознан — виден
    // нормализованный номер, при ошибке — объяснение рядом с полем.
    // В покое скрыта, чтобы не оставлять пустой зазор под WhatsApp.
    const whatsappFeedback = document.createElement('p');
    whatsappFeedback.className = 'lead-form__whatsapp-feedback';
    whatsappFeedback.id = 'leadWhatsappFeedback';
    whatsappFeedback.setAttribute('role', 'status');
    whatsappFeedback.setAttribute('aria-live', 'polite');
    whatsappFeedback.setAttribute('aria-atomic', 'true');
    whatsappFeedback.dataset.state = 'idle';
    if (whatsappInput) whatsappInput.insertAdjacentElement('afterend', whatsappFeedback);

    const nameLabel = addLabel(nameInput, t('a11yName'), true);
    const telegramLabel = addLabel(telegramInput, t('a11yTelegram'), true);
    const whatsappLabel = addLabel(whatsappInput, t('a11yWhatsapp'), true);
    const phoneLabel = addLabel(phoneInput, t('leadPhoneLabel'), false);

    // Один канал = одно поле. Остальные input-имена и разметка остаются в DOM:
    // sendLeadToBot и запасная отправка Formspree читают их как раньше.
    contactTitle.id = 'leadContactTitle';
    const channelSwitch = document.createElement('div');
    channelSwitch.className = 'lead-form__channels';
    channelSwitch.setAttribute('role', 'radiogroup');
    channelSwitch.setAttribute('aria-labelledby', contactTitle.id);
    const channelInputs = [];
    [['whatsapp', t('a11yWhatsapp')], ['telegram', t('a11yTelegram')]].forEach(function (option) {
        const label = document.createElement('label');
        label.className = 'lead-form__channel';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'contact_channel';
        input.value = option[0];
        if (option[0] === 'whatsapp') {
            input.checked = true;
            input.defaultChecked = true;
        }
        const text = document.createElement('span');
        text.textContent = option[1];
        label.appendChild(input);
        label.appendChild(text);
        channelSwitch.appendChild(label);
        channelInputs.push(input);
    });
    if (telegramSeparator) telegramSeparator.hidden = true;

    function setChannel(value) {
        const isWhatsapp = value === 'whatsapp';
        channelInputs.forEach(function (input) { input.checked = input.value === value; });
        whatsappInput.hidden = !isWhatsapp;
        whatsappLabel.hidden = !isWhatsapp;
        telegramInput.hidden = isWhatsapp;
        telegramLabel.hidden = isWhatsapp;
        // Скрытый черновик не должен блокировать нативную отправку выбранного
        // канала своим HTML pattern. При возврате на Telegram вернём атрибут.
        if (telegramInput) {
            if (isWhatsapp) telegramInput.removeAttribute('pattern');
            else if (telegramPatternAttr) telegramInput.setAttribute('pattern', telegramPatternAttr);
        }
        // Черновики обоих мессенджеров сохраняем: вернувшись к каналу,
        // пользователь видит уже введённый номер/ник, а не пустое поле.
        // Плюс сами не подставляем — пусть остаётся виден пример в placeholder.
        [telegramInput, whatsappInput].forEach(function (input) {
            input.classList.remove('is-contact-missing');
        });
        clearLeadWhatsAppError(whatsappInput);
        syncLeadWhatsAppFeedback(whatsappInput);
    }
    channelInputs.forEach(function (input) {
        input.addEventListener('change', function () {
            if (input.checked) setChannel(input.value);
        });
    });
    form.addEventListener('reset', function () {
        window.setTimeout(function () { setChannel('whatsapp'); }, 0);
    });
    setChannel('whatsapp');

    [telegramInput, whatsappInput].forEach(function (el) {
        if (!el) return;
        el.setAttribute('aria-required', 'true');
        const described = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
        if (!described.includes(contactHint.id)) described.push(contactHint.id);
        el.setAttribute('aria-describedby', described.join(' '));
    });
    if (whatsappInput) {
        const waDescribed = (whatsappInput.getAttribute('aria-describedby') || '')
            .split(/\s+/).filter(Boolean);
        if (!waDescribed.includes(whatsappFeedback.id)) waDescribed.push(whatsappFeedback.id);
        whatsappInput.setAttribute('aria-describedby', waDescribed.join(' '));

        whatsappInput.addEventListener('input', function () {
            clearLeadWhatsAppError(whatsappInput);
            syncLeadWhatsAppFeedback(whatsappInput);
        });
        // Мягко подсказываем после ухода из заполненного поля; пустое
        // по-прежнему ловит только отправка и подсвечивает его красным.
        whatsappInput.addEventListener('blur', function () {
            if (!whatsappInput.hidden && whatsappInput.value.trim() &&
                    !isValidWhatsAppContact(whatsappInput.value)) {
                showLeadWhatsAppError(whatsappInput);
            }
        });
    }

    // Согласие — тот же полный текст со ссылками, что в быстрой форме, но
    // без предотметки. Снимаем и атрибут, чтобы reset не вернул галочку.
    if (consent) {
        consent.checked = false;
        consent.removeAttribute('checked');
    }
    const consentText = consentLabel ? consentLabel.querySelector('span') : null;
    const quickConsentText = document.querySelector('.v-float-form .v-consent span');
    if (consentText && quickConsentText) consentText.innerHTML = quickConsentText.innerHTML;

    // Порядок: сначала задача → потом способ связи → согласие → отправка.
    // Все прочие узлы (служебные hidden, honeypot) переносим в конец.
    const ordered = [
        taskTitle, serviceLabel, serviceSelect, districtLabel, districtSelect,
        districtOtherLabel, districtOther, messageLabel, messageInput,
        q('.field-hint--warn'), photoWrap, urgentLabel,
        contactTitle, contactHint, nameLabel, nameInput, channelSwitch,
        whatsappLabel, whatsappInput, whatsappFeedback, telegramLabel, telegramInput,
        phoneLabel, phoneInput, consentLabel, submitBtn
    ].filter(Boolean);
    const original = Array.from(form.children);
    const rest = original.filter(function (node) {
        return !ordered.includes(node) && node !== submitBtn;
    });
    form.append.apply(form, ordered.concat(rest));

    // ── Короткая боевая форма: один экран вместо длинной анкеты ──────────
    // Пользователь оставляет только мессенджер и согласие. Услуга на
    // лендинге уже лежит в скрытом service, город показан в шапке окна.
    // Район и время уточнит мастер в переписке. Все старые поля остаются
    // в DOM (нужный контракт с ботом/Formspree), но скрыты и необязательны.
    form.classList.add('lead-form--minimal');

    if (nameInput) {
        nameInput.required = false;
        nameInput.disabled = true; // имя теперь не спрашиваем — не отправляем
        nameInput.hidden = true;
    }
    if (nameLabel) nameLabel.hidden = true;
    if (phoneInput) {
        phoneInput.required = false;
        phoneInput.disabled = true; // необязательный телефон для звонка убираем
        phoneInput.hidden = true;
    }
    if (phoneLabel) phoneLabel.hidden = true;
    if (districtLabel) districtLabel.hidden = true;
    if (districtSelect) {
        districtSelect.required = false;
        districtSelect.hidden = true; // значение лендинга (если есть) останется в FormData
    }
    if (districtOtherLabel) districtOtherLabel.hidden = true;
    if (districtOther) {
        districtOther.required = false;
        districtOther.disabled = true;
        districtOther.hidden = true;
    }
    if (taskTitle) taskTitle.hidden = true;

    // Описание и фото — по желанию, в свёрнутом блоке. Required/minlength
    // снимаем: пустая заявка с одним номером должна отправляться.
    if (messageInput) {
        messageInput.required = false;
        messageInput.removeAttribute('minlength');
        messageInput.rows = 2;
    }

    const extra = document.createElement('details');
    extra.className = 'lead-form__extra';
    const extraSummary = document.createElement('summary');
    extraSummary.textContent = t('leadDetailsSummary');
    extra.appendChild(extraSummary);
    [messageLabel, messageInput, q('.field-hint--warn'), photoWrap, urgentLabel].forEach(function (node) {
        if (node) extra.appendChild(node);
    });
    extra.open = false;
    form.addEventListener('reset', function () {
        window.setTimeout(function () { extra.open = false; }, 0);
    });

    // Сначала мессенджер (основное действие), ниже — необязательные детали.
    // На общей странице выбор услуги остаётся видимым первым полем.
    const minimalOrder = [
        serviceLabel, serviceSelect,
        contactTitle, contactHint, channelSwitch,
        whatsappLabel, whatsappInput, whatsappFeedback, telegramLabel, telegramInput,
        extra, consentLabel, submitBtn
    ].filter(Boolean);
    const remaining = Array.from(form.children).filter(function (node) {
        return !minimalOrder.includes(node) && node !== extra;
    });
    form.append.apply(form, minimalOrder.concat(remaining));
}

// Живая подсказка под описанием: предупреждает об адресе ПО ХОДУ ввода.
//
// Раньше про адрес человек узнавал только после нажатия «Отправить» — модальным
// alert, поверх уже написанного текста. Клиентка 01.11.2026 прошла через это,
// стёрла адрес и всё равно не смогла отправить заявку (телефон требовал +995),
// после чего ушла в Telegram. Подсказка на месте дешевле любого alert: человек
// видит её, пока пишет, и правит текст сразу.
function initAddressHint(leadForm) {
    const ta = leadForm.querySelector('textarea[name="message"]');
    if (!ta) return;

    const hint = document.createElement('p');
    hint.className = 'field-hint field-hint--warn';
    hint.setAttribute('role', 'status');          // скринридер объявит появление
    hint.hidden = true;
    hint.textContent = t('addressInDescription');
    ta.insertAdjacentElement('afterend', hint);

    let shown = false;
    ta.addEventListener('input', () => {
        const bad = containsAddress(ta.value);
        if (bad === shown) return;                 // перерисовываем только на смене состояния
        shown = bad;
        hint.hidden = !bad;
    });
}

function initClientLeadFormTracking() {
    const leadForm = document.getElementById('clientLeadForm');
    if (!leadForm) return;

    initAddressHint(leadForm);

    let isSubmitting = false;
    let pendingIdempotencyKey = null;

    leadForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (isSubmitting) return;
        if (!validateLeadForm(e)) return;

        const formData = new FormData(leadForm);
        const activeChannelInput = leadForm.querySelector('input[name="contact_channel"]:checked');
        const guardKey = (!activeChannelInput || activeChannelInput.value === 'whatsapp')
            ? leadSubmissionGuardKey(formData.get('whatsapp'))
            : '';
        if (!claimLeadSubmission(guardKey)) {
            // Тот же WhatsApp уже отправлен (или отправляется) из другой формы.
            // Не шлём ни боту, ни на почту, ни новую конверсию.
            openThankYou('lead');
            return;
        }

        isSubmitting = true;
        // 🕐 Показываем, что заявка уходит. Отправка занимает до 10 секунд,
        // когда приложены фото (тело до ~1.6 МБ с мобильного интернета), и
        // без обратной связи кнопка выглядела «мёртвой»: человек жал её
        // повторно, думая, что промахнулся. Повторная отправка и раньше
        // отсекалась флагом isSubmitting — не хватало именно ВИДИМОГО
        // признака, что процесс идёт.
        const submitBtn = leadForm.querySelector('button[type="submit"]');
        const submitLabel = submitBtn ? submitBtn.textContent : null;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = t('submitSending');
        }

        const transactionId = 'client_' + Date.now();
        if (!pendingIdempotencyKey) {
            pendingIdempotencyKey = generateSiteIdempotencyKey('client');
        }

        // 📧 Formspree — ДУБЛЬ заявки на почту, страховка на случай сбоя бота.
        //
        // ⚠️ Отправляем ДО ожидания ответа бота и независимо от него. Раньше
        // этот вызов стоял ПОСЛЕ `await sendLeadToBot`, то есть выполнялся
        // только при успехе: любой отказ бота (модерация, rate-limit, таймаут)
        // уносил лид целиком — человек видел «Ошибка при отправке», а на почту
        // не приходило ничего. Именно так 01.11.2026 потерялась заявка, и
        // клиентка пошла писать в Telegram вручную.
        // Страховка обязана срабатывать именно тогда, когда основной канал
        // отказал, — иначе это не страховка.
        // Ответа не ждём: клиенту он не нужен и добавил бы секунды к паузе.
        fetch('https://formspree.io/f/xpqjbpyk', {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        }).catch((err) => console.error('Formspree (дубль заявки):', err));

        try {
            // Telegram Bot — операционный канал. Успех формы показываем только
            // после подтверждённого принятия заявки ботом.
            const botResult = await sendLeadToBot(formData, pendingIdempotencyKey);
            confirmLeadSubmission(guardKey);

            if (typeof gtag === 'function' && !(botResult && botResult.duplicate)) {
                // Одна НОВАЯ заявка, подтверждённая ботом = одно событие lead_form.
                // Если сервер узнал дубль по контакту/ключу и вернул существующий
                // order_id (duplicate:true), новую конверсию не отправляем.
                // Общий generate_lead_client здесь больше не отправляем: он
                // дублировал эту же заявку и завышал число конверсий.
                // value: 3 — заполненная форма ближе к сделке, чем клик:
                // человек оставил задачу и контакт, заявка уже в боте.
                var leadParams = {
                    form_name: 'client_lead_form',
                    form_location: 'Заявка клиента',
                    user_type: 'client',
                    contact_method: 'form',
                    value: 3,
                    currency: 'USD'
                };
                gtag('event', 'lead_form', leadParams);
            }

            // Окно заявки, если оно открыто, закроется само:
            // openThankYou шлёт 'mastera:lead-sent'.
            openThankYou('lead');
            leadForm.reset();
            pendingIdempotencyKey = null;
            if (initClientPhotoUpload._reset) initClientPhotoUpload._reset(); // чистим превью фото

        } catch (error) {
            releaseLeadSubmission(guardKey);
            console.error(error);
            // Сигнал в канал мониторинга: botError — бот отказал (заявка
            // на почте есть), без него — сеть или сервер, клиент потерян.
            reportFormError(
                (error && error.botError) ? 'bot_rejected' : 'send_failed',
                (error && (error.botError || error.message)) || 'unknown',
                leadForm
            );
            // Показываем ПРИЧИНУ, а не общее «попробуйте ещё раз»: повтор того
            // же текста отвергается снова, и человек уходит ни с чем.
            // Заявка при этом уже ушла на почту (Formspree выше) — поэтому
            // говорим, что с клиентом свяжутся, и не пугаем потерей заявки.
            alert(botErrorMessage(error && error.botError));
            isSubmitting = false;
        } finally {
            // Кнопку возвращаем в исходный вид ВСЕГДА — и после успеха тоже.
            // Форма не пересоздаётся: при следующем открытии модалки клиент
            // увидел бы ту же кнопку «Отправляем…», навсегда выключенную.
            //
            // disabled снимаем по состоянию галочки согласия: без неё кнопка
            // должна остаться выключенной, как при первом открытии формы.
            if (submitBtn) {
                submitBtn.textContent = submitLabel;
                const consent = document.getElementById('leadConsent');
                submitBtn.disabled = !!(consent && !consent.checked);
            }
        }
    });

    // Checkbox
    const leadConsent   = document.getElementById('leadConsent');
    const leadSubmitBtn = document.getElementById('leadSubmitBtn');
    if (leadConsent && leadSubmitBtn) {
        leadSubmitBtn.disabled = !leadConsent.checked;
        leadConsent.addEventListener('change', function () {
            leadSubmitBtn.disabled = !this.checked;
        });
    }
}


// ============================================
// 10.2 БЫСТРАЯ ФОРМА ПЕРВОГО ЭКРАНА
// ============================================
//
// Форма в шапке страницы (.v-float-form) спрашивает ОДИН контакт — номер
// WhatsApp. Это осознанно: на первом экране человек ещё не готов заполнять
// семь полей, и короткая форма ловит тех, кто иначе ушёл бы совсем.
// Подробности выясняются в переписке.
//
// ⚠️ До 08.11.2026 эта форма не отправляла НИКУДА. У неё нет ни action, ни
// id, а единственный обработчик submit в файле висит на #clientLeadForm —
// на форме блока заявки ниже по странице. Браузер применял поведение по
// умолчанию: GET на саму себя. Страница перезагружалась, номер оставался
// в адресной строке (/ru/?phone=555123456), и человек видел «пустую» форму
// вместо подтверждения. Лид не доходил никуда, при этом номер попадал в
// историю браузера и в логи веб-сервера.
//
// Бот требует шесть полей (district, subdistrict, category, description,
// address, contact), иначе отвечает 400 и заявка пропадает молча — сайт
// ответа не ждёт. Короткая форма их не спрашивает, поэтому подставляем:
//   district    — «Другой»: рассылка по району НЕ фильтрует (район только
//                 печатается в карточке), так что заявка не потеряется;
//   category    — категория лендинга, как у основной формы;
//   description — отмечаем, что подробностей нет и нужна переписка;
//   address     — «Не указан», как и у основной формы.
// Город берётся botCityFromUrl() — он же решает, каким мастерам слать.
function initHeroQuickForm() {
    const form = document.querySelector('.v-float-form__row');
    if (!form) return;

    // Галочка согласия лежит СНАРУЖИ формы (соседний .v-consent), поэтому
    // required на ней отправку не блокирует — браузер проверяет только поля
    // внутри <form>. Ищем её у общего родителя и проверяем сами.
    const box = form.closest('.v-float-form') || form.parentElement;
    const consent = box ? box.querySelector('.v-consent input[type="checkbox"]') : null;
    const input = form.querySelector('input[name="phone"]');

    // Свои ошибки показываем под полем, а не системным tooltip/alert.
    // novalidate нужен, чтобы пустое поле дошло до submit-обработчика: иначе
    // браузер остановит отправку раньше и нарисует свою всплывашку.
    form.noValidate = true;

    function describedBy(el, id) {
        if (!el) return;
        const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
        if (!ids.includes(id)) ids.push(id);
        el.setAttribute('aria-describedby', ids.join(' '));
    }

    const formError = document.createElement('p');
    formError.className = 'v-float-form__error';
    formError.id = 'heroQuickFormError';
    formError.dataset.heroError = 'form';
    formError.setAttribute('role', 'alert');
    formError.hidden = true;
    form.insertAdjacentElement('afterend', formError);
    describedBy(input, formError.id);

    let consentError = null;
    if (consent) {
        consentError = document.createElement('p');
        consentError.className = 'v-float-form__error';
        consentError.id = 'heroConsentError';
        consentError.dataset.heroError = 'consent';
        consentError.setAttribute('role', 'alert');
        consentError.hidden = true;
        const consentLabel = consent.closest('.v-consent');
        if (consentLabel) consentLabel.insertAdjacentElement('afterend', consentError);
        else box.appendChild(consentError);
        describedBy(consent, consentError.id);
    }

    function clearPhoneError() {
        formError.hidden = true;
        formError.textContent = '';
        if (!input) return;
        input.classList.remove('is-hero-invalid');
        input.removeAttribute('aria-invalid');
    }

    function showPhoneError(message) {
        formError.textContent = message;
        formError.hidden = false;
        if (!input) return;
        input.classList.add('is-hero-invalid');
        input.setAttribute('aria-invalid', 'true');
    }

    function clearConsentError() {
        if (!consent || !consentError) return;
        consentError.hidden = true;
        consentError.textContent = '';
        consent.removeAttribute('aria-invalid');
    }

    function showConsentError(message) {
        if (!consent || !consentError) return;
        consentError.textContent = message;
        consentError.hidden = false;
        consent.setAttribute('aria-invalid', 'true');
    }

    if (input) {
        input.addEventListener('input', function () {
            clearPhoneError();
            clearConsentError();
        });
    }
    if (consent) {
        consent.addEventListener('change', function () {
            if (consent.checked) clearConsentError();
            clearPhoneError();
        });
    }

    let isSubmitting = false;
    let idempotencyKey = null;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (isSubmitting) return;

        const raw = input ? input.value.trim() : '';
        clearPhoneError();
        clearConsentError();
        if (!raw) {
            trackFormReject('heroContactEmpty');
            showPhoneError(t('heroContactEmpty'));
            if (input) input.focus();
            return;
        }
        if (!isValidWhatsAppContact(raw)) {
            trackFormReject('heroContactInvalid');
            showPhoneError(t('heroContactInvalid'));
            input.focus();
            return;
        }
        if (consent && !consent.checked) {
            trackFormReject('heroConsent');
            showConsentError(t('heroConsent'));
            consent.focus();
            return;
        }
        // Honeypot: поле скрыто от человека, заполнить его мог только бот.
        // Отвечаем тихим успехом — спамеру не за что зацепиться.
        const gotcha = form.querySelector('input[name="_gotcha"]');
        if (gotcha && gotcha.value.trim()) {
            form.reset();
            return;
        }

        const whatsapp = normalizeWhatsappPhone(raw);

        const guardKey = leadSubmissionGuardKey(raw);
        if (!claimLeadSubmission(guardKey)) {
            // Клиент уже отправил этот WhatsApp из другой формы страницы.
            openThankYou('hero');
            return;
        }

        isSubmitting = true;
        const btn = form.querySelector('button[type="submit"]');
        const btnLabel = btn ? btn.innerHTML : null;
        if (btn) {
            btn.disabled = true;
            btn.textContent = t('submitSending');
        }

        if (!idempotencyKey) idempotencyKey = generateSiteIdempotencyKey('hero');

        // Категория страницы: на лендинге она в скрытом поле основной формы.
        // На главной там <select>, и до выбора он пуст — resolveBotCategory
        // вернул бы «Другое». Для быстрой формы это хуже «Мастера на час»:
        // «Другое» видит узкий круг мастеров, а человек, оставивший один
        // контакт, про категорию ничего не сказал — значит задача может
        // быть любой, и показать её надо как можно большему числу людей.
        const svc = document.querySelector('#clientLeadForm [name="service"]');
        const rawSvc = svc ? svc.value.trim() : '';
        const category = rawSvc ? resolveBotCategory(rawSvc) : 'Мастер на час';

        const lang = ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru';

        // Район: на лендинге района он уже предвыбран в основной форме
        // (<option selected>), и терять эту подсказку незачем — мастер
        // увидит в карточке «Новый бульвар» вместо бесполезного «Другой».
        // Где предвыбора нет (главная, лендинг услуги), шлём «Другой»:
        // человек район не называл. На рассылку это не влияет — она
        // фильтрует по городу и специальности, район только печатается.
        const dSel = document.querySelector('#clientLeadForm [name="district"]');
        const dSlug = dSel && dSel.value && dSel.value !== 'Other' ? dSel.value : '';
        const district = dSlug ? (BOT_DISTRICT_MAP[dSlug] || 'Другой') : 'Другой';

        // Почта — первой и независимо от бота, тем же приёмом, что в основной
        // форме: страховка обязана срабатывать именно когда бот отказал.
        const fd = new FormData();
        fd.append('whatsapp', whatsapp);
        fd.append('_subject', 'Быстрая заявка с первого экрана');
        fd.append('_language', lang);
        fetch('https://formspree.io/f/xpqjbpyk', {
            method: 'POST',
            body: fd,
            headers: { 'Accept': 'application/json' }
        }).catch((err) => console.error('Formspree (быстрая заявка):', err));

        try {
            const botResult = await postBotJson(BOT_REQUEST_URL, {
                city:        botCityFromUrl(),
                name:        '',
                phone:       '',
                district:    district,
                subdistrict: 'Не указан',
                category:    category,
                /* ⚠️ В описании НЕЛЬЗЯ называть мессенджер и слово
                   «контакт». Бот прогоняет description через ту же
                   модерацию, что и заявки из бота
                   (_validate_site_request_content → contains_contact_info),
                   а «whatsapp», «telegram», «контакт» — стоп-слова:
                   это защита от обхода платной выдачи контактов.
                   Прежний текст «клиент оставил только WhatsApp»
                   получал 400 contact_in_text, и заявка не доходила
                   НИ в бота, НИ в канал — сайт ответа не ждёт, так
                   что отказ был молчаливым. Сам номер уходит полем
                   contact: оно шифруется и модерацию не проходит.
                   Меняя текст — проверь его на contains_contact_info
                   и contains_address, а не на глаз. */
                /* ⚠️ Без ярлыка «Задача:» — его ставит шаблон карточки
                   мастера, и со своим получалось «Задача: Задача: ...».
                   Подробности см. у descParts выше.
                   ⚠️ Откуда пришла заявка, мастеру знать незачем:
                   «быстрая заявка с первого экрана» — наша внутренняя
                   кухня. В строке «Задача» она занимала место и ничего
                   не сообщала о работе. Осталось то, что мастеру правда
                   нужно: задача не описана, выясняем при связи.
                   Тип заявки по-прежнему виден в аналитике — по
                   событию lead_form_hero, а не по тексту карточки. */
                description: 'Подробности клиент не указал — уточняем при связи.',
                address:     'Не указан',
                contact:     '🟢 WhatsApp: ' + whatsapp,
                honeypot:    '',
                lang:        lang,
                urgent:      false,
                photos:      [],
                idempotency_key: idempotencyKey,
                // 📊 Канал привлечения — см. getVisitSource().
                source:      getVisitSource(),
                // 🎯 Рекламный ключ и стоимость клика — только для служебной
                // карточки в нашем канале; мастерам не отправляются.
                ...(getAdClickPayload() || {}),
                client_id:   getGaClientId()
            });
            confirmLeadSubmission(guardKey);

            if (typeof gtag === 'function' && !(botResult && botResult.duplicate)) {
                // Одна НОВАЯ заявка, подтверждённая ботом = одно событие.
                // duplicate:true означает, что заявка уже была создана ранее:
                // не увеличиваем ею повторно lead_form_hero. Своё имя
                // отделяет быструю форму от основной; общий generate_lead_client
                // здесь не дублируем, иначе один лид считался бы дважды.
                var heroParams = {
                    form_name: 'hero_quick_form',
                    form_location: 'Быстрая заявка, первый экран',
                    user_type: 'client',
                    contact_method: 'form',
                    value: 3,
                    currency: 'USD'
                };
                gtag('event', 'lead_form_hero', heroParams);
            }

            openThankYou('hero');
            form.reset();
            if (consent) consent.checked = false;
            idempotencyKey = null;

        } catch (error) {
            releaseLeadSubmission(guardKey);
            console.error('Быстрая заявка:', error);
            // Сигнал в канал мониторинга: botError — бот отказал (заявка
            // на почте есть), без него — сеть или сервер, клиент потерян.
            reportFormError(
                (error && error.botError) ? 'bot_rejected' : 'send_failed',
                (error && (error.botError || error.message)) || 'unknown',
                form
            );
            // Заявка уже ушла на почту выше, поэтому текст не пугает потерей.
            // Ошибку показываем рядом с формой: alert перекрывал страницу
            // и после закрытия не оставлял на экране, что именно случилось.
            formError.textContent = botErrorMessage(error && error.botError);
            formError.hidden = false;
        } finally {
            isSubmitting = false;
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = btnLabel;   // innerHTML: внутри кнопки есть <svg>
            }
        }
    });
}


// ============================================
// Детектор адреса в описании заявки
// ============================================
// Описание уходит мастерам в рассылке ДО оплаты заявки: если там адрес,
// мастер может приехать, не выкупив контакт (обход оплаты). Зеркало серверной
// проверки бота (validators.contains_address) — предупреждаем сразу, чтобы
// клиент не получил отказ уже после отправки формы.
const ADDR_STREET_WORDS = [
    'улица', 'улице', 'улицу', 'ул.', 'ул ',
    'проспект', 'проспекте', 'пр-т', 'пр.', 'пр ',
    'переулок', 'переулке', 'пер.',
    'шоссе', 'бульвар', 'набережная', 'площадь', 'тупик', 'квартал',
    'корпус', 'корп.', 'стр.', 'строение',
    'street', 'str.', 'avenue', 'ave.', 'road', 'rd.', 'lane', 'square',
    'ქუჩა', 'გამზირი', 'ციხი', 'მოედანი',
    'мепе', 'мере'
];
const ADDR_UNIT_WORDS = [
    'дом ', 'д.', 'квартира', 'кв.', 'кв ', 'подъезд', 'этаж', 'домофон',
    'apt', 'apartment', 'flat', 'floor', 'entrance', 'building',
    'ბინა', 'სადარბაზო', 'სართული'
];
const HOUSE_NUM_RE = /(^|[\s,.;])(д|дом|кв|квартира|корп|корпус|под|подъезд|эт|этаж)\.?\s*№?\s*\d+/i;
const STREET_NUM_RE = /(улиц[а-яё]*|проспект[а-яё]*|пр-т|переул[а-яё]*|шоссе|бульвар|наб[а-яё]*|площад[а-яё]*|street|avenue|road|lane|ქუჩა|გამზირი|мепе|мере)\s*[^\s,;]{0,25}[\s,]*\d+/i;

function containsAddress(text) {
    if (!text) return false;
    const low = ' ' + String(text).toLowerCase().replace(/\n/g, ' ') + ' ';
    if (HOUSE_NUM_RE.test(low)) return true;
    if (STREET_NUM_RE.test(low)) return true;
    const hasStreet = ADDR_STREET_WORDS.some(function (w) { return low.indexOf(w) !== -1; });
    const hasUnit   = ADDR_UNIT_WORDS.some(function (w) { return low.indexOf(w) !== -1; });
    return hasStreet && hasUnit;
}


// Модальное окно вместо alert() при отсутствии мессенджера.
//
// Системный alert выглядит как ошибка сайта: человек читает «заполните
// хотя бы один из контактов», не понимает, почему телефона мало, и уходит.
// Так было 01.11.2026 и 09.12.2026. Окно объясняет причину — заявку
// принимает мастер в мессенджере — и подсвечивает оба поля.
//
// Разметку строим в JS, а не в 147 HTML-файлах: окно нужно только в момент
// ошибки, и держать его копию на каждой странице незачем.
// Если контакт не заполнен, показываем это прямо в форме: красная рамка
// на активном поле мессенджера. Никаких всплывающих окон здесь больше нет.
function markContactFieldMissing(input) {
    const form = document.getElementById('clientLeadForm');
    if (!form || !input) return;
    form.querySelectorAll('input[name="whatsapp"], input[name="telegram"]').forEach(function (field) {
        field.classList.remove('is-contact-missing');
    });
    input.classList.add('is-contact-missing');
    input.focus();
    input.addEventListener('input', function clearContactMissing() {
        input.classList.remove('is-contact-missing');
        input.removeEventListener('input', clearContactMissing);
    });
}

// Живая строка под WhatsApp в основной форме: распознанный номер или
// понятная причина, почему он не принят. Раньше ошибка была отдельным
// системным alert() и не оставалась рядом с полем.
function formatWhatsAppPreview(value) {
    const normalized = normalizeWhatsappPhone(value);
    const georgian = /^\+995(\d{3})(\d{3})(\d{3})$/.exec(normalized);
    if (georgian) return '+995 ' + georgian[1] + ' ' + georgian[2] + ' ' + georgian[3];
    return normalized;
}

function syncLeadWhatsAppFeedback(input) {
    const feedback = document.getElementById('leadWhatsappFeedback');
    if (!input || !feedback) return;
    if (input.hidden) {
        if (feedback.dataset.state !== 'error') {
            feedback.textContent = '';
            feedback.dataset.state = 'idle';
        }
        return;
    }
    const raw = input.value.trim();
    if (raw && isValidWhatsAppContact(raw)) {
        feedback.dataset.state = 'ok';
        feedback.textContent = t('leadWhatsappRecognized') + formatWhatsAppPreview(raw);
    } else if (feedback.dataset.state !== 'error') {
        feedback.textContent = '';
        feedback.dataset.state = 'idle';
    }
}

function whatsappDigitWord(n) {
    if (currentLang === 'en') return n === 1 ? 'digit' : 'digits';
    if (currentLang === 'ka') return 'ციფრი';
    const ten = n % 10;
    const hundred = n % 100;
    if (ten === 1 && hundred !== 11) return 'цифра';
    if (ten >= 2 && ten <= 4 && !(hundred >= 12 && hundred <= 14)) return 'цифры';
    return 'цифр';
}

// Вариант D: короткая причина вместо общей лекции.
// Местный номер: считаем 9 цифр абонента (ведущий 0 не входит).
// Международный (+ или 00): минимум 9 цифр вместе с кодом страны.
function whatsappValidationMessage(value) {
    const issue = whatsappValidationIssue(value);
    if (!issue) return '';
    const src = String(value || '').trim();
    const rawDigits = src.replace(/\D/g, '');
    let digits = src.replace(/\D/g, '');
    const international = src.startsWith('+') || digits.startsWith('00');
    if (digits.indexOf('00') === 0) digits = digits.slice(2);

    if (issue === 'repeated') {
        // «000000000» тоже начинается с 00, но это не международный код:
        // для числа из одних нулей без плюса показываем местную подсказку.
        const foreignLooking = src.startsWith('+')
            || (rawDigits.startsWith('00') && !whatsappIsRepeated(rawDigits));
        return t(foreignLooking ? 'leadWhatsappRepeatedIntl' : 'leadWhatsappRepeated');
    }
    if (issue === 'country_code') return t('leadWhatsappCountryCode');

    let key;
    let left;
    if (issue === 'incomplete_995') {
        left = Math.max(0, 12 - digits.length);
        key = 'leadWhatsappLeft995';
    } else if (issue === 'incomplete_intl') {
        left = Math.max(0, 9 - digits.length);
        key = 'leadWhatsappLeftIntl';
    } else if (issue === 'incomplete_local') {
        const national = digits.startsWith('0') ? digits.slice(1) : digits;
        left = Math.max(0, 9 - national.length);
        key = 'leadWhatsappLeft';
    } else {
        return t('heroContactInvalid');
    }
    if (left <= 0) return t('heroContactInvalid');

    let message = t(key)
        .replace('{n}', String(left))
        .replace('{word}', whatsappDigitWord(left));
    if (currentLang === 'ru' && left === 1) {
        message = message.replace(/^Осталось /, 'Осталась ');
    }
    return message;
}

function showLeadWhatsAppError(input) {
    const feedback = document.getElementById('leadWhatsappFeedback');
    if (!input || !feedback) return;
    input.classList.add('is-whatsapp-invalid');
    input.setAttribute('aria-invalid', 'true');
    feedback.dataset.state = 'error';
    feedback.textContent = whatsappValidationMessage(input.value);
}

function clearLeadWhatsAppError(input) {
    if (!input) return;
    input.classList.remove('is-whatsapp-invalid');
    input.removeAttribute('aria-invalid');
    const feedback = document.getElementById('leadWhatsappFeedback');
    if (feedback && feedback.dataset.state === 'error') {
        feedback.textContent = '';
        feedback.dataset.state = 'idle';
    }
}

function validateLeadForm(e) {
    const form          = e.target;
    const nameInput     = form.querySelector('input[name="name"]');
    const phoneInput    = document.getElementById('leadPhone');
    const telegramInput = form.querySelector('input[name="telegram"]');
    const whatsappInput = form.querySelector('input[name="whatsapp"]');

    const telegramValue = telegramInput ? telegramInput.value.trim() : '';
    const whatsappValue = whatsappInput ? whatsappInput.value.trim() : '';
    const channelInput = form.querySelector('input[name="contact_channel"]:checked');
    const activeChannel = channelInput ? channelInput.value : '';
    const activeWhatsappValue = (!activeChannel || activeChannel === 'whatsapp') ? whatsappValue : '';
    const activeTelegramValue = (!activeChannel || activeChannel === 'telegram') ? telegramValue : '';

    // Имя буквами: цифры в этом поле — либо опечатка, либо спам-бот.
    if (nameInput && !nameInput.disabled && !validateName(nameInput)) return false;

    // Мессенджер обязателен: через него мастер связывается с клиентом.
    // Если поле пустое, просто подсвечиваем красным активное поле ввода —
    // без всплывающего окна. Подсветка снимается при первом вводе.
    if (!activeTelegramValue && !activeWhatsappValue) {
        trackFormReject('contactRequired', 'lead_form');
        markContactFieldMissing(activeChannel === 'telegram' ? telegramInput : whatsappInput);
        return false;
    }

    if (phoneInput && !phoneInput.disabled && !validatePhone(phoneInput)) return false;
    if (activeWhatsappValue && !isValidWhatsAppContact(activeWhatsappValue)) {
        // Не алерт: объяснение остаётся рядом с полем, введённый номер не
        // стирается. Причина отказа в аналитике — прежняя.
        trackFormReject('heroContactInvalid', 'lead_form');
        showLeadWhatsAppError(whatsappInput);
        whatsappInput.focus();
        return false;
    }
    if (activeTelegramValue && !validateTelegram(telegramInput)) return false;

    // Район «Другой» обязан быть уточнён: иначе мастер получает заявку без географии
    // и не может решить, ехать ли. Проверяем здесь, а не только через required —
    // поле создаётся скриптом, и на минимальную длину нужна явная проверка.
    const districtSel = form.querySelector('select[name="district"]');
    const districtOther = form.querySelector('input[name="district_other"]');
    if (districtSel && districtSel.value === 'Other' && districtOther) {
        if (districtOther.value.trim().length < 3) {
            rejectWith('districtOtherRequired');
            districtOther.focus();
            return false;
        }
    }

    // Адрес в описании запрещён: текст уходит мастерам ДО оплаты,
    // и сервер бота такую заявку всё равно отклонит (address_in_text).
    const messageInput = form.querySelector('textarea[name="message"]');
    if (messageInput && containsAddress(messageInput.value)) {
        rejectWith('addressInDescription');
        messageInput.focus();
        return false;
    }

    return true;
}

// ============================================
// 11. ЛИД-ФОРМА МАСТЕРА
// ============================================

// ============================================
// 12. УПРАВЛЕНИЕ МОДАЛЬНЫМИ ОКНАМИ
// ============================================

// ============================================
// 12.1 НОЧНОЙ РЕЖИМ ОКНА БЛАГОДАРНОСТИ
// ============================================

// «Тихие часы» — зеркало config.yaml → quiet_hours у бота (quiet_hours.py).
// В это время бот шлёт заявку мастерам СРАЗУ, но беззвучно, поэтому ночью
// отклик приходит в среднем не за час, а утром. Сайт обязан обещать то же
// самое: иначе клиент ждёт звонка через час, не дожидается и уходит, хотя
// заявка в системе есть и мастер её возьмёт.
//
// ⚠️ ПАРНАЯ ПРАВКА: меняя часы здесь, поменяй их в config.yaml бота
// (секция quiet_hours) — и наоборот. Разъехавшиеся значения не ломают
// ничего явно, но сайт начнёт называть время, которого бот не держит.
const QUIET_HOURS = {
    weekday: { start: '22:00', end: '08:00' },   // Пн–Пт
    weekend: { start: '22:00', end: '09:00' },   // Сб, Вс
};

// Текущие дата и время в поясе Тбилиси.
//
// ⚠️ Считаем именно по Тбилиси, а НЕ по часам устройства: среди клиентов
// много релокантов и туристов с чужим поясом на телефоне, плюс VPN. По
// локальному времени мы показали бы «мы спим» в разгар рабочего дня.
// Intl с timeZone даёт время города независимо от настроек устройства.
function tbilisiNow() {
    try {
        const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Tbilisi',
            hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false,
        }).formatToParts(new Date());
        const get = (type) => (parts.find(p => p.type === type) || {}).value;
        const hour = parseInt(get('hour'), 10);
        const minute = parseInt(get('minute'), 10);
        // weekday приходит как Mon/Tue/…; переводим в номер (Пн=0 … Вс=6)
        const days = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
        const weekday = days[get('weekday')];
        if (isNaN(hour) || isNaN(minute) || weekday === undefined) return null;
        return { minutes: hour * 60 + minute, weekday };
    } catch (e) {
        // Старый браузер без поддержки timeZone в Intl — молча отключаем
        // ночной режим. Показать обычный бейдж лучше, чем сломать окно.
        return null;
    }
}

function _hhmmToMinutes(value) {
    const [h, m] = String(value).split(':').map(Number);
    return h * 60 + m;
}

// Ночной ли сейчас час в Тбилиси. Окно пересекает полночь, поэтому момент
// «тихий», если он либо после вечернего start, либо до утреннего end —
// та же формула, что в quiet_hours.is_quiet у бота.
// Возвращает время начала работы ('08:00') или null, если сейчас день.
function quietHoursReplyTime() {
    const now = tbilisiNow();
    if (!now) return null;
    const block = now.weekday >= 5 ? QUIET_HOURS.weekend : QUIET_HOURS.weekday;
    const start = _hhmmToMinutes(block.start);
    const end   = _hhmmToMinutes(block.end);
    if (now.minutes < end) {
        // Ночь после полуночи: отвечаем утром того же дня.
        return block.end;
    }
    if (now.minutes >= start) {
        // Вечер до полуночи: отвечаем утром СЛЕДУЮЩЕГО дня, а у него может
        // быть другое время конца тишины (будни 08:00 / выходные 09:00).
        const tomorrow = (now.weekday + 1) % 7;
        const next = tomorrow >= 5 ? QUIET_HOURS.weekend : QUIET_HOURS.weekday;
        return next.end;
    }
    return null;
}

// Собирает окно благодарности и возвращает его. Окно создаётся в JS и
// добавляется в <body> один раз за сессию.
//
// ⚠️ Почему не в разметке: #thankYouModal не существует НИ НА ОДНОЙ
// странице нового сайта. Основная форма при этом вызывала openThankYou(),
// _modal() молча не находил элемент — и клиент, отправив заявку, не видел
// никакого подтверждения: форма просто очищалась. Положить окно в разметку
// 129 страниц значит снова развести текст по копиям (так уже разъехался
// бейдж: «15–60» на лендингах против «30–60» на главных). Здесь он один.
function buildThankYouModal() {
    let modal = document.getElementById('thankYouModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'thankYouModal';
    modal.className = 'ty-modal';
    modal.style.display = 'none';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'thankYouTitle');

    modal.innerHTML =
        '<div class="ty-modal__window">' +
            '<button type="button" class="ty-modal__close" aria-label="' +
                t('thanksClose') + '">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
                'stroke-linecap="round" aria-hidden="true">' +
                '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>' +
            '</button>' +
            '<div class="ty-modal__icon">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
                'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
                '<polyline points="20 6 9 17 4 12"/></svg>' +
            '</div>' +
            '<h3 class="ty-modal__title" id="thankYouTitle"></h3>' +
            '<p class="thank-you-text"></p>' +
            '<div class="ty-modal__badge">' +
                '<span class="badge-label"></span>' +
                '<strong class="badge-value"></strong>' +
            '</div>' +
            '<button type="button" class="button button--primary ty-modal__ok"></button>' +
        '</div>';

    document.body.appendChild(modal);

    // Закрытие: крестик, кнопка «Понятно» и клик по затемнению. Клик по
    // самому окну закрывать не должен — проверяем, что цель именно фон.
    modal.querySelector('.ty-modal__close').addEventListener('click', closeThankYou);
    modal.querySelector('.ty-modal__ok').addEventListener('click', closeThankYou);
    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeThankYou();
    });

    return modal;
}

// Заполняет окно благодарности: днём — обычный бейдж, ночью — честное
// «свяжемся утром». Текст берётся из словаря i18n, а не из разметки.
//
// kind: 'lead' — основная форма (задача описана, район выбран),
//       'hero' — быстрая форма первого экрана (есть только WhatsApp),
// у них разный текст: в первом случае «свяжемся», во втором — «напишем
// в WhatsApp», иначе клиент ждёт звонка, а мы пишем в мессенджер.
function applyThankYouBadge(kind) {
    const modal = document.getElementById('thankYouModal');
    if (!modal) return;
    const title = modal.querySelector('.ty-modal__title');
    const label = modal.querySelector('.badge-label');
    const value = modal.querySelector('.badge-value');
    const text  = modal.querySelector('.thank-you-text');
    const ok    = modal.querySelector('.ty-modal__ok');
    if (!label || !value) return;

    if (title) title.textContent = t('thanksTitle');
    if (ok) ok.textContent = t('thanksClose');

    const dayText = kind === 'hero' ? t('thanksTextHero') : t('thanksText');
    const replyTime = quietHoursReplyTime();

    if (!replyTime) {
        label.textContent = t('thanksBadgeLabel');
        value.textContent = t('thanksBadgeValue');
        if (text) text.textContent = dayText;
        return;
    }

    label.textContent = t('thanksBadgeLabelNight');
    value.textContent = t('thanksBadgeValueNight').replace('{time}', replyTime);

    if (text) {
        // У быстрой формы свой ночной текст: у нас от клиента только номер
        // WhatsApp, и общее «свяжемся» заставило бы его ждать звонка.
        // Галочки «срочно» в быстрой форме нет, поэтому ветку срочности
        // она не проходит.
        if (kind === 'hero') {
            text.textContent = t('thanksTextHeroNight').replace('{time}', replyTime);
            return;
        }
        // Для срочной заявки «свяжемся утром» звучит как отказ — там свой текст.
        const urgent = !!(document.getElementById('leadUrgent') &&
                          document.getElementById('leadUrgent').checked);
        text.textContent = urgent
            ? t('thanksTextNightUrgent')
            : t('thanksTextNight').replace('{time}', replyTime);
    }
}

/* Заявку могли отправить из модального окна (его собирает
   buildLeadModal в redesign.js). Окно надо закрыть до показа
   благодарности, иначе она встанет поверх формы.

   ⚠️ Событие, а не прямой вызов: redesign.js грузится ПЕРВЫМ и о
   функциях этого файла ничего не знает, а обратная зависимость
   связала бы два файла намертво. Окна заявки на странице может и
   не быть — тогда событие просто никто не слушает.

   ⚠️ Окно заявки — нативный <dialog>. Событие синхронно вызывает
   его close(), а buildLeadModal сразу снимает свой scroll-lock,
   поэтому благодарность ниже включает блокировку уже с чистого
   состояния. Свой таймер закрытия там больше не используется. */
function openThankYou(kind)    { document.dispatchEvent(new CustomEvent('mastera:lead-sent'));
                                 buildThankYouModal();
                                 applyThankYouBadge(kind);
                                 _modal('thankYouModal',          'flex'); }
function closeThankYou()       { _modal('thankYouModal',          'none'); }

function _modal(id, display) {
    const el = document.getElementById(id);
    if (el) el.style.display = display;
    _toggleBodyScrollLock();
}

// Блокировка прокрутки фона, пока открыта хотя бы одна модалка.
// Фиксируем позицию скролла через position:fixed — иначе на мобильных
// фон всё равно «протаскивается» пальцем под окном.
let _savedScrollY = 0;
function _toggleBodyScrollLock() {
    // ⚠️ Окно заявки здесь НЕ проверяем, хотя раньше оно стояло в
    // списке. Оно блокирует прокрутку само (document.body.style
    // .overflow в buildLeadModal), и два механизма на один фон
    // конфликтуют: этот ставит body в position:fixed, и окно,
    // выросшее выше экрана, становится непрокручиваемым изнутри —
    // до кнопки отправки не добраться.
    const anyOpen = ['thankYouModal', 'masterLeadFormModal', 'masterThankYouModal']
        .some(id => {
            const m = document.getElementById(id);
            return m && m.style.display !== 'none' && m.style.display !== '';
        });
    const body = document.body;
    const locked = body.classList.contains('modal-open');

    if (anyOpen && !locked) {
        _savedScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        body.style.top = `-${_savedScrollY}px`;
        body.classList.add('modal-open');
    } else if (!anyOpen && locked) {
        body.classList.remove('modal-open');
        body.style.top = '';
        window.scrollTo(0, _savedScrollY);
    }
}
// ============================================
// 14. ССЫЛКИ WHATSAPP / TELEGRAM
// ============================================

// Собирает ссылки WhatsApp/Telegram с текстом под услугу, район и город
// страницы. Единственный потребитель — нижняя панель связи нового дизайна
// (buildContactBar в redesign.js). Функция живёт отдельно от неё, потому
// что текст сообщения опирается на скрытое поле service и разбор адреса,
// то есть на ту же логику, что и отправка заявки: держать её рядом
// надёжнее, чем дублировать в redesign.js.
/* Язык страницы для подписей и текста сообщения.
   Обычно его ставит сама страница в window.__FORCE_LANG__, но на
   служебных (/ge/terms/, /en/privacy/ и т.п.) этой переменной
   нет — там оставался русский, и грузинская страница объявляла
   кнопку связи как «Написать в WhatsApp». Запасной источник —
   атрибут lang у <html>: он проставлен везде.
   ⚠️ В разметке грузинский помечен кодом ka, а разделы сайта
   лежат в /ge/ — здесь нужен именно ka, как в таблицах ниже. */
function contactLang() {
    if (window.__FORCE_LANG__) return window.__FORCE_LANG__;
    const html = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (html.startsWith('ka') || html.startsWith('ge')) return 'ka';
    if (html.startsWith('en')) return 'en';
    return 'ru';
}

function buildContactLinks() {
    const isBatumiPage = /\/batumi(?:\/|$)/i.test(window.location.pathname);
    const lang = contactLang();

    // ── Услуга и район лендинга для предзаполненного текста WhatsApp ──
    // Берём из скрытого поля service, а НЕ из URL: на каждом лендинге оно уже
    // заполнено подписью на языке страницы («Сантехника», «Plumbing»,
    // «სანტექნიკა», «Мастер на час — Ваке»), и это ровно то значение, которое
    // уходит в заявке через resolveBotCategory(). Так подпись в WhatsApp
    // гарантированно совпадает с категорией заявки, а переименование slug'ов
    // в адресе текст не ломает.
    //
    // На главных страницах (/ru/, /ru/batumi/) поле ПУСТОЕ — услугу там клиент
    // выбирает сам, поэтому остаётся прежний общий текст по городу.
    const serviceField = document.querySelector('input[name="service"]');
    const serviceValue = serviceField ? (serviceField.value || '').trim() : '';

    // Лендинг района даёт «Мастер на час — Ваке»: делим по тире на услугу и
    // район, чтобы собрать живую фразу вместо сухого перечисления.
    // Тире именно длинное (—), как в разметке лендингов.
    const serviceParts = serviceValue.split('—').map(s => s.trim()).filter(Boolean);
    const svcName = serviceParts[0] || '';
    const svcDistrict = serviceParts[1] || '';

    // Город подписью на языке страницы — для хвоста фразы.
    const cityNames = {
        ru: isBatumiPage ? 'Батуми' : 'Тбилиси',
        en: isBatumiPage ? 'Batumi' : 'Tbilisi',
        ka: isBatumiPage ? 'ბათუმი' : 'თბილისი'
    };

    // Сборщик текста по языку: услуга есть → конкретная фраза, нет → общая.
    // Формы «нужен/нужна» в русском зависят от рода услуги («нужен сантехник»,
    // но «нужна сборка мебели»), поэтому род не угадываем, а строим фразу
    // нейтрально: «Интересует услуга: …» — звучит естественно для любой.
    //
    // ⚠️ Поле service ЛОКАЛИЗОВАНО под язык страницы: на /ru/ там «Сантехника»,
    // на /en/ — «Plumbing», на /ge/ — «სანტექნიკა». Поэтому подставлять его
    // можно ТОЛЬКО в текст того же языка, что и страница. Иначе переключение
    // языка на лету дало бы «I'm interested in: Мастер на час» — английская
    // фраза с русской услугой. Для остальных языков отдаём общий текст:
    // лучше нейтральная фраза целиком, чем смесь двух языков.
    function buildWaText(code) {
        const city = cityNames[code] || cityNames.ru;
        const pageLang = contactLang();
        // Услугу подставляем, только если текст на языке страницы.
        const svcUsable = (code === pageLang) ? svcName : '';
        const svcDistrictUsable = (code === pageLang) ? svcDistrict : '';

        // Главная страница (service пустой) или чужой язык — общий текст.
        if (!svcUsable) {
            return ({
                ru: 'Здравствуйте! Нужен мастер в ' + (isBatumiPage ? 'Батуми' : 'Тбилиси') + '.',
                en: 'Hello! I need a handyman in ' + city + '.',
                ka: 'გამარჯობა! მჭირდება ოსტატი ' + (isBatumiPage ? 'ბათუმში' : 'თბილისში') + '.'
            })[code];
        }

        // Лендинг района: услуга + район + город.
        if (svcDistrictUsable) {
            return ({
                ru: 'Здравствуйте! Интересует услуга: ' + svcUsable + ', район ' + svcDistrictUsable + ' (' + city + ').',
                en: 'Hello! I\'m interested in: ' + svcUsable + ', ' + svcDistrictUsable + ' district (' + city + ').',
                ka: 'გამარჯობა! მაინტერესებს: ' + svcUsable + ', ' + svcDistrictUsable + ' (' + city + ').'
            })[code];
        }

        // Лендинг услуги без района: услуга + город.
        return ({
            ru: 'Здравствуйте! Интересует услуга: ' + svcUsable + ' (' + city + ').',
            en: 'Hello! I\'m interested in: ' + svcUsable + ' (' + city + ').',
            ka: 'გამარჯობა! მაინტერესებს: ' + svcUsable + ' (' + city + ').'
        })[code];
    }

    // Предзаполненный текст для WhatsApp по языку страницы.
    const waTexts = {
        ru: encodeURIComponent(buildWaText('ru')),
        ka: encodeURIComponent(buildWaText('ka')),
        en: encodeURIComponent(buildWaText('en'))
    };
    const waHref = 'https://wa.me/995557645196?text=' + (waTexts[lang] || waTexts.ru);

    // ⚠️ Кнопка «Написать в Telegram» ведёт в ЛИЧНЫЙ ЧАТ, а не в бота:
    // посетитель, который жмёт «написать», хочет живого собеседника, а
    // попадал в меню бота и уходил. На бота ведёт отдельная ссылка в
    // подвале — она так и называется, «Telegram-бот».
    //
    // Параметра ?start= здесь нет намеренно: это обычный аккаунт, а не
    // бот, и Telegram такой аргумент просто игнорирует. Язык в ссылке
    // тоже не нужен — отвечает человек.
    const tgHref = TELEGRAM_CHAT_URL;

    // Подписи (доступность/тултипы) по языку.
    const labels = ({
        ru: { open: 'Связаться с нами', wa: 'Написать в WhatsApp', tg: 'Написать в Telegram' },
        en: { open: 'Contact us',       wa: 'Message on WhatsApp', tg: 'Message on Telegram' },
        ka: { open: 'დაგვიკავშირდით',   wa: 'მოგვწერეთ WhatsApp-ში', tg: 'მოგვწერეთ Telegram-ში' }
    })[lang] || { open: 'Связаться с нами', wa: 'WhatsApp', tg: 'Telegram' };

    return { waHref: waHref, tgHref: tgHref, labels: labels, lang: lang };
}

// ============================================================
// СЛОЙ МАСТЕРОВ (/masters/) — легаси, страница осталась от
// старого сайта. Анкета, модалки, онлайн-счётчик и FAQ-аккордеон
// нужны только на ней; на остальных страницах init-функции сами
// выходят по отсутствию DOM-элементов.
// ============================================================

const BOT_MASTER_URL = 'https://bot.mastera.ge/site/new-master';
const SPECIALTY_OTHER_VALUE = { ru: 'Другое', en: 'Other', ka: 'სხვა' };
const MASTER_BOT_DEEPLINK = 'https://t.me/mastera_tbilisi_bot?start=master';

let masterLeadCode = '';
function generateMasterLeadCode() {
    try {
        const bytes = new Uint8Array(12);
        crypto.getRandomValues(bytes);
        return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) {
        return (Date.now().toString(16) + Math.random().toString(16).slice(2)).slice(0, 24);
    }
}

function masterCityFromDistrict(slug) {
    if (!slug || slug === 'All') return '';
    if (slug === 'AllTB') return 'Тбилиси';
    if (slug === 'AllBA') return 'Батуми';
    var found = CITIES.find(function (c) {
        return c.districts.some(function (d) { return d.slug === slug; });
    });
    return found ? found.value : '';
}

function masterDistrictForBot(slug) {
    if (!slug) return 'Все районы';
    if (slug === 'All' || slug === 'AllTB' || slug === 'AllBA') return 'Все районы';
    return BOT_DISTRICT_MAP[slug] || slug;
}

// Каскад «город → район» в анкете мастера.
//
// ⚠️ Клиентский buildDistrictSelect() здесь НЕ годится: он берёт
// районы по городу СТРАНИЦЫ (clientDistrictsForPage), а у
// /<lang>/masters/ города в адресе нет — список всегда сводился бы
// к Тбилиси, и мастер из Батуми не нашёл бы своего района. Поэтому
// у анкеты свой селект города, и районы перестраиваются под него.
//
// Специальность «Другое» уточняется текстом: без уточнения в бот
// уходит бесполезное «Другое», и админ не понимает, кого завёл.
function initMasterFormSelects() {
    const form = document.getElementById('masterLeadForm');
    if (!form) return;

    const lang = ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru';
    const citySel = form.querySelector('select[name="city"]');
    const districtSel = form.querySelector('select[name="district"]');

    // Опция с data-* переводами: при смене языка setLanguage
    // переведёт её сам, пересобирать список не нужно.
    const makeOption = (value, labels) => {
        const opt = document.createElement('option');
        opt.value = value;
        opt.setAttribute('data-ru', labels.ru);
        opt.setAttribute('data-en', labels.en);
        opt.setAttribute('data-ka', labels.ka);
        opt.textContent = labels[lang] || labels.ru;
        return opt;
    };

    // --- Города ---
    if (citySel) {
        const cityPlaceholder = citySel.querySelector('option[value=""]');
        citySel.innerHTML = '';
        if (cityPlaceholder) citySel.appendChild(cityPlaceholder);
        CITIES.forEach(function (c) {
            citySel.appendChild(makeOption(c.value, { ru: c.ru, en: c.en, ka: c.ka }));
        });
    }

    // --- Районы выбранного города ---
    // Плейсхолдер и служебную опцию «Все районы» переносим из
    // разметки: подписи у анкеты свои, а All означает, что мастер
    // готов ехать по всему городу.
    //
    // ⚠️ hadAll и плейсхолдер снимаются ОДИН раз, до первой
    // перестройки. Если читать их внутри fillDistricts, то первый
    // же вызов очистит список, второй увидит пустой селект — и
    // «Все районы» исчезнут навсегда при первой смене города.
    const districtPlaceholder = districtSel
        ? districtSel.querySelector('option[value=""]')
        : null;
    const districtHadAll = !!(districtSel &&
        districtSel.querySelector('option[value="All"]'));

    function fillDistricts() {
        if (!districtSel) return;
        const placeholder = districtPlaceholder;
        const hadAll = districtHadAll;
        const city = CITIES.find(function (c) {
            return c.value === (citySel ? citySel.value : '');
        });

        districtSel.innerHTML = '';
        if (placeholder) districtSel.appendChild(placeholder);

        // Город не выбран — списка районов нет: слуги двух городов
        // вперемешку уже приводили к заявкам в чужом городе.
        if (!city) {
            districtSel.value = '';
            return;
        }

        city.districts.forEach(function (d) {
            districtSel.appendChild(makeOption(d.slug, {
                ru: districtLabel(d, 'ru', false),
                en: districtLabel(d, 'en', false),
                ka: districtLabel(d, 'ka', false)
            }));
        });
        if (hadAll) districtSel.appendChild(makeOption('All', DISTRICT_SPECIAL.All));
        districtSel.value = '';
    }

    if (citySel) citySel.addEventListener('change', fillDistricts);
    fillDistricts();

    // --- Уточнение специальности «Другое» ---
    const specialtySel = form.querySelector('select[name="specialty"]');
    const otherInput = form.querySelector('input[name="specialty_other"]');
    if (specialtySel && otherInput) {
        const otherValue = SPECIALTY_OTHER_VALUE[lang] || SPECIALTY_OTHER_VALUE.ru;
        const syncOther = function () {
            const on = specialtySel.value === otherValue;
            // Скрытое поле обязательным быть не может — форма не
            // отправилась бы, а браузер не смог бы показать, где
            // ошибка. Поэтому required снимается вместе с показом.
            otherInput.closest('.m-form__field').hidden = !on;
            otherInput.required = on;
            if (!on) otherInput.value = '';
        };
        specialtySel.addEventListener('change', syncOther);
        syncOther();
    }
}

async function sendMasterLeadToBot(formData) {
    const get = (k) => (formData.get(k) || '').toString().trim();

    const lang = ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru';
    const otherValue = SPECIALTY_OTHER_VALUE[lang] || SPECIALTY_OTHER_VALUE.ru;
    const specialtyOther = get('specialty_other');
    let specialty = get('specialty');
    if (specialty === otherValue && specialtyOther) {
        specialty = specialtyOther;
    }
    const experience = get('experience');

    const payload = {
        name:      get('name'),
        phone:     normalizeGeorgianPhone(get('phone')),
        telegram:  get('telegram'),
        whatsapp:  normalizeWhatsappPhone(get('whatsapp')),
        specialty: experience ? specialty + ' (опыт: ' + experience + ' лет)' : specialty,
        city:      get('city') || masterCityFromDistrict(get('district')),
        district:  masterDistrictForBot(get('district')),
        message:   get('about'),
        specialty_raw: specialty,
        experience:    experience,
        code:          masterLeadCode,
        honeypot:      get('_gotcha'),
        lang:         lang
    };

    return await postBotJson(BOT_MASTER_URL, payload);
}

function masterFinishDeeplink() {
    if (masterLeadCode) {
        return MASTER_BOT_DEEPLINK.replace(/\?start=.*$/, '') + '?start=m_' + masterLeadCode;
    }
    return MASTER_BOT_DEEPLINK;
}

function ensureMasterTelegramButton() {
    const modal = document.getElementById('masterThankYouModal');
    if (!modal) return;
    const content = modal.querySelector('.thank-you-content');
    if (!content) return;
    let link = content.querySelector('.master-tg-finish-btn');
    if (!link) {
        link = document.createElement('a');
        link.className = 'master-tg-finish-btn';
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = t('masterFinishTelegram');
        const okBtn = content.querySelector('.thank-you-btn');
        if (okBtn) content.insertBefore(link, okBtn);
        else content.appendChild(link);
    }
    link.href = masterFinishDeeplink();
}

function initOnlineCounter() {
    const counterElement = document.querySelector('.online-count');
    if (!counterElement) return;

    const minCount = 3;
    const maxCount = 16;
    const baseVal = parseInt(counterElement.dataset.base, 10);
    const initialCount = !isNaN(baseVal) ? baseVal : Math.floor(Math.random() * 8) + 1;
    counterElement.textContent = initialCount;
    let currentCount = initialCount;

    function updateCounter() {
        const change = Math.floor(Math.random() * 7) - 3;
        let targetCount = Math.max(minCount, Math.min(maxCount, currentCount + change));
        counterElement.classList.add('updating');
        setTimeout(() => {
            counterElement.textContent = targetCount;
            counterElement.classList.remove('updating');
            currentCount = targetCount;
        }, 150);
    }

    function scheduleNextUpdate() {
        const delay = Math.random() * 8000 + 12000;
        setTimeout(() => { updateCounter(); scheduleNextUpdate(); }, delay);
    }

    setTimeout(scheduleNextUpdate, 5000);
}

function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        question.addEventListener('click', () => {
            faqItems.forEach(other => {
                if (other !== item) other.classList.remove('active');
            });
            item.classList.toggle('active');
        });
    });
}

function initMasterLeadFormTracking() {
    const masterLeadForm = document.getElementById('masterLeadForm');
    if (!masterLeadForm) return;

    let isSubmitting = false;
    let pendingMasterLeadCode = null;

    ensureMasterTelegramButton();

    masterLeadForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (isSubmitting) return;
        if (!validateMasterLeadForm(e)) return;

        isSubmitting = true;
        const submitBtn = masterLeadForm.querySelector('button[type="submit"]');
        const submitLabel = submitBtn ? submitBtn.textContent : null;
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = t('submitSending');
        }

        const formData = new FormData(masterLeadForm);

        if (!pendingMasterLeadCode) pendingMasterLeadCode = generateMasterLeadCode();
        masterLeadCode = pendingMasterLeadCode;

        try {
            await sendMasterLeadToBot(formData);

            fetch('https://formspree.io/f/mykdoebj', {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            }).catch((err) => console.error('Formspree (дубль анкеты):', err));

            if (typeof gtag === 'function') {
                gtag('event', 'generate_lead_master', {
                    form_name: 'master_lead_form',
                    form_location: 'Регистрация мастера',
                    user_type: 'master',
                    value: 0,
                    currency: 'USD'
                });
            }

            closeMasterLeadForm();
            ensureMasterTelegramButton();
            openMasterThankYou();
            masterLeadForm.reset();
            pendingMasterLeadCode = null;

        } catch (error) {
            console.error('Master form error:', error);
            // Сигнал в канал мониторинга: botError — бот отказал (заявка
            // на почте есть), без него — сеть или сервер, клиент потерян.
            reportFormError(
                (error && error.botError) ? 'bot_rejected' : 'send_failed',
                (error && (error.botError || error.message)) || 'unknown',
                masterLeadForm
            );
            alert(t('submitError'));
            isSubmitting = false;
        } finally {
            if (submitBtn) {
                submitBtn.textContent = submitLabel;
                const consent = document.getElementById('masterLeadConsent');
                submitBtn.disabled = !!(consent && !consent.checked);
            }
        }
    });

    const masterLeadConsent   = document.getElementById('masterLeadConsent');
    const masterLeadSubmitBtn = document.getElementById('masterLeadSubmitBtn');
    if (masterLeadConsent && masterLeadSubmitBtn) {
        masterLeadSubmitBtn.disabled = !masterLeadConsent.checked;
        masterLeadConsent.addEventListener('change', function () {
            masterLeadSubmitBtn.disabled = !this.checked;
        });
    }
}

function validateMasterLeadForm(e) {
    const form          = e.target;
    const nameInput     = form.querySelector('input[name="name"]');
    const phoneInput    = document.getElementById('masterLeadPhone');
    const telegramInput = form.querySelector('input[name="telegram"]');

    const telegramValue = telegramInput ? telegramInput.value.trim() : '';

    if (!validateName(nameInput)) return false;

    if (!telegramValue) {
        rejectWith('telegramRequiredMaster');
        if (telegramInput) telegramInput.focus();
        return false;
    }

    if (!validatePhone(phoneInput)) return false;
    if (!validateTelegram(telegramInput)) return false;

    const specialtySel = form.querySelector('select[name="specialty"]');
    const otherInput   = form.querySelector('input[name="specialty_other"]');
    if (specialtySel && otherInput) {
        const lang = ['ru', 'en', 'ka'].includes(currentLang) ? currentLang : 'ru';
        const otherValue = SPECIALTY_OTHER_VALUE[lang] || SPECIALTY_OTHER_VALUE.ru;
        if (specialtySel.value === otherValue && !otherInput.value.trim()) {
            rejectWith('specialtyOtherRequired');
            otherInput.focus();
            return false;
        }
    }

    return true;
}

function openMasterThankYou()  { _modal('masterThankYouModal', 'flex'); }
function closeMasterThankYou() { _modal('masterThankYouModal', 'none'); }
function openMasterLeadForm()  { _modal('masterLeadFormModal', 'flex'); }
function closeMasterLeadForm() { _modal('masterLeadFormModal', 'none'); }


// ============================================
// ОТЛОЖЕННЫЕ ВЫЗОВЫ — только в самом конце файла
// ============================================
/* ⚠️ Стоит здесь, а НЕ рядом с обработчиком DOMContentLoaded выше.
   Тег <script> подключён с defer: к моменту разбора документ часто
   уже 'complete', и ветка с немедленным вызовом срабатывает сразу,
   на той же строке. Наверху файла const A11Y_FIELD_LABELS и
   NAME_PATTERN_ATTR ещё не инициализированы (временная мёртвая
   зона), и вызов падал с «Cannot access ... before initialization»,
   унося с собой подписи полей и маску имени. Здесь, после всех
   объявлений, этого не происходит. */
if (document.readyState === 'complete') {
    applyFieldLabels();
} else {
    window.addEventListener('load', applyFieldLabels, { once: true });
}

/* ========================================================================
   Отслеживание кликов по контактам (GA4 → конверсии Google Ads)
   ------------------------------------------------------------------------
   Зачем: до этого в GA4 уходили только отправки форм (generate_lead_client
   и generate_lead_master). Клиент, который вместо формы нажал «позвонить»
   или ушёл в Telegram-бота, в статистике не появлялся вообще — конверсии
   в Google Ads висели пустыми, а умные стратегии ставок учиться было не на чем.

   Почему делегирование на document, а не обработчики на каждой кнопке:
   контактные ссылки раскиданы по 160 страницам (шапка, подвал, блоки CTA),
   часть из них без классов, а часть появляется динамически (кнопка Telegram
   после регистрации мастера). Один слушатель по href ловит все случаи сразу
   и не требует править разметку.

   Почему capture + passive: клик по ссылке уводит со страницы, и обычный
   слушатель на всплытии может не успеть отработать. Фаза перехвата
   срабатывает раньше любых обработчиков, которые гасят событие.
   ===================================================================== */
(function () {
    'use strict';

    // Повторные клики по одной и той же ссылке за короткий промежуток —
    // это нетерпение пользователя, а не отдельные заявки. Ключ дедупликации —
    // сам href: иначе клик по телефону в шапке глушил бы клик по Telegram
    // в подвале, сделанный через секунду, и заявка терялась бы.
    var DEDUP_MS = 1500;
    var lastHit = Object.create(null);

    function alreadyCounted(key) {
        var now = Date.now();
        if (lastHit[key] && now - lastHit[key] < DEDUP_MS) return true;
        lastHit[key] = now;
        return false;
    }

    // Страница вида /ru/tbilisi/elektrik-tbilisi/ → язык, город и услуга.
    // Нужно, чтобы в GA4 было видно, какие именно лендинги дают заявки:
    // по этим срезам потом отключают неокупаемые группы объявлений.
    function pageContext() {
        var parts = location.pathname.split('/').filter(Boolean);
        return {
            page_lang: parts[0] || 'ru',
            page_city: parts[1] || 'index',
            page_service: parts[2] || 'landing'
        };
    }

    function send(eventName, params) {
        if (typeof gtag !== 'function') return;
        var ctx = pageContext();
        for (var k in ctx) params[k] = ctx[k];
        gtag('event', eventName, params);
    }

    // Кто нажал — определяет СТРАНИЦА, а не ссылка.
    // Телеграм-чат t.me/job_kot один на всех: туда пишут и мастера, и
    // заказчики, а кто именно — видно по тому, откуда пришли. Мастерам
    // отведён раздел /<lang>/masters/, всё остальное — клиентское.
    // ⚠️ Раньше здесь стояла проверка самой ссылки (`job_kot` → мастер),
    // и клик по кнопке Telegram в нижней панели на клиентской странице
    // уходил как generate_lead_master с value 0. В конверсии Google Ads
    // такие клики не попадают вовсе — обращения клиентов с мобильных,
    // а это основной трафик, были не видны рекламе.
    function isMasterPage() {
        return /\/masters(?:\/|$)/i.test(location.pathname);
    }

    // Один клик по контакту = одно детальное событие своего канала
    // (lead_phone / lead_whatsapp / lead_telegram). Общий generate_lead_client
    // здесь не отправляем: раньше он дублировал действие и завышал число
    // ключевых событий/конверсий. Сводку по каналам можно получить в GA4
    // фильтром по этим трём именам событий.
    function sendLead(detailName, params) {
        send(detailName, params);
    }

    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;

        var href = link.getAttribute('href') || '';
        // Клик из окна ухода ловит этот же delegated-обработчик. Его
        // собственный обработчик больше не шлёт gtag, а лишь закрывает окно.
        var isExitOffer = !!(link.closest && link.closest('.exit-offer'));

        // --- Телефон -----------------------------------------------------
        if (href.indexOf('tel:') === 0) {
            if (alreadyCounted(href)) return;
            // В разделе мастеров по номеру звонит соискатель, а не заказчик.
            if (isMasterPage()) {
                send('generate_lead_master', {
                    form_name: 'phone_click',
                    form_location: 'master_page_phone',
                    user_type: 'master',
                    contact_method: 'phone',
                    value: 0,
                    currency: 'USD'
                });
                return;
            }
            // value: 1 — клик по номеру самый дешёвый сигнал: человек мог
            // набрать и не дозвониться. Ads сравнивает каналы по value,
            // поэтому ставим ниже мессенджера и формы.
            sendLead('lead_phone', {
                form_name: 'phone_click',
                form_location: link.className || 'phone_link',
                user_type: 'client',
                contact_method: 'phone',
                value: 1,
                currency: 'USD'
            });
            return;
        }

        // --- WhatsApp ----------------------------------------------------
        // Ссылка живёт в нижней панели `.contact-bar` (мобильные): её строит
        // JS из buildContactLinks(), в HTML страниц её нет — искать кнопку
        // поиском по разметке бесполезно.
        if (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp.com') !== -1) {
            if (alreadyCounted(href)) return;
            // В разделе мастеров пишет соискатель, а не заказчик.
            if (isMasterPage()) {
                send('generate_lead_master', {
                    form_name: 'whatsapp_click',
                    form_location: 'master_page_whatsapp',
                    user_type: 'master',
                    contact_method: 'whatsapp',
                    value: 0,
                    currency: 'USD'
                });
                return;
            }
            // value: 2 — переход в мессенджер надёжнее звонка: диалог
            // остаётся, человек напишет и позже.
            sendLead('lead_whatsapp', {
                form_name: 'whatsapp_click',
                form_location: isExitOffer ? 'Окно при уходе' : (link.className || 'whatsapp_link'),
                user_type: 'client',
                contact_method: 'whatsapp',
                value: isExitOffer ? 3 : 2,
                currency: 'USD'
            });
            return;
        }

        // --- Telegram ----------------------------------------------------
        if (href.indexOf('t.me/') !== -1) {
            var isSupport = href.indexOf('masterasupport') !== -1;

            if (alreadyCounted(href)) return;

            // Раздел мастеров — отклик на вакансию, не платный лид:
            // value 0, в конверсии Google Ads не идёт.
            if (isMasterPage()) {
                send('generate_lead_master', {
                    form_name: 'telegram_click',
                    form_location: 'master_vacancy_link',
                    user_type: 'master',
                    contact_method: 'telegram',
                    value: 0,
                    currency: 'USD'
                });
            } else if (isSupport) {
                // Поддержка — не заявка: ценность 0, чтобы не искажать
                // стоимость конверсии, но событие нужно для аналитики.
                send('contact_support', {
                    form_name: 'telegram_support',
                    contact_method: 'telegram',
                    value: 0,
                    currency: 'USD'
                });
            } else {
                // value: 2 — как у WhatsApp: мессенджер, диалог не теряется.
                sendLead('lead_telegram', {
                    form_name: 'telegram_click',
                    form_location: isExitOffer ? 'Окно при уходе' : (link.className || 'telegram_bot_link'),
                    user_type: 'client',
                    contact_method: 'telegram',
                    value: isExitOffer ? 3 : 2,
                    currency: 'USD'
                });
            }
        }
    }, { capture: true, passive: true });
})();

// ============================================================
// ОКНО ПРИ УХОДЕ СО СТРАНИЦЫ (exit intent)
// ============================================================
//
// Курсор пошёл к верхней кромке окна — человек целится в крестик
// вкладки или в адресную строку. Показываем последнее предложение
// связаться. Приём подсмотрен на peretyazhka-aurora.ru, но наполнение
// другое, и вот почему.
//
// ❌ Скидки и таймера обратного отсчёта здесь НЕТ. У Авроры перетяжка
//    дивана стоит тысячи рублей, и 5% — ощутимая сумма. У нас
//    минимальный выезд 70 ₾, пять процентов от него 3,5 ₾: предлагать
//    такое несерьёзно. Искусственная спешка «успейте за 10 минут»
//    в ситуации «течёт труба» раздражает, а не подталкивает.
//
// ✅ Вместо формы — две кнопки мессенджеров. GA4 за 21.11–06.12,
//    140 ключевых событий: WhatsApp 56 (42%), Telegram 37 (28%),
//    форма 21 (16%), телефон 17 (13%). Через кнопки приходит 70%
//    обращений, через форму 20% — просить заполнять поля там, где
//    люди жмут кнопки, значит терять их.
//
// Ссылки берём у buildContactLinks(): там уже собран предзаполненный
// текст WhatsApp с услугой, районом и городом страницы, и учтён язык.
// Дублировать эту логику нельзя — разойдётся при первой же правке.
//
// ⚠️ На мобильных окно не показывается: нет курсора — нет mouseout.
//    Это ограничение самого приёма. Трафик там ловят кнопки на
//    странице, они никуда не делись.
//
// Показываем ОДИН раз за сессию (sessionStorage). Повторное окно у
// того, кто его уже закрыл, — худшее, что можно сделать с человеком,
// который и так собрался уходить.
function initExitOffer() {
    // Окно не рисуем в разметке 49 страниц: один и тот же HTML, вставленный
    // 147 раз (ru/en/ge), пришлось бы править в 147 местах. Собираем из JS.
    if (document.querySelector('.exit-offer')) return;

    // Не мешаем тем, кто уже оставил заявку: после отправки формы
    // событие mastera:lead-sent ставит тот же флаг (см. ниже).
    let shown = false;
    try {
        shown = sessionStorage.getItem('exitOfferShown') === 'true';
    } catch (e) {
        // Приватный режим: sessionStorage недоступен. Показываем окно один
        // раз за загрузку страницы — флаг останется в переменной.
        shown = false;
    }

    const links = buildContactLinks();
    const lang  = links.lang;

    const texts = ({
        ru: {
            title: 'Ответим в течение часа в рабочее время',
            text:  'Опишите задачу в мессенджере: подберём мастера, назовём цену до начала работ. Оплата после выполнения.',
            note:  'Подбор мастера бесплатный',
            close: 'Закрыть'
        },
        en: {
            title: 'We reply within an hour during working hours',
            text:  'Describe your task in a messenger: we will find a master and name the price before the work starts. You pay after the job is done.',
            note:  'Finding a master is free',
            close: 'Close'
        },
        ka: {
            title: 'ვუპასუხებთ ერთ საათში სამუშაო დროს',
            text:  'აღწერეთ ამოცანა მესენჯერში: შევარჩევთ ხელოსანს და ფასს სამუშაოს დაწყებამდე გეტყვით. გადახდა სამუშაოს შესრულების შემდეგ.',
            note:  'ხელოსნის შერჩევა უფასოა',
            close: 'დახურვა'
        }
    })[lang] || null;
    if (!texts) return;

    const box = document.createElement('div');
    box.className = 'exit-offer';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', texts.title);
    box.innerHTML =
        '<div class="exit-offer__box">' +
            '<button type="button" class="exit-offer__close" aria-label="' + texts.close + '">&times;</button>' +
            '<h2 class="exit-offer__title">' + texts.title + '</h2>' +
            '<p class="exit-offer__text">' + texts.text + '</p>' +
            '<div class="exit-offer__actions">' +
                '<a class="exit-offer__btn exit-offer__btn--whatsapp" href="' + links.waHref + '" target="_blank" rel="noopener" data-exit-offer="whatsapp">' +
                    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5 0-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.5.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.3c1.4.8 3 1.2 4.7 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.3-2.8-1.3-4.4 0-4.5 3.7-8.2 8.2-8.2s8.2 3.7 8.2 8.2-3.6 8.3-8 8.3z"/></svg>' +
                    links.labels.wa +
                '</a>' +
                '<a class="exit-offer__btn exit-offer__btn--telegram" href="' + links.tgHref + '" target="_blank" rel="noopener" data-exit-offer="telegram">' +
                    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.7 19c-.2 1.1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.4-.1-.6-.6-.2L6.3 12.7l-4.8-1.5c-1-.3-1.1-1 .2-1.5l18.8-7.2c.9-.3 1.6.2 1.4 1.8z"/></svg>' +
                    links.labels.tg +
                '</a>' +
            '</div>' +
            '<p class="exit-offer__note">' + texts.note + '</p>' +
        '</div>';

    document.body.appendChild(box);

    const markShown = () => {
        shown = true;
        try { sessionStorage.setItem('exitOfferShown', 'true'); } catch (e) { /* приватный режим */ }
    };

    const close = () => {
        box.classList.remove('is-open');
        document.body.style.overflow = '';
    };

    const open = () => {
        if (shown) return;
        // Не всплываем поверх уже открытого диалога (заявка, выбор
        // города) или благодарности. Иначе окно ухода перекрывало бы
        // форму и его собственное body.style.overflow спорило бы с
        // общим scroll-lock. Пока окно закрыто — этот выход ничего
        // не помечает, поэтому после закрытия формы уход сработает.
        if (document.querySelector('dialog[open]') ||
            document.body.classList.contains('modal-open')) return;
        markShown();
        box.classList.add('is-open');
        // Фон не прокручиваем: иначе страница уезжает под модалкой и человек
        // теряет место, на котором остановился.
        document.body.style.overflow = 'hidden';
        if (typeof gtag === 'function') {
            gtag('event', 'exit_offer_shown', { form_location: 'Окно при уходе' });
        }
    };

    // mouseout на документе: relatedTarget пуст, когда курсор покинул окно
    // браузера, а не перешёл на другой элемент внутри страницы. Без этой
    // проверки окно всплывало бы при наведении на любую ссылку в шапке.
    // Ловим не любой уход курсора вверх, а движение к ПРАВОМУ ВЕРХНЕМУ углу:
    // там крестик закрытия окна и крестик активной вкладки. Человек, который
    // тянется к закладкам, к адресной строке или к кнопке «назад», уходить
    // не собирался — показывать ему окно значит мешать без повода.
    //
    // Ширина зоны: правая треть экрана, но не меньше 260px. Крестик вкладки
    // стоит не у самого края — он уезжает влево тем дальше, чем больше вкладок
    // открыто, поэтому привязка к последним 60–80 пикселям ловила бы только
    // закрытие всего окна, а не вкладки.
    const EXIT_TOP = 20;
    document.addEventListener('mouseout', (e) => {
        if (e.clientY > EXIT_TOP) return;
        // relatedTarget пуст, только когда курсор покинул окно браузера.
        // Иначе это переход между элементами внутри страницы.
        if (e.relatedTarget || e.toElement) return;
        const zone = Math.max(260, window.innerWidth / 3);
        if (e.clientX < window.innerWidth - zone) return;
        open();
    });

    box.querySelector('.exit-offer__close').addEventListener('click', close);
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && box.classList.contains('is-open')) close();
    });

    // Клик по кнопке уже считает общий delegated-обработчик выше: теперь
    // одно действие = одно детальное событие. Здесь его не дублируем,
    // только закрываем окно после перехода по ссылке.
    box.querySelectorAll('[data-exit-offer]').forEach((a) => {
        a.addEventListener('click', close);
    });

    // Заявку уже оставили — больше не предлагаем.
    document.addEventListener('mastera:lead-sent', markShown);
}
