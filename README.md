# KISP-25-Rebrov-Erhan

Репозиторий с выполненными практическими работами №1–5 и конспектом к лекционному заданию №1 по курсу **React Native / Expo Router**.

- **Источник туториала:** [Expo Docs — Build an app tutorial](https://docs.expo.dev/tutorial/introduction/)
- **Шпаргалка по Markdown:** [Skillbox — Язык разметки Markdown](https://skillbox.ru/media/code/yazyk-razmetki-markdown-shpargalka-po-sintaksisu-s-primerami/)

---

## Содержание

1. [Структура репозитория](#структура-репозитория)
2. [Выполненные практические работы](#выполненные-практические-работы)
3. [Запуск проекта локально](#запуск-проекта-локально)
4. [Лекционное задание № 1 — Конспект Expo Tutorial](#лекционное-задание--1--конспект-expo-tutorial)
   - [1. Introduction (Введение)](#1-introduction-введение)
   - [2. Create your first app (Создание первого приложения)](#2-create-your-first-app-создание-первого-приложения)
   - [3. Add navigation (Добавление навигации)](#3-add-navigation-добавление-навигации)
   - [4. Build a screen (Верстка экрана)](#4-build-a-screen-верстка-экрана)
   - [5. Use an image picker (Выбор изображений)](#5-use-an-image-picker-выбор-изображений)
   - [6. Create a modal (Модальное окно)](#6-create-a-modal-модальное-окно)
   - [7. Add gestures (Жесты и анимации)](#7-add-gestures-жесты-и-анимации)
   - [8. Take a screenshot (Создание скриншота)](#8-take-a-screenshot-создание-скриншота)
   - [9. Handle platform differences (Различия платформ)](#9-handle-platform-differences-различия-платформ)
   - [10. Configure status bar, splash screen and app icon](#10-configure-status-bar-splash-screen-and-app-icon)
   - [11. Learning resources (Полезные ресурсы)](#11-learning-resources-полезные-ресурсы)

---

## Структура репозитория

- [`StickerSmash/`](./StickerSmash/) — кроссплатформенное приложение на Expo (React Native + TypeScript).
- [`PR5_FUNCTIONAL_PLAN.md`](./PR5_FUNCTIONAL_PLAN.md) — таблица планирования функционала ПО (`as is | to be`) к ПР №5.

## Выполненные практические работы

- [x] **ПР №1** — создан Expo-проект `StickerSmash`, настроена навигация (`expo-router`), добавлены базовые экраны и компоненты (`ImageViewer`, `Button`).
- [x] **ПР №2** — подключён `expo-image-picker`, созданы модальное окно (`EmojiPicker`, `EmojiList`), кнопки (`CircleButton`, `IconButton`), жесты (`EmojiSticker`) и сохранение скриншота.
- [x] **ПР №3** — добавлена поддержка Web/Mobile при сохранении скриншота (`dom-to-image` и `react-native-view-shot`) и третья вкладка **`time.tsx`** с временем и датой в формате `ДД_ММ_ГГГГ`.
- [x] **ПР №4** — разработана начальная страница приложения (`src/app/(tabs)/start.tsx`) и обновлён экран `about.tsx`.
- [x] **ПР №5** — оформлена таблица планирования функционала ПО (`as is | to be`) в [`PR5_FUNCTIONAL_PLAN.md`](./PR5_FUNCTIONAL_PLAN.md).

## Запуск проекта локально

```bash
cd StickerSmash
npm install
npx expo start
```

> **Примечание для Windows PowerShell:** если политика выполнения блокирует `npm.ps1`, используйте `npm.cmd install` и `npx.cmd expo start`.

---

## Лекционное задание № 1 — Конспект Expo Tutorial

### 1. Introduction (Введение)

**Expo** — это открытая платформа и набор инструментов поверх **React Native**, позволяющие разрабатывать единое приложение сразу для **Android**, **iOS** и **Web**.

В рамках туториала создаётся приложение **StickerSmash** со следующими возможностями:

| Возможность | Назначение |
| --- | --- |
| Выбор фото | Загрузка изображения из галереи устройства |
| Стикеры | Открытие модального окна и добавление эмодзи-стикера |
| Жесты | Перетаскивание стикера пальцем и масштабирование двойным тапом |
| Экспорт | Сохранение результата в галерею (мобильные) или скачивание (Web) |

---

### 2. Create your first app (Создание первого приложения)

Для создания нового проекта используется шаблон `create-expo-app`:

```bash
npx create-expo-app@latest StickerSmash
cd StickerSmash
npx expo start
```

Основные каталоги проекта:

- `src/app/` (или `app/`) — маршруты и экраны **Expo Router** (файловая навигация).
- `src/components/` — переиспользуемые UI-компоненты.
- `assets/images/` — локальные изображения, иконки и стикеры.
- `app.json` — конфигурация приложения (имя, схема, иконка, сплэш-экран, плагины).
- `package.json` — зависимости и скрипты запуска.

> Для запуска на смартфоне устанавливается приложение **Expo Go**, после чего сканируется QR-код из терминала. Для браузера достаточно нажать клавишу `w`.

---

### 3. Add navigation (Добавление навигации)

**Expo Router** строит маршруты автоматически по структуре файлов:

- `_layout.tsx` — корневой макет (`Stack`), объединяющий группу вкладок `(tabs)` и экран ошибки `+not-found.tsx`.
- `(tabs)/_layout.tsx` — нижняя панель навигации (`Tabs`) с настройкой цветов (`tabBarActiveTintColor`, `tabBarInactiveTintColor`) и иконок из `@expo/vector-icons/Ionicons`.
- `+not-found.tsx` — экран-заглушка для несуществующих адресов со ссылкой возврата на главный экран через `<Link href="/">`.

Пример конфигурации вкладки:

```tsx
<Tabs.Screen
  name="time"
  options={{
    title: 'Время и дата',
    tabBarIcon: ({ color, focused }) => (
      <Ionicons name={focused ? 'time' : 'time-outline'} color={color} size={24} />
    ),
  }}
/>
```

---

### 4. Build a screen (Верстка экрана)

Разметка в React Native строится на нативных примитивах вместо HTML-тегов:

| Web (HTML) | React Native | Описание |
| --- | --- | --- |
| `<div>` | `<View>` | Контейнер с Flexbox-раскладкой |
| `<span>`, `<p>` | `<Text>` | Отображение текста |
| `<img>` | `<Image>` (`expo-image`) | Оптимизированный вывод изображений |
| `<button>` | `<Pressable>` | Интерактивный элемент с обработчиком `onPress` |

Стили описываются через `StyleSheet.create({...})`, при этом по умолчанию `flexDirection` равен `'column'`.  
Для чистоты кода интерфейс разбивается на компоненты — например, `ImageViewer` (вывод фото) и `Button` (основная и второстепенная кнопки).

---

### 5. Use an image picker (Выбор изображений)

Для доступа к медиатеке устанавливается пакет **`expo-image-picker`**:

```bash
npx expo install expo-image-picker
```

Асинхронная функция открытия галереи:

```ts
const result = await ImagePicker.launchImageLibraryAsync({
  mediaTypes: ['images'],
  allowsEditing: true,
  quality: 1,
});

if (!result.canceled) {
  setSelectedPhoto(result.assets[0].uri);
}
```

Полученный `uri` сохраняется в состояние (`useState`) и передаётся в `ImageViewer`, заменяя изображение-заглушку.

---

### 6. Create a modal (Модальное окно)

Для выбора стикера используется встроенный компонент **`Modal`** с параметрами `animationType="slide"`, `transparent` и `visible`:

- **`EmojiPicker`** — нижняя шторка с заголовком, кнопкой закрытия и слотом `children`.
- **`EmojiList`** — горизонтальный список `FlatList`, отрисовывающий набор стикеров. При нажатии на элемент вызываются `onSelect(item)` и `onCloseModal()`.
- **`CircleButton`** — акцентная круглая кнопка `+` для открытия окна.
- **`IconButton`** — компактная кнопка с иконкой и подписью (*«Сброс»*, *«Сохранить»*).

---

### 7. Add gestures (Жесты и анимации)

Плавное управление стикерами обеспечивается связкой **`react-native-gesture-handler`** и **`react-native-reanimated`**:

1. Корневой контейнер экрана оборачивается в `<GestureHandlerRootView>`.
2. Координаты и размер хранятся в общих значениях `useSharedValue`.
3. `Gesture.Tap().numberOfTaps(2)` отвечает за увеличение и возврат размера стикера по двойному нажатию.
4. `Gesture.Pan().onChange(...)` обновляет смещение стикера при перетаскивании.
5. `useAnimatedStyle` и `withSpring` применяют трансформации напрямую в UI-потоке без «лагов».

---

### 8. Take a screenshot (Создание скриншота)

Для сохранения коллажа на Android и iOS применяются два пакета:

- **`react-native-view-shot`** — функция `captureRef(ref, options)` делает снимок выбранного `<View>` (с атрибутом `collapsable={false}`).
- **`expo-media-library`** — запрашивает разрешение пользователя (`usePermissions`) и сохраняет файл в галерею (`saveToLibraryAsync`).

> **Важно:** запрос разрешений (`requestMediaPermission()`) нужно вызывать внутри `useEffect`, а не напрямую в теле рендера, иначе React выведет ошибку обновления состояния до монтирования компонента.

---

### 9. Handle platform differences (Различия платформ)

Так как `react-native-view-shot` и `expo-media-library` работают только на мобильных ОС, для Web используется библиотека **`dom-to-image`**:

```ts
if (Platform.OS !== 'web') {
  const uri = await captureRef(canvasRef, { height: 440, quality: 1 });
  await MediaLibrary.saveToLibraryAsync(uri);
} else {
  const dataUrl = await domtoimage.toJpeg(canvasRef.current as unknown as Node, {
    quality: 0.95,
    width: 320,
    height: 440,
  });
  const link = document.createElement('a');
  link.download = 'sticker-smash.jpeg';
  link.href = dataUrl;
  link.click();
}
```

Для проверки текущей платформы используется модуль **`Platform.OS`** (`'ios'`, `'android'`, `'web'`).

---

### 10. Configure status bar, splash screen and app icon

Внешний вид приложения на уровне системы настраивается в **`app.json`** и компоненте **`StatusBar`**:

- **Строка состояния (`expo-status-bar`)**: `<StatusBar style="light" />` делает иконки и время светлыми на тёмном фоне `#25292e`.
- **Иконка приложения**: задаётся в `expo.icon` (`1024×1024`), для Android дополнительно указывается `adaptiveIcon` (`foregroundImage`, `backgroundImage`, `backgroundColor`).
- **Экран загрузки (Splash screen)**: настраивается плагином `expo-splash-screen` в массиве `plugins` (`image`, `imageWidth`, `backgroundColor`).

Пример фрагмента `app.json`:

```json
{
  "expo": {
    "name": "StickerSmash",
    "icon": "./assets/images/icon.png",
    "plugins": [
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#25292e",
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 120
        }
      ]
    ]
  }
}
```

---

### 11. Learning resources (Полезные ресурсы)

- [Официальная документация Expo](https://docs.expo.dev/)
- [Руководство по Expo Router](https://docs.expo.dev/router/introduction/)
- [Документация React Native](https://reactnative.dev/docs/getting-started)
- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [Справочник иконок Expo Vector Icons](https://icons.expo.fyi/)
- [Шпаргалка по синтаксису Markdown (Skillbox)](https://skillbox.ru/media/code/yazyk-razmetki-markdown-shpargalka-po-sintaksisu-s-primerami/)
