# practicum_mui_dnd — Drag-and-Drop + Redux

Лабораторная работа 5. Продолжение `practicum_mui_pages`: страница «Проверь себя» с DnD-тестами и Redux-хранилищем.

## Запуск

```powershell
npm install
npm start
```

`/testing` — новая страница «Проверь себя».

## Что сделано по заданиям

**Задание 1.** Установлены `@dnd-kit/core`, `@dnd-kit/sortable`, `@dnd-kit/utilities`, `redux`, `react-redux`, `@reduxjs/toolkit`. Папка `src/testing/` создана. **Сам.:** в Navbar добавлен пункт «Проверь себя» (`/testing`), на странице Testing — `active="4"`.

**Задание 2. Quiz.** `Container maxWidth="md"`, `quiz.map` → `Box` с заголовком (`{index+1}. {title}`). Внизу две кнопки «Проверить» / «Начать снова». **Сам.:** Quiz вызывается из `Testing`.

**Задание 3. Matching.** Пропс `tasks: tTasks`. `Grid` из 2 колонок (`size={6}`). Слева — `List` с `ListItemButton` (рамка, выравнивание по правому краю). **Сам.:** Matching вызван из Quiz.

**Задание 4. DnD.** `SortableList` (DndContext + closestCenter + SortableContext + verticalListSortingStrategy + List). `SortableItem` (`useSortable` → attributes/listeners/setNodeRef/transform/transition + `CSS.Transform.toString` + DragIndicatorIcon). **Сам.:** в Matching массив `answers` шафлится через `useMemo` + `Math.random` и передаётся в `SortableList`.

**Задание 5. Redux.** Переструктуризация: `testing/features/` (Quiz, Matching, SortableList, Sorting, quizSlice), `testing/components/` (SortableItem). `src/store.tsx` с `configureStore`. `quizSlice` — actions `addList` (вставка/замена) и `setDraggedItems` (обновление). В `index.tsx` обёртка `<Provider store={store}>`. В Matching `useEffect` диспатчит `addList`. В SortableList `useSelector` достаёт текущий порядок, `handleDragEnd` диспатчит `setDraggedItems`.

**Сам. 6. Результаты + Начать снова.**
- В Quiz локальный state `results: number[] | null` и `resetKey: number`.
- «Проверить» считает по каждому заданию `countCorrect(item, lists[i])`. Для `M` — сравнение `userOrder[j] === tasks[j].answer`. Для `S` — правильный порядок это `tasks`, отсортированные по `parseInt(answer)`.
- Вывод: «Все ответы верные.» если совпало всё, иначе «Верных ответов: N.».
- «Начать снова» обнуляет `results` и инкрементирует `resetKey`. У каждого задания `key={`${item.id}-${resetKey}`}` — при смене ключа React перемонтирует компонент, в `useEffect` снова бежит шафл и диспатчится `addList`.

**Сам. 7. Задание на сортировку (тип `S`).** Отдельный компонент `Sorting` — одна draggable-колонка (`SortableList` с шафленными `question`-ами). В `quizData` третье задание типа `'S'`, `answer` = позиция в правильном порядке («1»..«5»). В Quiz условный рендер: `M` → Matching, `S` → Sorting.

## Структура testing

```
src/testing/
├── Testing.tsx                  # страница (Navbar + Quiz + Footer)
├── quizData.tsx                 # 3 задания (2 типа M, 1 тип S)
├── components/
│   └── SortableItem.tsx         # одна draggable строка
└── features/                    # код, работающий с Redux
    ├── quizSlice.tsx            # createSlice
    ├── Quiz.tsx                 # список заданий + кнопки + результаты
    ├── Matching.tsx             # задание типа M (2 колонки)
    ├── Sorting.tsx              # задание типа S (1 колонка)
    └── SortableList.tsx         # DndContext + SortableContext
```

## Отличие от методички в `quizSlice`

В методичке `addList` использует `splice(index, 0, items)` — это вставка. После «Начать снова» компоненты перемонтируются и снова диспатчат `addList`, и список начинает расти: было `[L0, L1]`, стало `[newL0, L0, newL1, L1]`.

У нас `splice(index, 1, items)` — вставка-или-замена. На первом монтировании за индексом ничего нет, splice вставит. На втором монтировании старый список заменится новым. Одна строка отличается, поведение для первой инициализации совпадает.
