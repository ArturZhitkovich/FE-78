// Практика к главе 15. Условия, примеры и подсказки — в react-start.md, раздел 15.10.
// Проверка всех задач:  node --test
// Проверка одной:       node --test --test-name-pattern="Задача 1:"

// Готовые классы для задач 3, 12 и 13: new Queue(), new Heap(compare)
import { Heap, Queue } from './structures.mjs';

// ---------- Уровень 1. Разминка ----------

// Задача 1: Гости на вечеринке (Set)
export const missingGuests = (invited, came) => {
  // ваш код
  const arrivedSet = new Set(came)

  return invited.filter((guest) => !arrivedSet.has(guest))
};

// Задача 2: Чек из магазина (Map)
export const countItems = (items) => {
  // ваш код
  const cart = new Map()

  items.forEach(item => {
    cart.set(item, (cart.get(item) ?? 0) + 1)

    // const hasInCart = cart.has(item)

    // if (hasInCart) {
    //   const cartItem = cart.get(item); // 1

    //   cart.set(item, cartItem + 1) // 2
    // } else {
    //   cart.set(item, 1)
    // }
  });

  return cart
};

// Задача 3: Горка в аквапарке (очередь)
export const slideOrder = (children) => {
  // ваш код
  // const sorted = children.sort((a, b) => a.rides - b.rides); // O(n log n)
  // return sorted.map(child => child.name); // O(n)

  const queuee = new Queue();
  const result = [];

  for (const child of children) {
    queuee.enqueue({...child});
  }


  // Пока очередь не пуста, пускае детей на горку 
  while(queuee.size > 0) {
    const current = queuee.dequeue() // достаем первого из очереди 
    current.rides -= 1;

    if (current.rides > 0) {
      queuee.enqueue(current) // Еще хочте 
    } else {
      result.push(current.name)
    }
  }

  return result;
   // O(n log n)
};

// ---------- Уровень 2. Уже интереснее ----------

// Задача 4: Скобки в редакторе кода (стек)
export const isBalanced = (code) => {
  const stack = [];
  const pairs = {
    ')': '(',
    ']': '[',
    '}': '{'
  }

  const openBrackets = new Set(['(', '[', '{']);

  for (const char of code) {
    if (openBrackets.has(char)) { // '(', '[', '{'
      stack.push(char);
    } else if (char in pairs) {
      // если стек пустой 
      if (stack.length === 0 ) return false
      if (stack.pop() !== pairs[char]) return false
    }
  }

  return stack.length === 0;
};

// Задача 5: Кнопки «Назад» и «Вперёд» (два стека)
export class BrowserHistory {
  constructor(homepage) {
    // ваш код
  }

  visit(url) {
    // ваш код
  }

  back() {
    // ваш код
  }

  forward() {
    // ваш код
  }
}

// Задача 6: Подарочный сертификат (Map)
export const findPair = (prices, amount) => {
  // ваш код

  const seen = new Map(); // { 700: 0, 1200: 1,   } 
              //2, 300
  for (const [i, price] of prices.entries()) {
    const rest = amount - price; // 1200

    if (seen.has(rest)) return [seen.get(rest), i] 
    seen.set(price, i);
  }

  return null
};

// Задача 7: В какой версии сломали (бинарный поиск)
export const firstBadVersion = (total, isBad) => {
  // ваш код
};

// Задача 8: Общая лента двух блогов (два указателя)
export const mergeFeeds = (first, second) => {
  // ваш код
};

// Задача 9: Не считать корзину дважды (WeakMap)
export const memoizeByObject = (fn) => {
  // ваш код
};

// ---------- Уровень 3. Как на собеседовании ----------

// Задача 10: Комментарии с ответами (дерево и Map)
export const buildCommentTree = (comments) => {
  // ваш код
};

// Задача 11: Недавно просмотренные товары (Set или Map)
export class RecentlyViewed {
  constructor(limit) {
    // ваш код
  }

  view(product) {
    // ваш код
  }

  list() {
    // ваш код
  }
}

// Задача 12: Приёмный покой (куча)
export class EmergencyRoom {
  arrive(name, priority) {
    // ваш код
  }

  next() {
    // ваш код
  }
}

// Задача 13: Маршрут в метро (обход в ширину)
export const findRoute = (metro, from, to) => {
  // ваш код
};
