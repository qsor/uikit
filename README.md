
# UI Kit  Hexlet

Учебный UI-кит на React + Vite с архитектурой FSD.

## Стек

- React + Vite
- JavaScript
- React Router DOM
- Zustand
- i18next (RU / EN)
- lucide-react
- 2GIS MapGL JS API
- 2GIS Geocoder API

## Компоненты

Расположены в `src/shared/ui`:

- **Button** — кнопка с loading и иконками.
- **Input** — поле ввода с label, иконкой и ошибкой.
- **Form** — обёртка формы.
- **Pagination** — пагинация с номерами и стрелками.
- **Modal** — модальное окно с порталом и закрытием.
- **Map2Gis** — карта 2GIS с маркером.

## Маршруты

| Путь | Описание |
|---|---|
| `/` | Input, Button, Form |
| `/pagination` | Pagination |
| `/modal` | Modal |
| `/map` | 2GIS Geocoder и карта |
| `/store` | Zustand Store |

## Структура

```text
src/
├── app/       # Вход, роуты, стили
├── pages/     # Страницы
├── widgets/   # Навигация, переключатель языка
└── shared/    # API, config, lib, store, ui
```

## 2GIS

`useEffect + fetch` → Geocoder API → координаты `lat/lon` → Zustand → карта с маркером.

Запросы отменяются через `AbortController`.

API-ключ: [2GIS Developer](https://dev.2gis.ru)

Необходимые продукты:
- MapGL JS API
- Geocoder API

## Запуск

```bash
npm install
cp .env.example .env
```

В `.env` api 2gis:

```env
VITE_2GIS_KEY=your_api_key
```

run :

```bash
npm run dev
```

## Дизайн

- Светлая тема.
- Серые кнопки.
- Pill-скругления.
- Цвета и тема через CSS-переменные в `src/app/styles/index.css`.

[GitHub](https://github.com/qsor)
