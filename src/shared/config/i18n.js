import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: {
    translation: {
      lang: { label: 'Язык' },
      nav: {
        home: 'Главная',
        pagination: 'Пагинация',
        modal: 'Модалка',
        map: 'Карта',
        cart: 'Корзина',
        store: 'Стор',
      },
      home: {
        title: 'Input, Button, Form',
        inputLabel: 'Поиск',
        inputPlaceholder: 'Введите текст',
        submit: 'Отправить',
        current: 'Отправленное значение',
      },
      pagination: { title: 'Pagination', prev: 'Назад', next: 'Вперёд', item: 'Элемент', showing: 'Показано' },
      modal: {
        title: 'Modal',
        open: 'Открыть окно',
        close: 'Закрыть',
        content: 'Это содержимое через children.',
      },
      map: {
        title: '2GIS Map',
        label: 'Место',
        placeholder: 'Новосибирск',
        search: 'Найти',
        loading: 'Загрузка карты...',
      },
      cart: {
        title: 'Корзина',
        add: 'В корзину',
        items: 'В корзине',
        empty: 'Корзина пуста',
        total: 'Итого',
        clear: 'Очистить',
        remove: 'Убрать товар',
      },
      products: {
        keyboard: 'Клавиатура',
        mouse: 'Мышь',
        monitor: 'Монитор',
        headphones: 'Наушники',
      },
      store: {
        title: 'Store',
        locale: 'Язык',
        status: 'Статус',
        place: 'Место',
        toggle: 'Переключить язык',
      },
    },
  },
  en: {
    translation: {
      lang: { label: 'Language' },
      nav: {
        home: 'Home',
        pagination: 'Pagination',
        modal: 'Modal',
        map: 'Map',
        cart: 'Cart',
        store: 'Store',
      },
      home: {
        title: 'Input, Button, Form',
        inputLabel: 'Search',
        inputPlaceholder: 'Enter text',
        submit: 'Submit',
        current: 'Submitted value',
      },
      pagination: { title: 'Pagination', prev: 'Previous', next: 'Next', item: 'Item', showing: 'Showing' },
      modal: {
        title: 'Modal',
        open: 'Open modal',
        close: 'Close',
        content: 'This content is passed via children.',
      },
      map: {
        title: '2GIS Map',
        label: 'Place',
        placeholder: 'Novosibirsk',
        search: 'Search',
        loading: 'Loading map...',
      },
      cart: {
        title: 'Cart',
        add: 'Add to cart',
        items: 'In cart',
        empty: 'Cart is empty',
        total: 'Total',
        clear: 'Clear',
        remove: 'Remove item',
      },
      products: {
        keyboard: 'Keyboard',
        mouse: 'Mouse',
        monitor: 'Monitor',
        headphones: 'Headphones',
      },
      store: {
        title: 'Store',
        locale: 'Locale',
        status: 'Status',
        place: 'Place',
        toggle: 'Toggle language',
      },
    },
  },
};

const lng = localStorage.getItem('locale') || 'ru';

i18n.use(initReactI18next).init({
  resources,
  lng,
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
});

export default i18n;
