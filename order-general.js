(function () {
  'use strict';
  var form = document.getElementById('leadWizard');
  var steps = Array.prototype.slice.call(form.querySelectorAll('.wizard-step'));
  var total = steps.length;
  var step = 1;
  var sending = false;
  var errBox = document.getElementById('wizardError');
  var nextBtn = document.getElementById('nextBtn');
  var nextLabel = document.getElementById('nextLabel');
  var backBtn = document.getElementById('backBtn');
  var restartBtn = document.getElementById('restartBtn');
  var success = document.getElementById('wizardSuccess');
  var card = document.querySelector('.order-card');
  var contactInput = document.getElementById('contactInput');
  var contactLabel = document.getElementById('contactLabel');
  var contactDrafts = { whatsapp: '+', telegram: '' };
  var activeContactChannel = '';
  var autoAdvanceTimer = null;
  var wizardPhotos = [];
  var photoBusy = false;
  var photoGeneration = 0;
  var MAX_WIZARD_PHOTOS = 3;
  var MAX_WIZARD_PHOTO_BYTES = 10 * 1024 * 1024;
  var photoInput = document.getElementById('wizardPhotoInput');
  var photoBtn = document.getElementById('wizardPhotoBtn');
  var photoPreviews = document.getElementById('wizardPhotoPreviews');
  var urgentInput = document.getElementById('urgentOrder');
  var districtSelect = document.getElementById('district');
  var districtOtherField = document.getElementById('districtOtherField');
  var districtOtherInput = document.getElementById('districtOther');
  var localPreview = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  var formCity = document.body.getAttribute('data-order-city') || 'Тбилиси';
  var formCitySlug = formCity === 'Батуми' ? 'batumi' : 'tbilisi';
  var BOT_URL = 'https://bot.mastera.ge/site/new-request';

  var SERVICES = {
    handyman: { title: 'Мастер на час', category: 'Мастер на час' },
    plumber: { title: 'Сантехник', category: 'Сантехника' },
    electrician: { title: 'Электрик', category: 'Электрика' },
    furniture: { title: 'Сборка мебели', category: 'Мебель' },
    repair: { title: 'Бытовой ремонт', category: 'Ремонт' },
    mounting: { title: 'Навеска и монтаж', category: 'Мастер на час' },
    movers: { title: 'Грузчики', category: 'Грузчики' },
    cleaning: { title: 'Клининг', category: 'Клининг' },
    doors: { title: 'Двери и замки', category: 'Ремонт' }
  };
  var labels = {
    today: 'Сегодня', tomorrow: 'Завтра', later: 'В другой день',
    whatsapp: 'WhatsApp', telegram: 'Telegram'
  };

  function chosen(name) { return form.querySelector('input[name="' + name + '"]:checked'); }
  function normalizedPhone(raw) {
    var d = raw.replace(/\D/g, '');
    if (!d) return '';
    // Международный набор с «00» — тот же код страны, что и после «+».
    if (d.indexOf('00') === 0) d = d.slice(2);
    if (d.length === 9) return '+995' + d;
    if (d.length === 10 && d.charAt(0) === '0') return '+995' + d.slice(1);
    return '+' + d;
  }
  function telegramName(raw) {
    return raw.replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@+/, '');
  }
  function validWhatsApp(raw) {
    raw = (raw || '').trim();
    if (!raw || !/^\+?[0-9\s().-]+$/.test(raw)) return false;
    var digits = normalizedPhone(raw).replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }
  function validTelegram(raw) {
    return /^[A-Za-z0-9_]{5,32}$/.test(telegramName((raw || '').trim()));
  }
  function setError(message, field) {
    errBox.textContent = message || '';
    errBox.hidden = !message;
    Array.prototype.forEach.call(form.querySelectorAll('.is-invalid'), function (el) { el.classList.remove('is-invalid'); });
    if (field) {
      var wrap = field.closest('.field') || field.closest('.consent');
      if (wrap) wrap.classList.add('is-invalid');
      try { field.focus(); } catch (e) {}
    }
  }
  function renderPhotos() {
    if (!photoPreviews) return;
    photoPreviews.textContent = '';
    wizardPhotos.forEach(function (url, idx) {
      var item = document.createElement('div'); item.className = 'lead-photo-thumb';
      var img = document.createElement('img'); img.src = url; img.alt = 'Фото ' + (idx + 1);
      var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'lead-photo-remove';
      rm.setAttribute('aria-label', 'Удалить фото ' + (idx + 1)); rm.textContent = '×';
      rm.addEventListener('click', function () { wizardPhotos.splice(idx, 1); setError(''); renderPhotos(); });
      item.appendChild(img); item.appendChild(rm); photoPreviews.appendChild(item);
    });
  }
  function clearPhotos() {
    photoGeneration += 1;
    wizardPhotos = [];
    photoBusy = false;
    if (photoInput) photoInput.value = '';
    renderPhotos();
  }
  if (photoBtn && photoInput && photoPreviews) {
    photoBtn.addEventListener('click', function () { photoInput.click(); });
    photoInput.addEventListener('change', async function () {
      var files = Array.prototype.slice.call(photoInput.files || []);
      var generation = photoGeneration;
      photoInput.value = '';
      if (!files.length) return;
      setError('');
      photoBusy = true; nextBtn.disabled = true;
      try {
        for (var i = 0; i < files.length; i++) {
          if (generation !== photoGeneration) break;
          if (wizardPhotos.length >= MAX_WIZARD_PHOTOS) { setError('Можно прикрепить не более 3 фото'); break; }
          var file = files[i];
          if (!file.type || file.type.indexOf('image/') !== 0) { setError('Можно прикреплять только изображения'); continue; }
          if (file.size > MAX_WIZARD_PHOTO_BYTES) { setError('Файл слишком большой (до 10 МБ)'); continue; }
          try {
            var url = await compressImage(file);
            if (generation === photoGeneration && wizardPhotos.length < MAX_WIZARD_PHOTOS) wizardPhotos.push(url);
          } catch (err) {
            console.error('compressImage error:', err);
            if (generation === photoGeneration) setError('Не удалось обработать фото. Попробуйте другое изображение.');
          }
        }
      } finally {
        if (generation === photoGeneration) { photoBusy = false; nextBtn.disabled = sending; renderPhotos(); }
      }
    });
  }
  function validateCurrent() {
    if (photoBusy) return setError('Фото ещё обрабатываются — подождите секунду.');
    if (step === 1 && !chosen('problem')) return setError('Выберите, какая услуга нужна. Если сомневаетесь — выберите «Мастер на час» и опишите задачу.', form.querySelector('input[name="problem"]'));
    if (step === 2 && !document.getElementById('district').value) return setError('Выберите район — так мы подберём ближайшего мастера.', document.getElementById('district'));
    if (step === 2 && districtSelect.value === 'Другой' && districtOtherInput.value.trim().length < 3) return setError('Уточните район или ближайший ориентир — не менее 3 символов.', districtOtherInput);
    if (step === 3 && !chosen('timing')) return setError('Выберите, когда удобно принять мастера.', form.querySelector('input[name="timing"]'));
    if (step === 5) {
      var channel = chosen('channel').value;
      var raw = contactInput.value.trim();
      if (channel === 'whatsapp') {
        if (!validWhatsApp(raw)) return setError('Укажите номер WhatsApp с кодом любой страны или 9 цифр местного номера — например, +995 555 123 456 или +49 151 23456789.', contactInput);
      } else {
        if (!validTelegram(raw)) return setError('Укажите Telegram-имя латиницей: например, @anna_tbilisi.', contactInput);
      }
      if (!document.getElementById('consent').checked) return setError('Нужно согласие на обработку персональных данных — без него мы не сможем принять заявку.', document.getElementById('consent'));
    }
    setError('');
    return true;
  }
  function showStep(n, moveFocus) {
    if (autoAdvanceTimer) { window.clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
    step = n;
    steps.forEach(function (s) { s.hidden = Number(s.dataset.step) !== n; });
    document.getElementById('stepCount').textContent = 'Шаг ' + n + ' из ' + total;
    var bar = document.querySelector('.wizard-progress');
    bar.setAttribute('aria-valuenow', String(n));
    document.getElementById('progressFill').style.width = (n / total * 100) + '%';
    backBtn.hidden = n === 1 || n === total;
    nextLabel.textContent = n === total ? 'Отправить заявку' : 'Далее';
    nextBtn.classList.toggle('btn--large', n === total);
    var autoNext = n === 1 || n === 3;
    nextBtn.hidden = autoNext;
    nextBtn.parentNode.hidden = autoNext && n === 1;
    nextBtn.disabled = sending || photoBusy;
    setError('');
    if (moveFocus) {
      var title = steps[n - 1].querySelector('h2');
      if (window.innerWidth <= 1060) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(function () { try { title.focus({ preventScroll: true }); } catch (e) { title.focus(); } }, 40);
    }
  }
  function setContactType() {
    var channel = chosen('channel').value;
    if (activeContactChannel && activeContactChannel !== channel) contactDrafts[activeContactChannel] = contactInput.value;
    activeContactChannel = channel;
    if (channel === 'whatsapp' && !contactDrafts.whatsapp) contactDrafts.whatsapp = '+';
    contactInput.value = contactDrafts[channel] || '';
    if (channel === 'telegram') {
      contactLabel.innerHTML = 'Ваш Telegram <b aria-hidden="true">*</b>';
      contactInput.type = 'text'; contactInput.inputMode = 'text'; contactInput.autocomplete = 'off';
      contactInput.placeholder = '@username';
    } else {
      contactLabel.innerHTML = 'Номер WhatsApp <b aria-hidden="true">*</b>';
      contactInput.type = 'tel'; contactInput.inputMode = 'tel'; contactInput.autocomplete = 'tel';
      contactInput.placeholder = '+995 555 123 456';
    }
  }
  function syncDistrictOther(clearValue) {
    var isOther = districtSelect.value === 'Другой';
    districtOtherField.hidden = !isOther;
    districtOtherInput.required = isOther;
    if (!isOther && clearValue) districtOtherInput.value = '';
  }
  function makePayload() {
    var problem = chosen('problem').value;
    var service = SERVICES[problem].title;
    var timing = chosen('timing').value;
    var channel = chosen('channel').value;
    var raw = contactInput.value.trim();
    var notes = document.getElementById('details').value.trim();
    var isUrgent = !!(urgentInput && urgentInput.checked) || timing === 'today';
    var districtValue = districtSelect.value;
    var districtOther = districtValue === 'Другой' ? districtOtherInput.value.trim().slice(0, 64) : '';
    var description = 'Услуга: ' + service + '\nКогда: ' + labels[timing];
    if (notes) description += '\nКомментарий: ' + notes;
    var payload = {
      city: formCity, name: document.getElementById('clientName').value.trim(), phone: '',
      district: districtValue, subdistrict: districtOther || 'Не указан',
      category: SERVICES[problem].category, description: description, address: 'Не указан',
      contact: '', honeypot: form.querySelector('[name="_gotcha"]').value,
      lang: 'ru', urgent: isUrgent, photos: wizardPhotos.slice(0, MAX_WIZARD_PHOTOS),
      idempotency_key: 'wizard-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10),
      source: typeof getVisitSource === 'function' ? getVisitSource() : 'direct'
    };
    // Второй черновик не теряется: если оба контакта заполнены корректно,
    // отправляем оба. Недописанный скрытый черновик игнорируем.
    var waDraft = (channel === 'whatsapp' ? raw : contactDrafts.whatsapp || '').trim();
    var tgDraft = (channel === 'telegram' ? raw : contactDrafts.telegram || '').trim();
    var waPhone = validWhatsApp(waDraft) ? normalizedPhone(waDraft) : '';
    var tgName = validTelegram(tgDraft) ? telegramName(tgDraft) : '';
    var contactLines = [];
    var summaryLines = [];
    if (tgName) { contactLines.push('✈️ Telegram: @' + tgName); summaryLines.push('Telegram: @' + tgName); }
    if (waPhone) { contactLines.push('🟢 WhatsApp: ' + waPhone); summaryLines.push('WhatsApp: ' + waPhone); }
    payload.phone = waPhone;
    payload.contact = contactLines.join('\n');
    try {
      var ad = typeof getAdClickPayload === 'function' ? getAdClickPayload() : null;
      if (ad) { for (var key in ad) payload[key] = ad[key]; }
      if (typeof getGaClientId === 'function') {
        var clientId = getGaClientId();
        if (clientId) payload.client_id = clientId;
      }
    } catch (e) { /* Рекламные метки не должны мешать отправке заявки. */ }
    return { payload: payload, problem: service, timing: labels[timing], channel: labels[channel], contact: raw, contactSummary: summaryLines.join('\n'), notes: notes, urgent: isUrgent, photoCount: wizardPhotos.length };
  }
  function sendToBot(payload) {
    if (localPreview) return new Promise(function (resolve) { window.setTimeout(function () { resolve({ ok: true, order_id: 'local-preview' }); }, 650); });
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;
    return fetch(BOT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), keepalive: true, signal: controller ? controller.signal : undefined })
      .then(function (response) { return response.text().then(function (text) { var data = null; try { data = text ? JSON.parse(text) : null; } catch (e) {} if (!response.ok || !data || data.ok !== true) throw new Error('bot-rejected'); return data; }); })
      .finally(function () { if (timer) clearTimeout(timer); });
  }
  function addSummary(dt, dd) { var row = document.createElement('div'); var a = document.createElement('dt'); var b = document.createElement('dd'); a.textContent = dt; b.textContent = dd; row.appendChild(a); row.appendChild(b); document.getElementById('summary').appendChild(row); }
  function showSuccess(info, isLocal) {
    form.hidden = true;
    success.hidden = false;
    document.getElementById('summary').textContent = '';
    addSummary('Услуга', info.problem); addSummary('Район', info.payload.district + (info.payload.subdistrict !== 'Не указан' ? ' — ' + info.payload.subdistrict : '')); addSummary('Когда', info.timing);
    if (info.notes) addSummary('Комментарий', info.notes);
    if (info.urgent) addSummary('Срочность', 'Срочный заказ');
    if (info.photoCount) addSummary('Фото', String(info.photoCount));
    addSummary('Связь', info.contactSummary || (info.channel + ': ' + info.contact));
    document.getElementById('successLocal').hidden = !isLocal;
    var h = success.querySelector('h2');
    success.querySelector('h2').textContent = isLocal ? 'Проверка завершена' : 'Спасибо, заявка принята';
    document.getElementById('successLead').textContent = isLocal
      ? 'Все пять шагов пройдены. На рабочем сайте здесь заявка уйдёт диспетчеру, а пока это только локальная проверка.'
      : 'Диспетчер свяжется с вами в течение часа в рабочее время, уточнит детали и поможет согласовать выезд.';
    try { h.focus({ preventScroll: true }); } catch (e) {}
    if (window.innerWidth <= 1060) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function reset() {
    sending = false; form.reset(); form.hidden = false; success.hidden = true;
    Array.prototype.forEach.call(form.querySelectorAll('.is-checked'), function (el) { el.classList.remove('is-checked'); });
    Array.prototype.forEach.call(form.querySelectorAll('.is-invalid'), function (el) { el.classList.remove('is-invalid'); });
    var wa = form.querySelector('input[name="channel"][value="whatsapp"]'); if (wa) wa.checked = true;
    clearPhotos();
    syncDistrictOther(false);
    contactDrafts.whatsapp = '+'; contactDrafts.telegram = ''; activeContactChannel = '';
    setContactType(); showStep(1, true);
  }

  form.addEventListener('change', function (event) {
    if (event.target.name === 'channel') setContactType();
    if (event.target === districtSelect) syncDistrictOther(true);
    if (event.target.type !== 'file' && errBox && !errBox.hidden) setError('');
    Array.prototype.forEach.call(form.querySelectorAll('.choice'), function (el) { var i = el.querySelector('input'); if (i) el.classList.toggle('is-checked', i.checked); });
  });
  form.addEventListener('input', function (event) {
    if (event.target && event.target.type === 'file') return;
    if (!errBox.hidden) setError('');
  });
  function scheduleAutoAdvance(input) {
    if (!input || sending || (step !== 1 && step !== 3)) return;
    var fromStep = step;
    if (autoAdvanceTimer) window.clearTimeout(autoAdvanceTimer);
    autoAdvanceTimer = window.setTimeout(function () {
      autoAdvanceTimer = null;
      if (sending || step !== fromStep || chosen(input.name) !== input) return;
      if (validateCurrent()) showStep(step + 1, true);
    }, 220);
  }
  form.addEventListener('click', function (event) {
    var input = event.target.closest ? event.target.closest('input[name="problem"], input[name="timing"]') : null;
    if (!input || sending || (step !== 1 && step !== 3)) return;
    // Стрелки на радио тоже шлют click с detail=0: без проверки указателя
    // клавиатурный выбор перескакивал бы через варианты.
    var byPointer = event.detail > 0 || (event.pointerType && event.pointerType !== '') ||
      !!(event.sourceCapabilities && event.sourceCapabilities.firesTouchEvents);
    if (byPointer) scheduleAutoAdvance(input);
  });
  // Страховка для мобильных браузеров, где синтетический click после тапа
  // приходит с detail=0 и без pointerType. touchend летит до click, а выбор
  // проверит отложенный колбэк: свайп без выбора карточки его не запустит.
  form.addEventListener('touchend', function (event) {
    var label = event.target.closest ? event.target.closest('label.choice') : null;
    var input = label && label.querySelector('input[name="problem"], input[name="timing"]');
    if (input) scheduleAutoAdvance(input);
  }, { passive: true });
  form.addEventListener('keydown', function (event) {
    var input = event.target.closest ? event.target.closest('input[name="problem"], input[name="timing"]') : null;
    if (!input || (event.key !== ' ' && event.key !== 'Enter')) return;
    if (sending || (step !== 1 && step !== 3)) return;
    event.preventDefault();
    if (!input.checked) {
      input.checked = true;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    scheduleAutoAdvance(input);
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (sending || !validateCurrent()) return;
    if (step < total) { showStep(step + 1, true); return; }
    sendData();
  });
  function sendData() {
    var info = makePayload(); sending = true; nextBtn.disabled = true; nextLabel.textContent = 'Отправляем…'; setError('');
    sendToBot(info.payload).then(function () {
      sending = false;
      if (!localPreview && typeof gtag === 'function') {
        var params = {
          form_name: 'wizard_general_' + formCitySlug,
          form_location: 'Пошаговая заявка — Мастер в ' + formCity,
          user_type: 'client',
          contact_method: 'form',
          value: 3,
          currency: 'USD'
        };
        gtag('event', 'generate_lead_client', params);
        gtag('event', 'lead_form', params);
      }
      showSuccess(info, localPreview);
    })
      .catch(function () { sending = false; nextBtn.disabled = false; nextLabel.textContent = 'Отправить заявку'; setError('Не получилось отправить заявку. Проверьте соединение и попробуйте ещё раз — данные остались заполненными.'); });
  }
  backBtn.addEventListener('click', function () { if (sending) return; if (step > 1) showStep(step - 1, true); });
  restartBtn.addEventListener('click', reset);
  document.getElementById('againBtn').addEventListener('click', reset);
  setContactType(); showStep(1, false);
  syncDistrictOther(false);
})();
