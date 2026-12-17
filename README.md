# UI Kit HEXLET

UI-кит на React + Vite с архитектурой FSD.

## Стек технологий

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat&logo=reactrouter&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=flat)
![i18next](https://img.shields.io/badge/i18next-26A69A?style=flat&logo=i18next&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide-000000?style=flat&logo=lucide&logoColor=white)
![2GIS](https://img.shields.io/badge/2GIS-00A54F?style=flat)


## Demo

**[Открыть Live Demo](https://uikit-qsor.vercel.app/)**

Интерактивная демонстрация проекта с возможностью протестировать компоненты и функциональность приложения прямо в браузере.


## Компоненты

Расположены в `src/shared/ui`:

- **Button** — кнопка с loading и иконками.
- **Input** — поле ввода с label, иконкой и ошибкой.
- **Form** — обёртка формы.
- **Pagination** — пагинация с номерами и стрелками.
- **Modal** — модальное окно с порталом и закрытием.
- **Map2Gis** — карта 2GIS с маркером.

## Страницы

| Путь | Описание |
|---|---|
| `/` | Input, Button, Form |
| `/pagination` | Пагинация с 47 элементами |
| `/modal` | Modal |
| `/map` | 2GIS Geocoder и карта |
| `/store` | Zustand Store |
| `/cart` | Корзина товаров |

## Корзина

- 4 тестовых товара.
- Добавление товаров в корзину.
- Изменение количества через `+` и `−`.
- Удаление отдельных товаров.
- Очистка корзины.
- Автоматический подсчёт общей стоимости.
- Счётчик товаров в навигации.

Состояние корзины и действия хранятся в Zustand.

## Пагинация

- 47 тестовых элементов.
- По 5 элементов на странице.
- Переключение между страницами.
- Отображение текущего диапазона элементов.

## Структура

```text
src/
├── app/        # Вход, роуты, стили
├── entities/   # Сущности и модели
├── pages/      # Страницы
├── widgets/    # Навигация, переключатель языка
└── shared/     # API, config, lib, store, ui
