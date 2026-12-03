import type { DevlogPost } from '../types/site';

export const devlogPosts: DevlogPost[] = [
  {
    slug: 'edge-resize-popups-titlebar-text-and-fade-animations',
    date: '2026-12-03',
    category: 'release',
    title: {
      en: 'Edge & Corner Resizing, XDG Popups, Titlebar Text & 0.24s Fade-In',
      ru: 'Ресайз за любой край, всплывающие окна, текст в заголовках и анимация открытия',
    },
    summary: {
      en: 'Windows now resize from any edge/corner, GTK/Chromium client move & resize work, XDG popups render and take clicks, discrete mouse wheel scrolling is forwarded, server titlebars render centered text via fc-match, and windows fade in over 0.24s.',
      ru: 'Окна тянутся за любой край и угол, работают запросы перемещения от GTK/Chromium, появились всплывающие меню, прокрутка колесом, центрированные названия окон через fc-match, принудительное закрытие через 3 с и плавное проявление за 0,24 с.',
    },
    content: [
      {
        type: 'heading',
        id: 'window-interaction-and-resizing',
        text: {
          en: 'Window Resizing, Client Drag & Mouse Input',
          ru: 'Работа окон, захват границ и ввод мыши',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Resize Any Edge & Corner** — Windows can now be dragged from any edge or corner just like a standard DE (grab zone: `8 px` outside and `3 px` inside the border). Previously only the bottom-right corner worked via `Alt + Right Click`.',
            ru: '**Растягивание окон** — окна теперь тянутся за любой край и угол, как в обычных DE (зона захвата — `8 px` снаружи и `3 px` внутри границы). Раньше работал только нижний правый угол через `Alt` и ПКМ.',
          },
          {
            en: '**Client-Requested Move & Resize** — Applications with their own headers (Chromium, GTK windows) ask the compositor to start interactive move or resize. Those requests are no longer ignored, so windows drag naturally without holding a modifier.',
            ru: '**Захват окна** — Chromium и GTK-окна с собственным заголовком запрашивают у композитора перемещение и ресайз. Раньше эти запросы игнорировались, а теперь работают без модификатора.',
          },
          {
            en: '**Discrete Mouse Wheel Scrolling** — Mouse wheels emit discrete step events rather than continuous values, which caused scroll input to be dropped. Discrete scroll events are now forwarded to applications.',
            ru: '**Прокрутка и мышь** — колесо мыши отдаёт дискретные шаги, из-за чего прокрутка раньше отбрасывалась. Теперь она передаётся в приложения.',
          },
          {
            en: '**Stuck `Super` Modifier Safeguard** — To prevent `Enter` inside a browser from accidentally firing `Super + Enter` (terminal), shortcuts now check that `Super` is physically pressed and clear the modifier flag whenever window focus changes (hypothesis under verification).',
            ru: '**Терминал при вводе в браузере** — горячие клавиши теперь срабатывают только при реально зажатой клавише `Super`, а при потере фокуса окна флаг модификатора сбрасывается, чтобы `Enter` не превращался в `Super + Enter` (гипотеза на проверке).',
          },
        ],
      },
      {
        type: 'heading',
        id: 'popups-closing-and-protocols',
        text: {
          en: 'XDG Popups, Force-Close & Protocols',
          ru: 'Всплывающие окна, закрытие и протоколы',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Popup Windows & Menus** — The main reason apps felt unusable was missing popup support: Chromium menus, dropdowns, and Thunar context menus never showed up. Popups now render, receive clicks, and redraw. *(Known gap: clicking outside a menu does not dismiss it yet because popup grab is not implemented—close via item selection or `Esc`.)*',
            ru: '**Всплывающие окна (Popups)** — меню Chromium, выпадающие списки и контекстные меню Thunar раньше не появлялись. Теперь они отображаются, получают клики и перерисовываются. *(Не сделано: клик вне меню пока не закрывает его без popup grab — меню закрывается выбором пункта или `Esc`.)*',
          },
          {
            en: '**Polite Close + 3s Force Termination** — Pressing `✕` or `Super + Q` sends a graceful close request. If the window fails to exit within **3 seconds**—or if you click `✕` a second time—the client is forcefully terminated.',
            ru: '**Принудительное закрытие через 3 секунды** — кнопка `✕` и `Super + Q` отправляют вежливый запрос закрытия. Если окно не закрылось за **3 секунды** или вы нажали `✕` повторно, клиент завершается принудительно.',
          },
          {
            en: '**Primary Selection & XDG Activation** — Added `primary selection` (middle-click paste) and `XDG activation`, eliminating related `foot` warnings. Missing server cursors, `text-input`, and `xdg-toplevel-icon` warnings are harmless, and `foot` exiting with code `1` reflects a normal Hangup signal on close.',
            ru: '**Primary Selection и XDG Activation** — добавлены средняя кнопка мыши (`primary selection`) и `XDG activation`. Оставшиеся предупреждения `foot` про серверные курсоры, `text-input` и `xdg-toplevel-icon` безвредны, а статус выхода `1` у `foot` — обычный сигнал Hangup при закрытии.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'titles-animations-and-light-theme',
        text: {
          en: 'Titlebar Text, Animations & Light Theme',
          ru: 'Заголовки с текстом, анимации и светлая тема',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Centered Server Titlebar Text** — Window titles now render centered inside server-side titlebars and truncate with `…` when space is tight. Fonts are resolved via `fc-match` (`Inter` first, then any `sans`; install `inter-font` or `ttf-dejavu` for Cyrillic). CSD apps like Mousepad and Chromium keep their native headers.',
            ru: '**Заголовки с текстом** — название окна рисуется по центру серверного заголовка и обрезается `…`, если не помещается. Шрифт подбирается через `fc-match` (сначала `Inter`, затем любой `sans`; для кириллицы подойдёт `inter-font` или `ttf-dejavu`). GTK-окна вроде Mousepad и Chromium используют свой заголовок.',
          },
          {
            en: '**0.24s Window Fade-In Animation** — Windows fade in smoothly over `0.24s` on open and when returning to a workspace. Closing and switching workspaces remain instant for now (a closed-window ghost effect can be added later if desired).',
            ru: '**Анимация проявления (0,24 с)** — окно плавно проявляется за `0,24 с` при открытии и при возврате на рабочий стол. Закрытие и переключение столов пока остаются мгновенными (при необходимости можно добавить эффект «призрака» закрытого окна).',
          },
          {
            en: '**Light Theme Caustic Water** — Fixed the overly bleached near-white light theme background; it now renders blue water with crisp white caustic highlights (light-theme panel and dock remain unchanged).',
            ru: '**Светлая тема** — исправлен почти полностью выбеленный фон: теперь это голубая вода с белыми бликами каустики (панель и док светлой темы не менялись).',
          },
        ],
      },
      {
        type: 'note',
        title: {
          en: 'Thunar, D-Bus & App Logs',
          ru: 'Предупреждения Thunar, Chromium и зависания',
        },
        text: {
          en: 'Thunar `FileManager1` and `thumbnailer` messages are D-Bus session warnings rather than compositor bugs—install `tumbler` and launch the compositor with `dbus-run-session`. Chromium `chrome://newtab` errors are harmless. While popups, resize, and the 3s force-close should resolve most hangs, please share compositor logs if a window still freezes.',
          ru: 'Сообщения Thunar про `FileManager1` и `thumbnailer` означают отсутствие сервисов D-Bus в сеансе: установите `tumbler` и запускайте композитор через `dbus-run-session`. Ошибка Chromium про `chrome://newtab` безобидна. Если какое-то окно всё же зависнет, пришлите лог композитора для разбора причины.',
        },
      },
    ],
  },
  {
    slug: 'active-development-and-continuous-testing',
    date: '2026-12-02',
    category: 'architecture',
    title: {
      en: 'Development in Full Swing: Ongoing Testing & Refinement',
      ru: 'Разработка идёт полным ходом: тестирование и доработка',
    },
    summary: {
      en: 'Work on Caustic DE is actively progressing across the compositor, shell, and settings app—with continuous testing across real Wayland applications, hardware setups, and nested sessions ahead.',
      ru: 'Работа над Caustic DE активно движется сразу по всем компонентам — впереди постоянное тестирование на реальных Wayland-приложениях, различном оборудовании и во вложенных сессиях.',
    },
    content: [
      {
        type: 'heading',
        id: 'full-speed-ahead',
        text: {
          en: 'Active Work Across Every Subsystem',
          ru: 'Активная работа над ключевыми подсистемами',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Development on **Caustic DE** is moving at full pace across `caustic-comp`, `caustic-shell`, `caustic-settings`, and `causticctl`. As core desktop workflows come together, the main priority is making everyday interactions solid and predictable before layering on larger features.',
          ru: 'Разработка **Caustic DE** идёт полным ходом сразу в нескольких направлениях: `caustic-comp`, `caustic-shell`, `caustic-settings` и `causticctl`. Сейчас главный упор делается на надёжность базовых сценариев рабочего стола, чтобы фундамент среды работал предсказуемо.',
        },
      },
      {
        type: 'heading',
        id: 'what-we-are-testing',
        text: {
          en: 'Continuous Testing & Bug Hunting',
          ru: 'Непрерывное тестирование и поиск ошибок',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Every change goes through iterative verification—first in WebGL or unit checks where applicable, then inside nested `winit` sessions and full Arch Linux environments. Current testing focuses heavily on:',
          ru: 'Каждое изменение проходит поэтапную проверку: от отладки шейдеров и сборки до запуска во вложенном режиме `winit` и тестирования в окружении Arch Linux. Сейчас особое внимание уделяется следующим проверкам:',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Real-World Applications** — Diagnosing and fixing window behavior, closing reliability, and D-Bus session edge cases in apps like file managers and browsers.',
            ru: '**Реальные приложения** — диагностика и исправление поведения окон, корректного закрытия и нюансов работы D-Bus в файловых менеджерах, браузерах и других программах.',
          },
          {
            en: '**Input, Focus & Titlebars** — Verifying pointer events, dragging, resizing, and preparing text rasterization (`fontdue` / `cosmic-text`) for server-side window titlebars.',
            ru: '**Ввод, фокус и заголовки** — проверка кликов мыши, перетаскивания, изменения размера и подготовка растеризации текста (`fontdue` / `cosmic-text`) для серверных заголовков.',
          },
          {
            en: '**Animations & Visual Polish** — Testing smooth transitions for window opening, closing, and workspace switching while preserving low latency.',
            ru: '**Анимации и визуальная плавность** — тестирование плавных переходов при открытии и закрытии окон, а также при смене рабочих столов без потери отзывчивости.',
          },
        ],
      },
      {
        type: 'note',
        title: {
          en: 'Testing & Feedback Welcome',
          ru: 'Тестирование и обратная связь',
        },
        text: {
          en: 'Because Caustic DE is in Early Alpha (`v0.2.7`), every bug report, log snippet, and hardware test on GitHub Issues directly helps stabilize the environment.',
          ru: 'Поскольку Caustic DE находится на стадии ранней альфа-версии (`v0.2.7`), каждый отчёт об ошибке, лог и тест на разном оборудовании в GitHub Issues помогает сделать среду стабильнее.',
        },
      },
    ],
  },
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
            en: '**Smooth Animations** — Adding transitions for window opening, window closing, and workspace switching.',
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
  {
    slug: 'welcome-to-the-caustic-devlog',
    date: '2026-12-01',
    category: 'release',
    title: {
      en: 'Welcome to the Caustic DE Devlog',
      ru: 'Добро пожаловать в девлог Caustic DE',
    },
    summary: {
      en: 'The official development journal for Caustic DE—where progress reports, new features, architectural notes, bug fixes, UI updates, and technical experiments will be published.',
      ru: 'Официальный журнал разработки Caustic DE: здесь будут выходить девлоги, разборы архитектуры, обновления интерфейса, исправления ошибок и всё остальное о развитии проекта.',
    },
    content: [
      {
        type: 'heading',
        id: 'what-this-space-is-for',
        text: {
          en: 'What Will Be Published Here',
          ru: 'Что будет публиковаться в этом разделе',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'This Devlog is the primary place to follow how **Caustic DE**—a native Wayland desktop environment for Arch Linux built in Rust—evolves over time. Every meaningful step in the project will be documented here openly and concisely.',
          ru: 'Этот девлог — основное место, где можно следить за развитием **Caustic DE**, нативной Wayland-среды рабочего стола для Arch Linux на языке Rust. Все заметные шаги в развитии проекта будут публиковаться здесь открыто и по делу.',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Development Updates** — Milestones across `caustic-comp`, `caustic-shell`, `caustic-settings`, and `causticctl`.',
            ru: '**Обновления разработки** — ключевые этапы по `caustic-comp`, `caustic-shell`, `caustic-settings` и `causticctl`.',
          },
          {
            en: '**New Features & Interface Changes** — Window management, workspaces, visual refinements, and desktop utilities.',
            ru: '**Новые функции и интерфейс** — управление окнами, рабочие столы, визуальные улучшения и системные компоненты.',
          },
          {
            en: '**Architecture & Experiments** — Pure Wayland protocols, GLSL shaders, rendering pipeline decisions, and low-level prototypes.',
            ru: '**Архитектура и эксперименты** — протоколы чистого Wayland, GLSL-шейдеры, решения в конвейере отрисовки и технические прототипы.',
          },
          {
            en: '**Bug Fixes & Testing Reports** — Real issues caught during testing and how they were resolved.',
            ru: '**Исправления и отчёты тестирования** — реальные проблемы, найденные в работе, и способы их решения.',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          en: 'Follow along as Caustic DE grows around its core philosophy: **Fast. Convenient. Beautiful.**',
          ru: 'Следите за тем, как Caustic DE развивается вокруг своей главной философии: **Fast. Convenient. Beautiful.**',
        },
      },
    ],
  },
];
