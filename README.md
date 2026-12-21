# 🎠 Hero Slider

Лёгкий vanilla-JS слайдер для hero-секции сайта. Без зависимостей, с автопрокруткой, свайпом, клавиатурной навигацией, доступностью и поддержкой `prefers-reduced-motion`.

[![Vanilla JS](https://img.shields.io/badge/vanilla-JS-F7DF1E?logo=javascript&logoColor=black)](#)
[![No dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](#-лицензия)
[![Size](https://img.shields.io/badge/size-~4%20KB-blue)](#)

---

## 📑 Содержание

- [Возможности](#-возможности)
- [Демо](#-демо)
- [Структура проекта](#-структура-проекта)
- [Установка](#-установка)
- [Быстрый старт](#-быстрый-старт)
- [Разметка](#-разметка)
- [Конфигурация](#-конфигурация)
- [API](#-api)
- [События](#-события)
- [Кастомизация](#-кастомизация)
- [Доступность](#-доступность)
- [Браузеры](#-браузеры)
- [FAQ](#-faq)
- [Лицензия](#-лицензия)

---

## ✨ Возможности

| Функция | По умолчанию | Настройка |
|---|---|---|
| Автопрокрутка | ✅ | `autoplay`, `interval` |
| Пауза при наведении | ✅ | `pauseOnHover` |
| Пауза при фокусе | ✅ | `pauseOnFocus` |
| Зацикливание | ✅ | `loop` |
| Свайп на тач | ✅ | `swipe` |
| Стрелки клавиатуры ← → | ✅ | `keyboard` |
| Точки-индикаторы | ✅ | авто |
| Стрелки влево/вправо | ✅ | — |
| Пауза при скрытой вкладке | ✅ | — |
| `prefers-reduced-motion` | ✅ | — |
| Тёмная/светлая тема | ✅ | CSS-переменные |

**Без библиотек. Без сборки. Без зависимостей.**

---

## 🎬 Демо

Откройте `index.html` в браузере — увидите слайдер с тремя слайдами, автопрокруткой, стрелками, точками и свайпом.

---

## 📁 Структура проекта

```
hero-slider/
├── index.html              # Демо-страница
├── css/
│   └── slider.css          # Все стили слайдера
├── js/
│   ├── slider.config.js    # Конфигурация (правьте только здесь)
│   └── slider.js           # Логика слайдера
└── README.md               # Этот файл
```

---

## 📦 Установка

### Вариант 1 — скачать папку

Скопируйте папку `hero-slider/` в свой проект.

### Вариант 2 — вручную

Создайте три файла:

- `css/slider.css`
- `js/slider.config.js`
- `js/slider.js`

Скопируйте в них код из соответствующих файлов репозитория.

### Подключение

**Порядок важен:** конфиг до логики.

```html
<link rel="stylesheet" href="css/slider.css">
...
<script src="js/slider.config.js"></script>
<script src="js/slider.js"></script>
```

---

## 🚀 Быстрый старт

Минимальный пример:

```html
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Мой слайдер</title>
  <link rel="stylesheet" href="css/slider.css">
</head>
<body>

  <section class="hero-slider" id="heroSlider"
           role="region"
           aria-roledescription="карусель"
           aria-label="Слайдер">

    <div class="hero-slider__track">

      <div class="hero-slide is-active">
        <div class="hero-slide__inner">
          <h1>Первый слайд</h1>
          <p>Описание</p>
          <div class="hero-actions">
            <a href="#" class="btn-primary">Кнопка</a>
          </div>
        </div>
      </div>

      <div class="hero-slide">
        <div class="hero-slide__inner">
          <h2 class="hero-slide__title">Второй слайд</h2>
          <p>Описание</p>
        </div>
      </div>

    </div>

    <button class="hero-slider__arrow hero-slider__arrow--prev" type="button" aria-label="Предыдущий слайд">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    </button>
    <button class="hero-slider__arrow hero-slider__arrow--next" type="button" aria-label="Следующий слайд">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>

    <div class="hero-slider__dots" role="tablist" aria-label="Навигация по слайдам"></div>

  </section>

  <script src="js/slider.config.js"></script>
  <script src="js/slider.js"></script>

</body>
</html>
```

Точки создаются автоматически — контейнер `.hero-slider__dots` должен быть пустым.

---

## 🏗 Разметка

### Обязательные элементы

| Селектор | Обязателен | Назначение |
|---|---|---|
| `.hero-slider` + `id="heroSlider"` | ✅ | Корень, точка входа |
| `.hero-slider__track` | ✅ | Обёртка слайдов |
| `.hero-slide` | ✅ (≥2) | Слайды |
| `.hero-slide.is-active` | ✅ (1 шт.) | Активный слайд при загрузке |
| `.hero-slider__dots` | ✅ | Контейнер для точек |

### Опциональные

| Селектор | Назначение |
|---|---|
| `.hero-slider__arrow--prev` | Стрелка назад |
| `.hero-slider__arrow--next` | Стрелка вперёд |

Без стрелок работают свайп (на мобильных) и клавиатура.

### Правила контента

- **Один `<h1>` на страницу** — только на первом слайде. На остальных — `<h2 class="hero-slide__title">`.
- **3–7 слайдов** — оптимально. Больше — пользователь не долистает.
- **Краткий текст** — 1–2 предложения, до 2 кнопок.

### Добавление / удаление слайда

- **Добавить:** скопировать `<div class="hero-slide">…</div>` внутри `.hero-slider__track`.
- **Удалить:** убрать `<div class="hero-slide">`. Точки пересоздадутся автоматически.
- **Порядок:** переставить `<div class="hero-slide">` внутри трека.

---

## ⚙️ Конфигурация

Все настройки — в `js/slider.config.js`:

```js
window.HERO_SLIDER_CONFIG = {
  autoplay: true,
  interval: 6000,
  pauseOnHover: true,
  pauseOnFocus: true,
  loop: true,
  swipe: true,
  keyboard: true,
  startIndex: 0
};
```

### Параметры

| Параметр | Тип | По умолч. | Описание |
|---|---|---|---|
| `autoplay` | `Boolean` | `true` | Автопрокрутка |
| `interval` | `Number` | `6000` | Интервал в мс (мин. 2000) |
| `pauseOnHover` | `Boolean` | `true` | Пауза при наведении курсора |
| `pauseOnFocus` | `Boolean` | `true` | Пауза при фокусе (клавиатура) |
| `loop` | `Boolean` | `true` | Зацикливание |
| `swipe` | `Boolean` | `true` | Свайп на тач-устройствах |
| `keyboard` | `Boolean` | `true` | Стрелки ← → на клавиатуре |
| `startIndex` | `Number` | `0` | Стартовый слайд (0-based) |

### Примеры

**Только ручное управление:**
```js
window.HERO_SLIDER_CONFIG = {
  autoplay: false
};
```

**Медленный и без зацикливания:**
```js
window.HERO_SLIDER_CONFIG = {
  autoplay: true,
  interval: 10000,
  loop: false
};
```

**Начинать со второго слайда:**
```js
window.HERO_SLIDER_CONFIG = {
  startIndex: 1
};
```

---

## 🔌 API

После инициализации доступен объект `window.BPSlider`:

```js
BPSlider.next();      // → следующий слайд
BPSlider.prev();      // → предыдущий
BPSlider.goTo(2);     // → к индексу 2 (0-based)
BPSlider.getIndex();  // → текущий индекс
BPSlider.getTotal();  // → всего слайдов
BPSlider.pause();     // → пауза автопрокрутки
BPSlider.resume();    // → возобновить
BPSlider.destroy();   // → остановить и удалить точки
```

### Методы

| Метод | Аргументы | Возвращает | Описание |
|---|---|---|---|
| `next()` | — | `void` | Следующий слайд |
| `prev()` | — | `void` | Предыдущий |
| `goTo(i)` | `i: number` | `void` | К индексу `i` |
| `getIndex()` | — | `number` | Текущий индекс |
| `getTotal()` | — | `number` | Всего слайдов |
| `pause()` | — | `void` | Пауза |
| `resume()` | — | `void` | Продолжить |
| `destroy()` | — | `void` | Остановить, очистить |

### Примеры

**Кнопка «В начало»:**
```html
<button onclick="BPSlider.goTo(0)">В начало</button>
```

**Синхронизация с табами:**
```js
document.querySelectorAll('[data-slide]').forEach(tab => {
  tab.addEventListener('click', () => {
    BPSlider.goTo(+tab.dataset.slide);
  });
});
```

**Собственная кнопка паузы:**
```html
<button id="pauseBtn">Пауза</button>
<script>
  let paused = false;
  document.getElementById('pauseBtn').addEventListener('click', (e) => {
    paused = !paused;
    e.target.textContent = paused ? 'Продолжить' : 'Пауза';
    paused ? BPSlider.pause() : BPSlider.resume();
  });
</script>
```

---

## 📡 События

Слайдер генерирует событие `slider:change` после каждой смены слайда.

```js
document.getElementById('heroSlider')
  .addEventListener('slider:change', (e) => {
    console.log('Слайд:', e.detail.index, 'из', e.detail.total);
  });
```

### `slider:change`

| Поле | Тип | Описание |
|---|---|---|
| `detail.index` | `number` | Индекс текущего слайда (0-based) |
| `detail.total` | `number` | Всего слайдов |

---

## 🎨 Кастомизация

### CSS-переменные

Переопределите в своём CSS **после** подключения `slider.css`:

```css
:root{
  --hero-from: #0A2540;          /* фон hero (начало градиента) */
  --hero-to: #123a5e;            /* фон hero (конец градиента) */
  --hero-text: #ffffff;          /* цвет текста */
  --hero-text-soft: rgba(255,255,255,.85);  /* цвет описания */
  --hero-glow: rgba(255,107,53,.18);        /* декоративное свечение */
  --accent: #FF6B35;             /* акцент (кнопки, точки) */
  --accent-hover: #e85a28;       /* акцент при hover */
  --slider-fade: .6s;            /* скорость смены слайдов */
  --slider-maxw: 1200px;         /* максимальная ширина контента */
}
```

### Тёмная тема

```css
[data-theme="dark"] .hero-slider{
  --hero-from: #08131f;
  --hero-to: #0d1b2a;
  --accent: #FF7A45;
}
```

### Без анимации (мгновенная смена)

```css
.hero-slide{
  transition: visibility 0s;
}
```

### Скрыть стрелки

```css
.hero-slider__arrow{
  display: none;
}
```

### Скрыть точки

```css
.hero-slider__dots{
  display: none;
}
```

### Кастомные точки

```css
.hero-slider__dot{
  width: 32px;
  height: 4px;
  border-radius: 2px;
}
.hero-slider__dot.is-active{
  width: 48px;
}
```

---

## ♿ Доступность

Слайдер следует рекомендациям WAI-ARIA:

- `role="region"` + `aria-roledescription="карусель"` на корне.
- `role="group"` + `aria-label="N из M"` на слайде.
- `aria-hidden="true"` на неактивных слайдах.
- `aria-label` на стрелках.
- `role="tab"` + `aria-selected` на точках.
- Клавиатура: `←` / `→` при фокусе на слайдере (`tabindex="0"`).
- `prefers-reduced-motion` — отключает автопрокрутку и анимацию.

### Клавиатурная навигация

| Клавиша | Действие |
|---|---|
| `Tab` | Фокус на слайдер / стрелки / точки |
| `←` | Предыдущий слайд |
| `→` | Следующий слайд |
| `Enter` / `Space` | Активация кнопки/точки |

### Чек-лист перед публикацией

- [ ] Все слайды имеют `aria-label="N из M"`.
- [ ] Точки имеют `aria-selected="true/false"`.
- [ ] Стрелки доступны с клавиатуры.
- [ ] Контраст точек и стрелок к фону — WCAG AA.
- [ ] С `prefers-reduced-motion: reduce` нет автопрокрутки.

---

## 🌐 Браузеры

| Браузер | Версия |
|---|---|
| Chrome / Edge | 51+ |
| Firefox | 55+ |
| Safari | 12.1+ |
| iOS Safari | 12.2+ |
| Android Chrome | 51+ |
| Opera | 38+ |

**Не поддерживается:** IE11.

---

## ❓ FAQ

<details>
<summary><strong>Можно ли использовать без автопрокрутки?</strong></summary>

Да: `autoplay: false` в конфиге.
</details>

<details>
<summary><strong>Как отключить свайп?</strong></summary>

`swipe: false` в конфиге.
</details>

<details>
<summary><strong>Как сделать, чтобы слайды не зацикливались?</strong></summary>

`loop: false` в конфиге.
</details>

<details>
<summary><strong>Почему текст «всплывает»?</strong></summary>

В CSS был `transform: translateY(24px)`. В текущей версии используется только `opacity` — текст не двигается.
</details>

<details>
<summary><strong>Можно ли несколько слайдеров на одной странице?</strong></summary>

Текущая версия — один слайдер (`#heroSlider`). Для нескольких — клонируйте модуль и передавайте `root` аргументом.
</details>

<details>
<summary><strong>Как добавить стрелки на мобильных?</strong></summary>

```css
@media (max-width: 860px){
  .hero-slider__arrow{ display: inline-flex; }
}
```
</details>

<details>
<summary><strong>Как интегрировать с React / Vue?</strong></summary>

Слайдер — vanilla JS. В React/Vue оберните в компонент и вызывайте `BPSlider.goTo()` из хуков/методов.
</details>

<details>
<summary><strong>Как добавить прогресс-бар автопрокрутки?</strong></summary>

Добавьте `<div class="hero-slider__progress"></div>` после `.hero-slider__track`:

```css
.hero-slider__progress{
  position: absolute;
  bottom: 0; left: 0;
  height: 3px;
  width: 0;
  background: var(--accent);
  transition: width linear;
  z-index: 3;
}
```

И в `startAutoplay()` в `slider.js`:

```js
var bar = sliderRoot.querySelector('.hero-slider__progress');
if (bar) {
  bar.style.transition = 'none';
  bar.style.width = '0';
  requestAnimationFrame(function(){
    bar.style.transition = 'width ' + cfg.interval + 'ms linear';
    bar.style.width = '100%';
  });
}
```
</details>

<details>
<summary><strong>Почему не работает в приватном режиме Safari?</strong></summary>

Слайдер не использует `localStorage`, должен работать. Проверьте консоль — возможно, конфликт со сторонними расширениями.
</details>

---

## 🛠 Устранение неполадок

| Проблема | Причина | Решение |
|---|---|---|
| Слайдер не инициализируется | Нет `#heroSlider` | Проверить id |
| Только 1 слайд | Один `.hero-slide` | Добавить ≥2 |
| Автопрокрутка не работает | `autoplay: false` или reduced-motion | Проверить конфиг и ОС |
| Точки не появляются | Нет `.hero-slider__dots` | Добавить контейнер |
| Не работает свайп | `swipe: false` или десктоп | Проверить конфиг и устройство |
| Клавиатура не работает | Нет фокуса на слайдере | Нажать `Tab` до слайдера |
| Слайды «дёргаются» | Разная высота | `min-height` на `.hero-slider` |

### Отладка в Console

```js
typeof BPSlider                           // 'object' — ок
document.querySelectorAll('.hero-slide').length
BPSlider.getIndex()
BPSlider.next()
```

---

## 📊 Производительность

| Показатель | Значение |
|---|---|
| Размер JS | ~4 KB (несжатый) |
| Размер CSS | ~3 KB |
| Зависимости | 0 |
| Reflow при смене | Нет |
| Анимация | только `opacity` (GPU) |

### Рекомендации

- 3–7 слайдов оптимально.
- Изображения: `loading="lazy"` (кроме первого слайда).
- Не использовать видео внутри слайдов — все грузятся сразу.

---

## 📝 Changelog

### v1.0 (2026)
- Первая версия.
- Автопрокрутка, свайп, клавиатура.
- Пауза при hover / focus / скрытой вкладке.
- Зацикливание.
- Точки-индикаторы (авто).
- Тёмная/светлая тема.
- `prefers-reduced-motion`.
- API `window.BPSlider`.
- Конфиг через `window.HERO_SLIDER_CONFIG`.
- Событие `slider:change`.

---

## 🤝 Вклад

Pull requests приветствуются. Для крупных изменений — сначала откройте issue.

---

## 📄 Лицензия

MIT. Свободно использовать в коммерческих и личных проектах.

```
MIT License

Copyright (c) 2026 Hero Slider

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

**Hero Slider v1.0** · 2026
