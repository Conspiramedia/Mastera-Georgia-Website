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
  var localPreview = location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';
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
    if (d.length === 9) return '+995' + d;
    if (d.length === 10 && d.charAt(0) === '0') return '+995' + d.slice(1);
    if (d.length === 12 && d.indexOf('995') === 0) return '+' + d;
    return '+' + d;
  }
  function telegramName(raw) {
    return raw.replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@+/, '');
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
  function validateCurrent() {
    if (step === 1 && !chosen('problem')) return setError('Выберите, какая услуга нужна. Если сомневаетесь — выберите «Мастер на час» и опишите задачу.', form.querySelector('input[name="problem"]'));
    if (step === 2 && !document.getElementById('district').value) return setError('Выберите район — так мы подберём ближайшего мастера.', document.getElementById('district'));
    if (step === 3 && !chosen('timing')) return setError('Выберите, когда удобно принять мастера.', form.querySelector('input[name="timing"]'));
    if (step === 5) {
      var channel = chosen('channel').value;
      var raw = contactInput.value.trim();
      if (channel === 'whatsapp') {
        var digits = raw.replace(/\D/g, '');
        if (!raw || digits.length < 9 || digits.length > 15) return setError('Укажите номер WhatsApp с кодом страны, например +995 555 123 456.', contactInput);
      } else {
        var tg = telegramName(raw);
        if (!/^[A-Za-z0-9_]{5,32}$/.test(tg)) return setError('Укажите Telegram-имя латиницей: например, @anna_tbilisi.', contactInput);
      }
      if (!document.getElementById('consent').checked) return setError('Нужно согласие на обработку персональных данных — без него мы не сможем принять заявку.', document.getElementById('consent'));
    }
    setError('');
    return true;
  }
  function showStep(n, moveFocus) {
    step = n;
    steps.forEach(function (s) { s.hidden = Number(s.dataset.step) !== n; });
    document.getElementById('stepCount').textContent = 'Шаг ' + n + ' из ' + total;
    var bar = document.querySelector('.wizard-progress');
    bar.setAttribute('aria-valuenow', String(n));
    document.getElementById('progressFill').style.width = (n / total * 100) + '%';
    backBtn.hidden = n === 1;
    nextLabel.textContent = n === total ? 'Отправить заявку' : 'Продолжить';
    nextBtn.disabled = sending;
    setError('');
    if (moveFocus) {
      var title = steps[n - 1].querySelector('h2');
      if (window.innerWidth <= 900) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(function () { try { title.focus({ preventScroll: true }); } catch (e) { title.focus(); } }, 40);
    }
  }
  function setContactType() {
    var channel = chosen('channel').value;
    if (channel === 'telegram') {
      contactLabel.innerHTML = 'Ваш Telegram <b aria-hidden="true">*</b>';
      contactInput.type = 'text'; contactInput.inputMode = 'text'; contactInput.autocomplete = 'off';
      contactInput.placeholder = '@username';
    } else {
      contactLabel.innerHTML = 'Номер WhatsApp <b aria-hidden="true">*</b>';
      contactInput.type = 'tel'; contactInput.inputMode = 'tel'; contactInput.autocomplete = 'tel';
      contactInput.placeholder = '+995 555 123 456';
    }
    contactInput.value = '';
  }
  function makePayload() {
    var problem = chosen('problem').value;
    var service = SERVICES[problem].title;
    var timing = chosen('timing').value;
    var channel = chosen('channel').value;
    var raw = contactInput.value.trim();
    var notes = document.getElementById('details').value.trim();
    var description = 'Услуга: ' + service + '\nКогда: ' + labels[timing];
    if (notes) description += '\nКомментарий: ' + notes;
    var contact = '';
    var payload = {
      city: 'Тбилиси', name: document.getElementById('clientName').value.trim(), phone: '',
      district: document.getElementById('district').value, subdistrict: 'Не указан',
      category: SERVICES[problem].category, description: description, address: 'Не указан',
      contact: '', honeypot: form.querySelector('[name="_gotcha"]').value,
      lang: 'ru', urgent: timing === 'today', photos: [],
      idempotency_key: 'wizard-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10),
      source: typeof getVisitSource === 'function' ? getVisitSource() : 'direct'
    };
    if (channel === 'whatsapp') {
      var phone = normalizedPhone(raw); payload.phone = phone; contact = '🟢 WhatsApp: ' + phone;
    } else {
      contact = '✈️ Telegram: @' + telegramName(raw);
    }
    payload.contact = contact;
    try {
      var ad = typeof getAdClickPayload === 'function' ? getAdClickPayload() : null;
      if (ad) { for (var key in ad) payload[key] = ad[key]; }
      if (typeof getGaClientId === 'function') {
        var clientId = getGaClientId();
        if (clientId) payload.client_id = clientId;
      }
    } catch (e) { /* Рекламные метки не должны мешать отправке заявки. */ }
    return { payload: payload, problem: service, timing: labels[timing], channel: labels[channel], contact: raw, notes: notes };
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
    addSummary('Услуга', info.problem); addSummary('Район', info.payload.district); addSummary('Когда', info.timing);
    if (info.notes) addSummary('Комментарий', info.notes);
    addSummary('Связь', info.channel + ': ' + info.contact);
    document.getElementById('successLocal').hidden = !isLocal;
    var h = success.querySelector('h2');
    success.querySelector('h2').textContent = isLocal ? 'Проверка завершена' : 'Спасибо, заявка принята';
    document.getElementById('successLead').textContent = isLocal
      ? 'Все пять шагов пройдены. На рабочем сайте здесь заявка уйдёт диспетчеру, а пока это только локальная проверка.'
      : 'Диспетчер свяжется с вами в течение часа в рабочее время, уточнит детали и поможет согласовать выезд.';
    try { h.focus({ preventScroll: true }); } catch (e) {}
    if (window.innerWidth <= 900) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function reset() {
    sending = false; form.reset(); form.hidden = false; success.hidden = true;
    Array.prototype.forEach.call(form.querySelectorAll('.is-checked'), function (el) { el.classList.remove('is-checked'); });
    Array.prototype.forEach.call(form.querySelectorAll('.is-invalid'), function (el) { el.classList.remove('is-invalid'); });
    var wa = form.querySelector('input[name="channel"][value="whatsapp"]'); if (wa) wa.checked = true;
    setContactType(); showStep(1, true);
  }

  form.addEventListener('change', function (event) {
    if (event.target.name === 'channel') setContactType();
    if (errBox && !errBox.hidden) setError('');
    Array.prototype.forEach.call(form.querySelectorAll('.choice'), function (el) { var i = el.querySelector('input'); if (i) el.classList.toggle('is-checked', i.checked); });
  });
  form.addEventListener('input', function () { if (!errBox.hidden) setError(''); });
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
          form_name: 'wizard_general_tbilisi',
          form_location: 'Пошаговая заявка — Мастер в Тбилиси',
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
})();
