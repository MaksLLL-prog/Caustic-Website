import type { DevlogPost } from '../types/site';

export const devlogPosts: DevlogPost[] = [
  {
    slug: 'settings-control-center-window-management-and-workspaces',
    date: '2026-12-02',
    category: 'release',
    title: {
      en: 'caustic-settings, Control Center, Window Management & Workspaces',
      ru: 'caustic-settings, Control Center, управление окнами и рабочие столы',
    },
    summary: {
      en: 'Added the caustic-settings app, panel Control Center, native fullscreen nested output, screen corner rounding, wallpaper support, live config reload, server-side window titlebars, and GNOME-style workspaces.',
      ru: 'Добавлено приложение caustic-settings, Control Center на панели, полноэкранный режим без растяжения, скругление углов экрана, обои, горячая перезагрузка конфига, серверные заголовки окон и рабочие столы с точками.',
    },
    content: [
      {
        type: 'heading',
        id: 'what-shipped',
        text: { en: 'What Was Implemented', ru: 'Что сделано' },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Native Fullscreen & Screen Corners** — Compositor window opens at native output size without stretching (`CAUSTIC_WINDOWED=1` disables fullscreen). Added `appearance.screen_corner_radius` (default `14`, `0` disables).',
            ru: '**Полный экран и углы экрана** — окно композитора открывается во весь экран с родным размером вывода без растяжения (отключается через `CAUSTIC_WINDOWED=1`). Добавлен параметр `appearance.screen_corner_radius` (по умолчанию `14`, `0` отключает).',
          },
          {
            en: '**Wallpapers & Live Config Reload** — `appearance.wallpaper` supports PNG, JPEG, and WebP filling the screen without stretching (falling back to the caustic shader if missing). Compositor now reloads configuration edits on the fly.',
            ru: '**Обои и обновление конфига на лету** — `appearance.wallpaper` поддерживает PNG, JPEG и WebP с заполнением экрана без растяжения (при отсутствии файла остаётся каустика). Композитор теперь перечитывает изменения конфигурации на лету.',
          },
          {
            en: '**caustic-settings** — New settings application with Appearance, Wallpaper, and Shell tabs (theme, accent, window & screen rounding, shadow, border, caustic intensity, panel/dock height, wallpaper thumbnail grid, custom path, and `.bak` backup on save).',
            ru: '**caustic-settings** — новое приложение с вкладками «Оформление», «Обои» и «Оболочка» (тема, акцент, скругления окон и экрана, тень, рамка, каустика, высота панели и дока, сетка миниатюр обоев, свой путь и резервная копия `.bak` при сохранении).',
          },
          {
            en: '**Panel & Control Center** — Clicking the Caustic logo opens `caustic-settings` (`@settings` resolves `caustic-settings` near the binary or in `PATH` before falling back to a config editor). Clicking the right status icons toggles Control Center (`wpctl` volume/mute, theme switch, lock, settings shortcut, Wi-Fi, and battery) using the unified shell theme and font.',
            ru: '**Панель и Control Center** — клик по логотипу открывает `caustic-settings` (роль `@settings` сначала ищет бинарник рядом или в `PATH`). Клик по правой группе значков открывает Control Center (громкость/mute через `wpctl`, тема, блокировка, «Настройки и обои», Wi-Fi и батарея) в едином стиле панели и дока.',
          },
          {
            en: '**Window Management & Decorations** — Per-corner window rounding (free corners round, occluded corners stay square), server-side titlebars with rounded top corners, active accent line, and `×` close button (`Super+Q` also closes). Drag via titlebar or `Super/Alt + Left Click`, resize via `Super/Alt + Right Click`, and cascade spawning at ~2/3 screen size.',
            ru: '**Управление окнами** — поугловое скругление (свободный угол скругляется, перекрытый остаётся прямым), серверный заголовок с акцентной линией активного окна и кнопкой `×` (закрытие также по `Super+Q`). Перемещение за заголовок или `Super/Alt + ЛКМ`, изменение размера через `Super/Alt + ПКМ`, каскадное открытие около 2/3 экрана.',
          },
          {
            en: '**Workspaces & Input** — GNOME-style workspace dots (active accent pill, occupied, plus one empty), click/scroll switching, compositor hiding windows of inactive workspaces, plus shortcuts (`Super+1..5`, `Super+Left/Right`, `Super+Enter`, `Super+Tab`) and compositor-handled titlebar/move/close mouse clicks.',
            ru: '**Рабочие столы и ввод** — точки рабочих столов как в GNOME (активная акцентная капсула, занятые и один пустой), переключение кликом и колесом мыши, скрытие окон неактивных столов, горячие клавиши (`Super+1..5`, `Super+←/→`, `Super+Enter`, `Super+Tab`) и обработка кликов по заголовкам композитором.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'current-work',
        text: { en: 'Currently Working On', ru: 'Что в работе сейчас' },
      },
      {
        type: 'list',
        items: [
          {
            en: '**App Window & Closing Fixes** — Investigating application session/D-Bus errors (such as Thunar thumbnailer/FileManager1 warnings and Chromium profile errors) and windows that fail to close reliably.',
            ru: '**Исправление работы окон** — разбор проблем в реальных приложениях (предупреждения D-Bus у Thunar, ошибки Chromium) и случаев, когда некоторые окна не закрываются.',
          },
          {
            en: '**Window Titlebar Text** — Rasterizing window titles into textures via `fontdue` or `cosmic-text` so server-side titlebars display actual titles.',
            ru: '**Заголовки окон с текстом** — растеризация шрифтов через `fontdue` или `cosmic-text` в текстуры для отображения названий окон в серверных заголовках.',
          },
          {
            en: '**Smooth Animations** — Adding transitions for window open/close and workspace switching.',
            ru: '**Анимации** — плавное открытие и закрытие окон, а также переходы между рабочими столами.',
          },
        ],
      },
      {
        type: 'note',
        title: {
          en: 'Build & Runtime Note',
          ru: 'Примечание о проверке',
        },
        text: {
          en: 'The new shaders were verified in WebGL; a full `cargo build` and compositor run are pending verification (potential `smithay 0.5.1` API adjustments in `window_mgmt.rs`). Lock screen and launcher have not yet been migrated to `caustic-ui`.',
          ru: 'Новые шейдеры пока проверены только в WebGL, а полная сборка `cargo build` и запуск композитора ещё не проводились (возможны правки под API `smithay 0.5.1` в `window_mgmt.rs`). Экран блокировки и лаунчер пока не переведены на единый стиль.',
        },
      },
    ],
  },
];
