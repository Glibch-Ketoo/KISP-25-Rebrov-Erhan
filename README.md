# KISP-25-Rebrov-Erhan

В репозитории собраны практические работы с 1 по 5 и конспект к лекционному заданию №1 по курсу React Native и Expo Router. Основной материал брался из [Expo Docs (Build an app tutorial)](https://docs.expo.dev/tutorial/introduction/), а оформление сверялось со [шпаргалкой по Markdown от Skillbox](https://skillbox.ru/media/code/yazyk-razmetki-markdown-shpargalka-po-sintaksisu-s-primerami/).

В корне лежат две основные вещи: папка [`StickerSmash/`](./StickerSmash/) с кроссплатформенным приложением на Expo (React Native и TypeScript) и файл [`PR5_FUNCTIONAL_PLAN.md`](./PR5_FUNCTIONAL_PLAN.md) с таблицей планирования функционала ПО (as is и to be) к пятой практической работе.

## Выполненные практические работы

В первой практической работе (ПР №1) создан Expo-проект `StickerSmash`, настроена навигация через `expo-router`, добавлены базовые экраны и компоненты `ImageViewer` и `Button`. Во второй работе (ПР №2) подключён `expo-image-picker`, сделаны модальное окно (`EmojiPicker` и `EmojiList`), кнопки `CircleButton` и `IconButton`, жесты в `EmojiSticker` и сохранение скриншота. В третьей работе (ПР №3) добавлена поддержка Web и Mobile при сохранении скриншота через `dom-to-image` и `react-native-view-shot`, а также третья вкладка `time.tsx` с временем и датой в формате `ДД_ММ_ГГГГ`. В четвёртой работе (ПР №4) сделана начальная страница `src/app/(tabs)/start.tsx` и обновлён экран `about.tsx`. В пятой работе (ПР №5) оформлена таблица планирования функционала ПО (as is и to be) в [`PR5_FUNCTIONAL_PLAN.md`](./PR5_FUNCTIONAL_PLAN.md).

## Запуск проекта локально

Чтобы запустить приложение у себя, нужно перейти в папку проекта, поставить зависимости и стартовать сервер Expo. Если в Windows PowerShell политика выполнения блокирует `npm.ps1`, вместо обычных команд запускают `npm.cmd install` и `npx.cmd expo start`.

```bash
cd StickerSmash
npm install
npx expo start
```

## Лекционное задание № 1. Конспект Expo Tutorial

### 1. Introduction (Введение)

Expo представляет собой открытую платформу и набор инструментов поверх React Native, которые позволяют собирать одно приложение сразу под Android, iOS и Web. По ходу туториала собирается приложение StickerSmash: в нём можно выбрать фото из галереи устройства, открыть модальное окно и добавить эмодзи-стикер, перетаскивать его пальцем и увеличивать двойным тапом, а готовый результат сохранить в галерею на телефоне или скачать файлом в браузере.

### 2. Create your first app (Создание первого приложения)

Новый проект разворачивают из шаблона `create-expo-app`, после чего переходят в созданную папку и запускают локальный сервер. На телефоне проект открывают через приложение Expo Go по QR-коду из терминала, а в браузере клавишей `w`.

```bash
npx create-expo-app@latest StickerSmash
cd StickerSmash
npx expo start
```

Внутри проекта экраны и маршруты Expo Router лежат в `src/app/` (или `app/`), переиспользуемые UI-компоненты вынесены в `src/components/`, локальные картинки, иконки и стикеры хранятся в `assets/images/`. Общие настройки вроде имени, схемы, иконки, сплэш-экрана и плагинов находятся в `app.json`, а зависимости и скрипты запуска прописаны в `package.json`.

### 3. Add navigation (Добавление навигации)

Expo Router строит маршруты прямо по структуре файлов. Корневой макет `_layout.tsx` задаёт `Stack` и связывает группу вкладок `(tabs)` с экраном ошибки `+not-found.tsx`. В файле `(tabs)/_layout.tsx` настраивается нижняя панель `Tabs`, цвета через `tabBarActiveTintColor` и `tabBarInactiveTintColor`, а также иконки из `@expo/vector-icons/Ionicons`. Экран `+not-found.tsx` открывается для несуществующих адресов и возвращает на главную через `<Link href="/">`.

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

### 4. Build a screen (Верстка экрана)

Вместо привычных HTML-тегов в React Native используются нативные компоненты: `<View>` заменяет `<div>` и работает как Flexbox-контейнер, `<Text>` заменяет `<span>` и `<p>` для вывода текста, `<Image>` из `expo-image` отвечает за картинки вместо `<img>`, а `<Pressable>` с обработчиком `onPress` заменяет `<button>`. Стили описывают через `StyleSheet.create({...})`, причём по умолчанию `flexDirection` равен `'column'`. Чтобы не раздувать экран, интерфейс делят на отдельные компоненты вроде `ImageViewer` для фото и `Button` для основной и второстепенной кнопок.

### 5. Use an image picker (Выбор изображений)

Для доступа к медиатеке ставят пакет `expo-image-picker` командой `npx expo install expo-image-picker`. Галерею открывают асинхронной функцией `ImagePicker.launchImageLibraryAsync`, а полученный `uri` сохраняют в состояние через `useState` и передают в `ImageViewer` вместо картинки-заглушки.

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

### 6. Create a modal (Модальное окно)

Выбор стикера сделан через встроенный компонент `Modal` с параметрами `animationType="slide"`, `transparent` и `visible`. Нижняя шторка `EmojiPicker` хранит заголовок, кнопку закрытия и слот `children`. Внутри неё рендерится горизонтальный список `FlatList` в компоненте `EmojiList`, где нажатие на элемент вызывает `onSelect(item)` и `onCloseModal()`. Открывается окно по круглой кнопке `CircleButton` со знаком плюс, а компактные кнопки с иконкой и подписью («Сброс», «Сохранить») вынесены в `IconButton`.

### 7. Add gestures (Жесты и анимации)

Плавная работа со стикерами держится на связке `react-native-gesture-handler` и `react-native-reanimated`. Сначала корневой контейнер экрана оборачивают в `<GestureHandlerRootView>`, а координаты и размер стикера выносят в общие значения `useSharedValue`. Двойное нажатие для увеличения и возврата размера обрабатывает `Gesture.Tap().numberOfTaps(2)`, смещение при перетаскивании обновляет `Gesture.Pan().onChange(...)`, а `useAnimatedStyle` вместе с `withSpring` применяют трансформации сразу в UI-потоке без подтормаживаний.

### 8. Take a screenshot (Создание скриншота)

На Android и iOS коллаж сохраняют двумя пакетами: `react-native-view-shot` через `captureRef(ref, options)` снимает нужный `<View>` с атрибутом `collapsable={false}`, а `expo-media-library` запрашивает доступ через `usePermissions` и записывает файл в галерею методом `saveToLibraryAsync`. Вызывать `requestMediaPermission()` нужно внутри `useEffect`, а не прямо в теле рендера, иначе React выдаст ошибку обновления состояния до монтирования компонента.

### 9. Handle platform differences (Различия платформ)

Поскольку `react-native-view-shot` и `expo-media-library` работают только на мобильных системах, в браузере подключают библиотеку `dom-to-image`, а текущую платформу проверяют через `Platform.OS` (`'ios'`, `'android'` или `'web'`).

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

### 10. Configure status bar, splash screen and app icon

Системное оформление настраивается через `StatusBar` и файл `app.json`. Компонент `<StatusBar style="light" />` из `expo-status-bar` делает время и значки светлыми на тёмном фоне `#25292e`. Иконка приложения задаётся в `expo.icon` размером `1024×1024`, а для Android дополнительно прописывается `adaptiveIcon` с полями `foregroundImage`, `backgroundImage` и `backgroundColor`. Экран загрузки задаётся плагином `expo-splash-screen` в массиве `plugins` через `image`, `imageWidth` и `backgroundColor`.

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

### 11. Learning resources (Полезные ресурсы)

При работе использовались [официальная документация Expo](https://docs.expo.dev/), [руководство по Expo Router](https://docs.expo.dev/router/introduction/), [документация React Native](https://reactnative.dev/docs/getting-started), разделы по [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) и [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/), [справочник иконок Expo Vector Icons](https://icons.expo.fyi/) и [шпаргалка по синтаксису Markdown от Skillbox](https://skillbox.ru/media/code/yazyk-razmetki-markdown-shpargalka-po-sintaksisu-s-primerami/).
