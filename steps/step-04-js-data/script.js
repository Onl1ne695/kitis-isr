/* Шаг 04 · рендер дня из данных.
 * Данные: window.SCHEDULE (подключён в index.html из ../../data/schedule.js).
 * Контракт: renderDay(dayIndex) — глобальная, рисует в #app. См. README.md.
 * Подсказки с готовыми кусками кода — в README, раздел «Подсказки». */

function renderDay(dayIndex) {
  var day = SCHEDULE.days[dayIndex];

if (!day || !day.lessons.length) {
  document.getElementById('app').innerHTML = 'Пар нет';
  return;
}

var cards = day.lessons.map(function (l) {
  var room = l.room === null ? 'Дистант' : 'ауд. ' + l.room;
  return '<div class="lesson-card">' +
    '<span class="lesson-num">' + l.badge + '</span>' +
    '<div><div class="lesson-subject">' + l.subject + '</div>' +
    '<div class="lesson-meta">' + l.start + '–' + l.end + ' · ' + l.teacher + ' · ' + room + '</div></div>' +
    '</div>';
}).join('');

document.getElementById('app').innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

renderDay(0);
// TODO 5: при открытии страницы покажи понедельник
// renderDay(0);
