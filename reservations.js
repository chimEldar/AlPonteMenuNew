/* Shared reservation model and public UI text. No Firebase writes in this file. */
(function (global) {
  'use strict';

  var BRANCH_IDS = ['ozen', 'golden', 'east'];
  var DEFAULT_TABLES = [
    { id: 't1', name: 'Стол 1', capacity: 2, row: 1, column: 1 },
    { id: 't2', name: 'Стол 2', capacity: 2, row: 1, column: 2 },
    { id: 't3', name: 'Стол 3', capacity: 4, row: 2, column: 1 },
    { id: 't4', name: 'Стол 4', capacity: 4, row: 2, column: 2 },
    { id: 't5', name: 'Стол 5', capacity: 6, row: 3, column: 1 },
    { id: 't6', name: 'Стол 6', capacity: 8, row: 3, column: 2 }
  ];

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function integer(value, fallback, min, max) {
    var number = Number(value);
    if (!isFinite(number)) return fallback;
    number = Math.round(number);
    return number >= min && number <= max ? number : fallback;
  }

  function defaultLayout() {
    return { rows: 3, columns: 2, tables: clone(DEFAULT_TABLES) };
  }

  function normalizeLayout(input) {
    var fallback = defaultLayout();
    if (!input || typeof input !== 'object') return fallback;
    var rows = integer(input.rows, fallback.rows, 1, 8);
    var columns = integer(input.columns, fallback.columns, 1, 8);
    var source = Array.isArray(input.tables) ? input.tables : fallback.tables;
    var used = {};
    var tables = [];
    source.forEach(function (raw, index) {
      if (!raw || typeof raw !== 'object') return;
      var row = Number(raw.row);
      var column = Number(raw.column != null ? raw.column : raw.col);
      if (!isFinite(row) || !isFinite(column)) return;
      row = Math.round(row);
      column = Math.round(column);
      if (row < 1 || row > rows || column < 1 || column > columns) return;
      var cell = row + ':' + column;
      if (used[cell]) return;
      used[cell] = true;
      var id = String(raw.id || ('table-' + (index + 1)));
      if (tables.some(function (table) { return table.id === id; })) id += '-' + (index + 1);
      tables.push({
        id: id,
        name: String(raw.name || raw.label || ('Стол ' + (index + 1))).slice(0, 80),
        capacity: integer(raw.capacity, 2, 1, 50),
        row: row,
        column: column
      });
    });
    return { rows: rows, columns: columns, tables: tables };
  }

  function validateLayout(layout) {
    var errors = [];
    if (!layout || typeof layout !== 'object') return ['layout'];
    var rows = Number(layout.rows);
    var columns = Number(layout.columns);
    if (!isFinite(rows) || rows < 1 || rows > 8 || Math.round(rows) !== rows) errors.push('rows');
    if (!isFinite(columns) || columns < 1 || columns > 8 || Math.round(columns) !== columns) errors.push('columns');
    if (!Array.isArray(layout.tables)) return errors.concat(['tables']);
    var cells = {};
    var ids = {};
    layout.tables.forEach(function (table, index) {
      if (!table || typeof table !== 'object') { errors.push('table'); return; }
      var row = Number(table.row);
      var column = Number(table.column);
      if (!isFinite(row) || !isFinite(column) || row < 1 || column < 1 || row > rows || column > columns || Math.round(row) !== row || Math.round(column) !== column) {
        errors.push('position-' + index);
      } else {
        var cell = row + ':' + column;
        if (cells[cell]) errors.push('occupied-' + index);
        cells[cell] = true;
      }
      var id = String(table.id || '');
      if (!id || ids[id]) errors.push('id-' + index);
      ids[id] = true;
      var capacity = Number(table.capacity);
      if (!isFinite(capacity) || capacity < 1 || capacity > 50 || Math.round(capacity) !== capacity) errors.push('capacity-' + index);
      if (!String(table.name || '').trim()) errors.push('name-' + index);
    });
    return errors;
  }

  function reservationArray(reservations) {
    if (Array.isArray(reservations)) return reservations.filter(Boolean);
    if (!reservations || typeof reservations !== 'object') return [];
    return Object.keys(reservations).map(function (key) {
      var reservation = reservations[key];
      if (reservation && !reservation.id) reservation.id = key;
      return reservation;
    }).filter(Boolean);
  }

  function activeReservation(reservation) {
    return Boolean(reservation) && reservation.status !== 'cancelled' && reservation.status !== 'rejected';
  }

  function hasTableConflict(reservations, tableId, date, time, exceptId) {
    return reservationArray(reservations).some(function (reservation) {
      return activeReservation(reservation) && reservation.tableId === tableId &&
        reservation.date === date && reservation.time === time && reservation.id !== exceptId;
    });
  }

  function availableTables(layout, reservations, date, time, guests) {
    if (!layout || !Array.isArray(layout.tables)) return [];
    var count = Math.max(1, Number(guests) || 1);
    return layout.tables.filter(function (table) {
      return Number(table.capacity) >= count && !hasTableConflict(reservations, table.id, date, time);
    });
  }

  function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return false;
    var date = new Date(value + 'T00:00:00Z');
    return !isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }

  function localDateString(date) {
    var value = date || new Date();
    return value.getFullYear() + '-' + String(value.getMonth() + 1).padStart(2, '0') + '-' + String(value.getDate()).padStart(2, '0');
  }

  function validateReservation(input, today) {
    var errors = {};
    input = input || {};
    if (BRANCH_IDS.indexOf(input.branchId) === -1) errors.branch = true;
    if (!validDate(input.date)) errors.date = true;
    else if (String(input.date) < String(today || localDateString())) errors.pastDate = true;
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(String(input.time || ''))) errors.time = true;
    var guests = Number(input.guests);
    if (!isFinite(guests) || guests < 1 || guests > 30 || Math.round(guests) !== guests) errors.guests = true;
    if (!String(input.name || '').trim()) errors.name = true;
    if (String(input.phone || '').replace(/\D/g, '').length < 7) errors.phone = true;
    if (!input.tableId) errors.table = true;
    return { ok: Object.keys(errors).length === 0, errors: errors };
  }

  var PUBLIC_TEXT = {
    ru: {
      open: 'Бронь стола', title: 'Забронировать стол', intro: 'Выберите дату, время и стол. Администратор подтвердит бронь.',
      branch: 'Филиал', date: 'Дата', time: 'Время', guests: 'Гостей', name: 'Имя', phone: 'Телефон', comment: 'Комментарий',
      commentPlaceholder: 'Пожелания к бронированию', table: 'Стол', tablesTitle: 'Выберите стол', noTables: 'Нет подходящих свободных столов на это время',
      capacity: 'мест', submit: 'Отправить заявку', sending: 'Отправляем…', cancel: 'Отмена', close: 'Закрыть', loading: 'Загружаем схему столов…',
      success: 'Заявка отправлена. Администратор подтвердит бронь.', error: 'Не удалось отправить бронь. Попробуйте ещё раз.',
      required: 'Заполните имя и телефон', pastDate: 'Выберите сегодняшнюю или будущую дату', invalidPhone: 'Укажите корректный телефон',
      tableRequired: 'Выберите стол', tableTooSmall: 'Для этого стола слишком мало мест', tableTaken: 'Этот стол уже занят на выбранное время',
      availabilityError: 'Не удалось проверить свободные столы'
    },
    kk: {
      open: 'Үстелге бронь', title: 'Үстелге бронь жасау', intro: 'Күнді, уақытты және үстелді таңдаңыз. Әкімші броньді растайды.',
      branch: 'Филиал', date: 'Күні', time: 'Уақыты', guests: 'Қонақтар', name: 'Атыңыз', phone: 'Телефон', comment: 'Пікір',
      commentPlaceholder: 'Броньге қатысты тілектер', table: 'Үстел', tablesTitle: 'Үстелді таңдаңыз', noTables: 'Осы уақытта қолайлы бос үстел жоқ',
      capacity: 'орын', submit: 'Өтінімді жіберу', sending: 'Жіберілуде…', cancel: 'Болдырмау', close: 'Жабу', loading: 'Үстел схемасы жүктелуде…',
      success: 'Өтінім жіберілді. Әкімші броньді растайды.', error: 'Броньді жіберу сәтсіз болды. Қайта әрекет етіңіз.',
      required: 'Атыңызды және телефонды толтырыңыз', pastDate: 'Бүгіндегі немесе болашақ күнді таңдаңыз', invalidPhone: 'Дұрыс телефон нөмірін көрсетіңіз',
      tableRequired: 'Үстелді таңдаңыз', tableTooSmall: 'Бұл үстелге орын аз', tableTaken: 'Бұл үстел таңдалған уақытта бос емес',
      availabilityError: 'Бос үстелдерді тексеру мүмкін болмады'
    },
    en: {
      open: 'Book a table', title: 'Book a table', intro: 'Choose a date, time and table. The administrator will confirm your booking.',
      branch: 'Branch', date: 'Date', time: 'Time', guests: 'Guests', name: 'Name', phone: 'Phone', comment: 'Comment',
      commentPlaceholder: 'Booking requests', table: 'Table', tablesTitle: 'Choose a table', noTables: 'No suitable tables are free at this time',
      capacity: 'seats', submit: 'Send request', sending: 'Sending…', cancel: 'Cancel', close: 'Close', loading: 'Loading the table plan…',
      success: 'Request sent. The administrator will confirm your booking.', error: 'Could not send the booking. Please try again.',
      required: 'Enter your name and phone', pastDate: 'Choose today or a future date', invalidPhone: 'Enter a valid phone number',
      tableRequired: 'Choose a table', tableTooSmall: 'This table has too few seats', tableTaken: 'This table is already booked at the selected time',
      availabilityError: 'Could not check table availability'
    },
    tr: {
      open: 'Masa ayırt', title: 'Masa ayırt', intro: 'Tarih, saat ve masa seçin. Yönetici rezervasyonunuzu onaylayacak.',
      branch: 'Şube', date: 'Tarih', time: 'Saat', guests: 'Misafir', name: 'Ad', phone: 'Telefon', comment: 'Not',
      commentPlaceholder: 'Rezervasyon istekleri', table: 'Masa', tablesTitle: 'Masa seçin', noTables: 'Bu saatte uygun boş masa yok',
      capacity: 'kişilik', submit: 'Talebi gönder', sending: 'Gönderiliyor…', cancel: 'Vazgeç', close: 'Kapat', loading: 'Masa planı yükleniyor…',
      success: 'Talep gönderildi. Yönetici rezervasyonunuzu onaylayacak.', error: 'Rezervasyon gönderilemedi. Tekrar deneyin.',
      required: 'Adınızı ve telefonunuzu girin', pastDate: 'Bugün veya gelecek bir tarih seçin', invalidPhone: 'Geçerli bir telefon numarası girin',
      tableRequired: 'Masa seçin', tableTooSmall: 'Bu masada yeterli yer yok', tableTaken: 'Bu masa seçilen saatte dolu',
      availabilityError: 'Masa uygunluğu kontrol edilemedi'
    },
    uz: {
      open: 'Stol bron qilish', title: 'Stol bron qilish', intro: 'Sana, vaqt va stolni tanlang. Administrator bronni tasdiqlaydi.',
      branch: 'Filial', date: 'Sana', time: 'Vaqt', guests: 'Mehmonlar', name: 'Ism', phone: 'Telefon', comment: 'Izoh',
      commentPlaceholder: 'Bron qilish bo‘yicha istaklar', table: 'Stol', tablesTitle: 'Stolni tanlang', noTables: 'Bu vaqtda mos bo‘sh stol yo‘q',
      capacity: 'o‘rin', submit: 'So‘rovni yuborish', sending: 'Yuborilmoqda…', cancel: 'Bekor qilish', close: 'Yopish', loading: 'Stol sxemasi yuklanmoqda…',
      success: 'So‘rov yuborildi. Administrator bronni tasdiqlaydi.', error: 'Bronni yuborish imkoni bo‘lmadi. Qaytadan urinib ko‘ring.',
      required: 'Ism va telefonni kiriting', pastDate: 'Bugun yoki kelgusi sanani tanlang', invalidPhone: 'To‘g‘ri telefon raqamini kiriting',
      tableRequired: 'Stolni tanlang', tableTooSmall: 'Bu stolda yetarli o‘rin yo‘q', tableTaken: 'Bu stol tanlangan vaqtga band',
      availabilityError: 'Bo‘sh stollarni tekshirib bo‘lmadi'
    },
    de: {
      open: 'Tisch reservieren', title: 'Tisch reservieren', intro: 'Wählen Sie Datum, Uhrzeit und Tisch. Der Administrator bestätigt die Reservierung.',
      branch: 'Filiale', date: 'Datum', time: 'Uhrzeit', guests: 'Gäste', name: 'Name', phone: 'Telefon', comment: 'Kommentar',
      commentPlaceholder: 'Wünsche zur Reservierung', table: 'Tisch', tablesTitle: 'Tisch wählen', noTables: 'Zu dieser Zeit ist kein passender Tisch frei',
      capacity: 'Plätze', submit: 'Anfrage senden', sending: 'Wird gesendet…', cancel: 'Abbrechen', close: 'Schließen', loading: 'Tischplan wird geladen…',
      success: 'Anfrage gesendet. Der Administrator bestätigt die Reservierung.', error: 'Reservierung konnte nicht gesendet werden. Bitte erneut versuchen.',
      required: 'Name und Telefon eingeben', pastDate: 'Heute oder ein zukünftiges Datum wählen', invalidPhone: 'Gültige Telefonnummer eingeben',
      tableRequired: 'Tisch wählen', tableTooSmall: 'An diesem Tisch sind zu wenige Plätze', tableTaken: 'Dieser Tisch ist zur gewählten Zeit bereits reserviert',
      availabilityError: 'Tischverfügbarkeit konnte nicht geprüft werden'
    },
    fr: {
      open: 'Réserver une table', title: 'Réserver une table', intro: 'Choisissez la date, l’heure et la table. L’administrateur confirmera la réservation.',
      branch: 'Succursale', date: 'Date', time: 'Heure', guests: 'Invités', name: 'Nom', phone: 'Téléphone', comment: 'Commentaire',
      commentPlaceholder: 'Demandes pour la réservation', table: 'Table', tablesTitle: 'Choisir une table', noTables: 'Aucune table adaptée n’est libre à cette heure',
      capacity: 'places', submit: 'Envoyer la demande', sending: 'Envoi…', cancel: 'Annuler', close: 'Fermer', loading: 'Chargement du plan des tables…',
      success: 'Demande envoyée. L’administrateur confirmera la réservation.', error: 'Impossible d’envoyer la réservation. Réessayez.',
      required: 'Indiquez votre nom et votre téléphone', pastDate: 'Choisissez aujourd’hui ou une date future', invalidPhone: 'Indiquez un numéro de téléphone valide',
      tableRequired: 'Choisissez une table', tableTooSmall: 'Cette table a trop peu de places', tableTaken: 'Cette table est déjà réservée à cette heure',
      availabilityError: 'Impossible de vérifier les tables disponibles'
    },
    es: {
      open: 'Reservar mesa', title: 'Reservar mesa', intro: 'Elige fecha, hora y mesa. El administrador confirmará la reserva.',
      branch: 'Sucursal', date: 'Fecha', time: 'Hora', guests: 'Comensales', name: 'Nombre', phone: 'Teléfono', comment: 'Comentario',
      commentPlaceholder: 'Solicitudes para la reserva', table: 'Mesa', tablesTitle: 'Elige una mesa', noTables: 'No hay mesas adecuadas libres a esta hora',
      capacity: 'plazas', submit: 'Enviar solicitud', sending: 'Enviando…', cancel: 'Cancelar', close: 'Cerrar', loading: 'Cargando el plano de mesas…',
      success: 'Solicitud enviada. El administrador confirmará la reserva.', error: 'No se pudo enviar la reserva. Inténtalo de nuevo.',
      required: 'Introduce tu nombre y teléfono', pastDate: 'Elige hoy o una fecha futura', invalidPhone: 'Introduce un teléfono válido',
      tableRequired: 'Elige una mesa', tableTooSmall: 'Esta mesa tiene pocas plazas', tableTaken: 'Esta mesa ya está reservada a esta hora',
      availabilityError: 'No se pudo comprobar la disponibilidad'
    },
    zh: {
      open: '预订餐桌', title: '预订餐桌', intro: '请选择日期、时间和餐桌。管理员将确认预订。',
      branch: '分店', date: '日期', time: '时间', guests: '人数', name: '姓名', phone: '电话', comment: '备注',
      commentPlaceholder: '预订要求', table: '餐桌', tablesTitle: '请选择餐桌', noTables: '此时没有合适的空餐桌',
      capacity: '个座位', submit: '发送申请', sending: '发送中…', cancel: '取消', close: '关闭', loading: '正在加载餐桌布局…',
      success: '申请已发送。管理员将确认预订。', error: '预订发送失败，请重试。',
      required: '请填写姓名和电话', pastDate: '请选择今天或将来的日期', invalidPhone: '请输入有效的电话号码',
      tableRequired: '请选择餐桌', tableTooSmall: '这张餐桌座位太少', tableTaken: '这张餐桌在所选时间已被预订',
      availabilityError: '无法检查餐桌空位'
    },
    ko: {
      open: '테이블 예약', title: '테이블 예약', intro: '날짜, 시간, 테이블을 선택하세요. 관리자가 예약을 확인합니다.',
      branch: '지점', date: '날짜', time: '시간', guests: '인원', name: '이름', phone: '전화', comment: '메모',
      commentPlaceholder: '예약 요청 사항', table: '테이블', tablesTitle: '테이블 선택', noTables: '이 시간에 이용 가능한 테이블이 없습니다',
      capacity: '좌석', submit: '예약 신청', sending: '전송 중…', cancel: '취소', close: '닫기', loading: '테이블レイ아웃을 불러오는 중…',
      success: '신청이 전송되었습니다. 관리자가 예약을 확인합니다.', error: '예약을 전송하지 못했습니다. 다시 시도하세요.',
      required: '이름과 전화를 입력하세요', pastDate: '오늘 또는 미래 날짜를 선택하세요', invalidPhone: '올바른 전화번호를 입력하세요',
      tableRequired: '테이블을 선택하세요', tableTooSmall: '이 테이블의 좌석이 부족합니다', tableTaken: '이 테이블은 선택한 시간에 이미 예약되어 있습니다',
      availabilityError: '테이블 가능 여부를 확인할 수 없습니다'
    }
  };

  function text(lang, key) {
    var dictionary = PUBLIC_TEXT[lang] || PUBLIC_TEXT.en || PUBLIC_TEXT.ru;
    return dictionary[key] || (PUBLIC_TEXT.en && PUBLIC_TEXT.en[key]) || (PUBLIC_TEXT.ru && PUBLIC_TEXT.ru[key]) || key;
  }

  global.Reservations = {
    BRANCH_IDS: BRANCH_IDS,
    defaultLayout: defaultLayout,
    normalizeLayout: normalizeLayout,
    validateLayout: validateLayout,
    reservationArray: reservationArray,
    activeReservation: activeReservation,
    hasTableConflict: hasTableConflict,
    availableTables: availableTables,
    validateReservation: validateReservation,
    localDateString: localDateString,
    validDate: validDate,
    text: text
  };
})(typeof window !== 'undefined' ? window : globalThis);
