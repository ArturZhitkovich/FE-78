import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BrowserHistory,
  EmergencyRoom,
  RecentlyViewed,
  buildCommentTree,
  countItems,
  findPair,
  findRoute,
  firstBadVersion,
  isBalanced,
  memoizeByObject,
  mergeFeeds,
  missingGuests,
  slideOrder,
} from './tasks.mjs';

test('Задача 1: Гости на вечеринке', () => {
  assert.deepEqual(missingGuests(['Аня', 'Борис', 'Вера', 'Глеб'], ['Вера', 'Аня', 'Вера']), ['Борис', 'Глеб']);
  assert.deepEqual(missingGuests(['Аня'], ['Аня']), []);
  assert.deepEqual(missingGuests(['Аня', 'Борис'], []), ['Аня', 'Борис']);
});

test('Задача 2: Чек из магазина', () => {
  assert.deepEqual(
    countItems(['молоко', 'хлеб', 'молоко', 'яблоко', 'молоко']),
    new Map([['молоко', 3], ['хлеб', 1], ['яблоко', 1]]),
  );
  assert.deepEqual(countItems([]), new Map());
});

test('Задача 3: Горка в аквапарке', () => {
  const children = [
    { name: 'Аня', rides: 2 },
    { name: 'Борис', rides: 1 },
    { name: 'Вера', rides: 3 },
  ];
  const copy = structuredClone(children);
  assert.deepEqual(slideOrder(children), ['Борис', 'Аня', 'Вера']);
  assert.deepEqual(children, copy, 'исходные данные менять нельзя');
  assert.deepEqual(slideOrder([]), []);
});

test('Задача 4: Скобки в редакторе кода', () => {
  assert.equal(isBalanced('const a = [1, (2 + 3)];'), true);
  assert.equal(isBalanced('foo(bar[0)]'), false);
  assert.equal(isBalanced('if (a) {'), false);
  assert.equal(isBalanced(')('), false);
  assert.equal(isBalanced('без скобок'), true);
});

test('Задача 5: Кнопки «Назад» и «Вперёд»', () => {
  const history = new BrowserHistory('ya.ru');
  assert.equal(history.back(), 'ya.ru');
  history.visit('habr.com');
  history.visit('github.com');
  assert.equal(history.back(), 'habr.com');
  assert.equal(history.back(), 'ya.ru');
  assert.equal(history.forward(), 'habr.com');
  history.visit('mdn.io');
  assert.equal(history.forward(), 'mdn.io');
  assert.equal(history.back(), 'habr.com');
});

test('Задача 6: Подарочный сертификат', () => {
  assert.deepEqual(findPair([700, 1200, 300, 1800], 1500), [1, 2]);
  assert.equal(findPair([500, 900], 1000), null);
  assert.deepEqual(findPair([500, 900, 500], 1000), [0, 2]);
});

test('Задача 7: В какой версии сломали', () => {
  for (let bad = 1; bad <= 100; bad++) {
    let checks = 0;
    const isBad = (version) => {
      checks++;
      return version >= bad;
    };
    assert.equal(firstBadVersion(100, isBad), bad);
    assert.ok(checks <= 7, `слишком много проверок: ${checks}`);
  }
});

test('Задача 8: Общая лента двух блогов', () => {
  const react = { title: 'React 19', date: '2026-03-10' };
  const css = { title: 'CSS Grid', date: '2026-01-05' };
  const vite = { title: 'Vite 8', date: '2026-02-20' };
  const sameDay = { title: 'Redux', date: '2026-03-10' };
  assert.deepEqual(mergeFeeds([react, css], [vite]), [react, vite, css]);
  assert.deepEqual(mergeFeeds([react], [sameDay]), [react, sameDay]);
  assert.deepEqual(mergeFeeds([], [vite, css]), [vite, css]);
});

test('Задача 9: Не считать корзину дважды', () => {
  let calls = 0;
  const getTotal = memoizeByObject((cart) => {
    calls++;
    return cart.items.reduce((sum, item) => sum + item.price, 0);
  });
  const cart = { items: [{ price: 100 }, { price: 250 }] };
  assert.equal(getTotal(cart), 350);
  assert.equal(getTotal(cart), 350);
  assert.equal(calls, 1);

  const empty = { items: [] };
  assert.equal(getTotal(empty), 0);
  assert.equal(getTotal(empty), 0);
  assert.equal(calls, 2, 'результат 0 тоже нужно запомнить');
});

test('Задача 10: Комментарии с ответами', () => {
  // Ответ id: 2 пришёл раньше своего родителя
  const comments = [
    { id: 2, parentId: 1, text: 'Согласен' },
    { id: 1, parentId: null, text: 'Отличная статья!' },
    { id: 3, parentId: null, text: 'А где код?' },
    { id: 4, parentId: 2, text: 'И я' },
  ];
  const copy = structuredClone(comments);
  assert.deepEqual(buildCommentTree(comments), [
    {
      id: 1, parentId: null, text: 'Отличная статья!', replies: [
        { id: 2, parentId: 1, text: 'Согласен', replies: [
          { id: 4, parentId: 2, text: 'И я', replies: [] },
        ] },
      ],
    },
    { id: 3, parentId: null, text: 'А где код?', replies: [] },
  ]);
  assert.deepEqual(comments, copy, 'исходные данные менять нельзя');
});

test('Задача 11: Недавно просмотренные товары', () => {
  const recent = new RecentlyViewed(3);
  assert.deepEqual(recent.list(), []);
  for (const product of ['чайник', 'лампа', 'плед', 'чайник', 'кружка']) recent.view(product);
  assert.deepEqual(recent.list(), ['кружка', 'чайник', 'плед']);
});

test('Задача 12: Приёмный покой', () => {
  const room = new EmergencyRoom();
  assert.equal(room.next(), null);
  room.arrive('Иван, насморк', 5);
  room.arrive('Ольга, перелом', 2);
  room.arrive('Пётр, ожог', 2);
  room.arrive('Анна, сердце', 1);
  assert.equal(room.next(), 'Анна, сердце');
  assert.equal(room.next(), 'Ольга, перелом');
  assert.equal(room.next(), 'Пётр, ожог');
  assert.equal(room.next(), 'Иван, насморк');
  assert.equal(room.next(), null);
});

test('Задача 13: Маршрут в метро', () => {
  const metro = {
    Парк: ['Музей', 'Стадион'],
    Музей: ['Парк', 'Театр'],
    Стадион: ['Парк', 'Рынок'],
    Рынок: ['Стадион', 'Вокзал'],
    Театр: ['Музей', 'Вокзал'],
    Вокзал: ['Театр', 'Рынок', 'Аэропорт'],
    Аэропорт: ['Вокзал'],
    Депо: [],
  };
  assert.deepEqual(findRoute(metro, 'Парк', 'Театр'), ['Парк', 'Музей', 'Театр']);
  assert.deepEqual(findRoute(metro, 'Парк', 'Парк'), ['Парк']);
  assert.equal(findRoute(metro, 'Парк', 'Депо'), null);

  // Кратчайших маршрутов два — подходит любой
  const route = findRoute(metro, 'Парк', 'Аэропорт');
  assert.equal(route.length, 5);
  assert.equal(route[0], 'Парк');
  assert.equal(route.at(-1), 'Аэропорт');
  for (let i = 1; i < route.length; i++) assert.ok(metro[route[i - 1]].includes(route[i]));
});
