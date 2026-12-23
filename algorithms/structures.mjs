// Готовые структуры данных из главы 15 (разделы 15.3 и 15.7)

export class Queue {
  #head = null; // кто первый
  #tail = null; // кто последний
  size = 0;

  // Встать в конец очереди
  enqueue(value) {
    const node = { value, next: null };
    if (this.#tail) this.#tail.next = node;
    else this.#head = node;
    this.#tail = node;
    this.size++;
  }

  // Забрать первого
  dequeue() {
    if (!this.#head) return undefined;
    const { value, next } = this.#head;
    this.#head = next;
    if (!next) this.#tail = null;
    this.size--;
    return value;
  }
}

export class Heap {
  #items = [];
  #compare;

  // compare как в sort: отрицательное число — a важнее b
  constructor(compare = (a, b) => a - b) {
    this.#compare = compare;
  }

  get size() {
    return this.#items.length;
  }

  peek() {
    return this.#items[0];
  }

  // Кладём в конец и поднимаем, пока элемент важнее родителя
  push(value) {
    this.#items.push(value);
    let i = this.#items.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.#compare(this.#items[i], this.#items[parent]) >= 0) break;
      this.#swap(i, parent);
      i = parent;
    }
  }

  // Забираем верхний, на его место ставим последний и опускаем
  pop() {
    if (this.size === 0) return undefined;
    const top = this.#items[0];
    const last = this.#items.pop();
    if (this.size === 0) return top;

    this.#items[0] = last;
    let i = 0;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let best = i;
      if (left < this.size && this.#compare(this.#items[left], this.#items[best]) < 0) best = left;
      if (right < this.size && this.#compare(this.#items[right], this.#items[best]) < 0) best = right;
      if (best === i) return top;
      this.#swap(i, best);
      i = best;
    }
  }

  #swap(a, b) {
    [this.#items[a], this.#items[b]] = [this.#items[b], this.#items[a]];
  }
}
