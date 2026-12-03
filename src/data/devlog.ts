import type { DevlogPost } from '../types/site';

export const devlogPosts: DevlogPost[] = [
  {
    slug: 'design-polish-and-roadmap-to-v1-0-0',
    date: '2026-12-03',
    category: 'architecture',
    title: {
      en: 'Future Plans: SDF Window Rounding, Shell UX & Path to v1.0.0',
      ru: 'Будущие наработки: SDF-скругление, системный оверлей и путь к v1.0.0',
    },
    summary: {
      en: 'A look at upcoming design refinements (SDF wl_surface clipping, accent luminance contrast, Dock/Control Center polish), near-term shell features, and the three major stages leading up to Caustic v1.0.0.',
      ru: 'План ближайшей полировки дизайна (SDF-шейдер для углов wl_surface, автоконтраст акцентов, чистый Dock), новых функций оболочки и трёх ключевых этапов развития до Caustic v1.0.0.',
    },
    content: [
      {
        type: 'heading',
        id: 'design-and-shader-refinements',
        text: {
          en: 'Upcoming Design & Shader Refinements',
          ru: 'Ближайшие доработки дизайна и шейдеров',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**SDF Shader Window Corners (`wl_surface`)** — Replacing the `1 px` corner patch with a Rounded Rectangle Signed Distance Field inside the `wl_surface` fragment shader (`u_size`, `u_radius`, `discard` / `smoothstep`), eliminating gray triangles inside Mousepad and sharp bottom corners protruding in Chromium.',
            ru: '**SDF-обрезка углов клиентских окон** — переход от угловых заплаток к расчёту SDF прямо во фрагментном шейдере отрисовки `wl_surface` (`u_size`, `u_radius`, `discard` / `smoothstep`). Это уберёт серые треугольники у Mousepad и выпирающие острые углы у Chromium.',
          },
          {
            en: '**Accent Luminance Auto-Contrast** — Adding a relative luminance check in `caustic-ui` so bright accents (`#38BDF8`, yellow, lime) switch button/tile text and icons to `#0B1120`, keeping white strictly on dark accents.',
            ru: '**Автоконтраст текста на акцентах** — расчёт относительной яркости акцентного цвета в `caustic-ui`, чтобы на светлых оттенках (`#38BDF8`, жёлтый, салатовый) текст и иконки переключались на тёмный `#0B1120`.',
          },
          {
            en: '**Titlebar, Dock, Top Bar & Control Center Geometry** — Strict vertical centering (`y = (titlebar_height - text_height) / 2`) with a circular `×` hover highlight; dynamic Control Center height (`+16 px` bottom padding); removing gray `#3A414E` square boxes around Dock icons except on hover/active; matching Top Bar `US` badge borders to the battery pill; and right-aligned fixed `40 px` slider values in `caustic-settings`.',
            ru: '**Геометрия интерфейса** — точное вертикальное центрирование заголовка и `×` с круглой подсветкой, динамическая высота Control Center (`+16 px` снизу), лёгкий Dock без серых квадратных коробок под иконками Papirus (подсветка только при наведении и у активных), единая обводка бейджа `US` и батареи, а также ровные правые колонки `40 px` у слайдеров настроек.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'near-term-shell-ux',
        text: {
          en: 'Near-Term Window & Shell UX',
          ru: 'Ближайшие улучшения окон и оболочки',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Minimize (`−`) & Half-Screen Snapping** — `xdg_toplevel::set_minimized` via a compact `−` button next to `×` (plus `Super+H` / `Super+M`) minimizing to Dock, and drag-to-edge or `Super+Shift+←/→` half-screen snapping.',
            ru: '**Сворачивание и прилипание окон** — кнопка `−` рядом с `×` и шорткаты `Super+H`/`Super+M` для `set_minimized` в Dock, а также прилипание к левой/правой половине экрана перетаскиванием или по `Super+Shift+←/→`.',
          },
          {
            en: '**Unified System Overlay** — Replacing `wofi` with a single `Super` / `Super+Space` `caustic-ui` overlay (non-stealing / backdrop-close) searching `.desktop` apps, open windows across all workspaces, system actions, math expressions, and direct `>` / `$` commands.',
            ru: '**Единый системный оверлей** — замена сторонних лаунчеров единым оверлеем `caustic-ui` (`Super` / `Super+Space`) с поиском по `.desktop`, открытым окнам, системным действиям, калькулятором и запуском команд через `>` / `$`.',
          },
          {
            en: '**Notifications, OSD & Live Geometry** — Built-in `org.freedesktop.Notifications` popup cards, bottom-center volume/brightness/layout OSDs (plus clickable Top Bar `US` switch), window-aware Dock auto-hide, and dynamic `bar_height`/`dock_height` updates without restarting `caustic-shell`.',
            ru: '**Уведомления, OSD и живой конфиг** — встроенный демон `org.freedesktop.Notifications`, компактные OSD снизу по центру, умное автоскрытие Dock при перекрытии окном и применение `bar_height`/`dock_height` без перезапуска `caustic-shell`.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'major-milestones',
        text: {
          en: 'Three Major Milestones: v0.6.0 to v1.0.0',
          ru: 'Три крупных этапа: от v0.6.0 до v1.0.0',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Stage 1 — `v0.6.0` ("Zero Third-Party Dependencies")** — Native `ext-session-lock-v1` PAM lock screen over dimmed caustics, `xdg-desktop-portal-caustic` (PipeWire + DMA-BUF screen share, file pickers, Flatpak shortcuts), built-in clipboard history, and native region screenshot/record tool.',
            ru: '**Этап 1 — `v0.6.0` («Без сторонних зависимостей»)** — встроенный lockscreen `ext-session-lock-v1` с PAM поверх приглушённой каустики, `xdg-desktop-portal-caustic` (демонстрация экрана, диалоги файлов, Flatpak), менеджер буфера обмена и инструмент выделения области экрана.',
          },
          {
            en: '**Stage 2 — `v0.7.0` (Hardware Maturity & Multi-Monitor)** — Per-monitor workspaces and mixed fractional DPI, MPRIS playback controls, Dock badges/progress bars (`LauncherEntry`), automatic Do Not Disturb, and `power-profiles-daemon` support.',
            ru: '**Этап 2 — `v0.7.0` (Аппаратная зрелость и мультимониторность)** — независимые столы и разный DPI на мониторах, интеграция MPRIS, счётчики и прогресс-бары в Dock, автоматический режим «Не беспокоить» и профили питания.',
          },
          {
            en: '**Stage 3 — `v1.0.0` (Signature Features)** — Reactive OpenGL caustics (responding to pointer, audio rhythm, time of day, battery, and workspaces), role-based context workspaces ("Code", "Media"), and a scriptable UNIX socket IPC API (`causticctl`) with custom Top Bar widgets.',
            ru: '**Этап 3 — `v1.0.0` (Уникальная идентичность Caustic)** — реактивная каустика (отклик на курсор, звук PipeWire, время суток и заряд), контекстные пространства под задачи и скриптуемый IPC API через `causticctl` и виджеты панели.',
          },
        ],
      },
    ],
  },
  {
    slug: 'caustic-v0-3-0-dock-app-registry-gl-dither-and-control-center',
    date: '2026-12-03',
    category: 'release',
    title: {
      en: 'Caustic v0.3.0: Dynamic Dock Registry, Maximize Bounds, Control Center & GL_DITHER Fix',
      ru: 'Caustic v0.3.0: реестр приложений в доке, развёрнутые окна, Control Center и отключение GL_DITHER',
    },
    summary: {
      en: 'Version 0.3.0 adds maximize & fullscreen work-area bounds, stuck Super release, double-× force close, dynamic Papirus dock with a /proc app registry, active app titles on the top panel, Wi-Fi/Bluetooth/Display/Sound + outside-click close in Control Center, and disables OpenGL GL_DITHER.',
      ru: 'Версия 0.3.0: разворачивание и полный экран в рабочей области, сброс залипшего Super, повторный клик × для принудительного закрытия, динамический док с реестром процессов /proc, имя активного окна на панели, Wi-Fi/Bluetooth/Display/Sound и закрытие по клику вне Control Center, а также отключение GL_DITHER.',
    },
    content: [
      {
        type: 'heading',
        id: 'dock-app-registry-and-panel',
        text: {
          en: 'Dynamic Dock, /proc App Registry & Top Panel',
          ru: 'Динамический док, реестр приложений (/proc) и верхняя панель',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Compositor App Registry (`/proc`)** — For every window with an `app_id`, the compositor records the client `pid` and command line from `/proc`. Entries stay alive as long as the process is running—even when all windows are closed—and are removed automatically once the process exits.',
            ru: '**Реестр приложений в композиторе** — для каждого окна с `app_id` сохраняются `pid` клиента и командная строка из `/proc`. Запись остаётся активной, пока жив процесс (даже если окон нет), и удаляется при самостоятельном завершении процесса.',
          },
          {
            en: '**Running Unpinned Apps in Dock** — Running applications without a pinned dock slot are automatically discovered by `app_id` and shown with Papirus icons. Live processes without open windows keep their dock icon and running indicator, while unpinned apps disappear once their process exits.',
            ru: '**Док с запущенными приложениями** — к закреплённым значкам добавились запущенные программы без ярлыка в доке (определяются по `app_id` и отображаются с иконкой Papirus). При живом процессе без окон значок с индикатором остаётся, а незакреплённые приложения пропадают после завершения процесса.',
          },
          {
            en: '**Smart Dock Click Actions** — Clicking a dock icon focuses open windows (switching workspaces if needed), launches unstarted apps, or re-runs the command when a live process has no windows (single-instance apps like browsers, Telegram, Steam, and Thunar open a new window in the running process).',
            ru: '**Клик по значку в доке** — запущенное приложение с окнами выходит на передний план (при необходимости с переключением стола); незапущенное стартует. Если процесс жив без окон, команда перезапускается — программы с единым экземпляром (браузер, Telegram, Steam, Thunar) открывают новое окно в текущем процессе.',
          },
          {
            en: '**Top Panel Active App & Title** — The left side of the top panel now displays the active application name in **bold** alongside its window title.',
            ru: '**Верхняя панель** — слева теперь выводится имя активного приложения жирным шрифтом и заголовок окна рядом.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'control-center-v030',
        text: {
          en: 'Control Center: Wi-Fi, Bluetooth, Display, Sound & Outside-Click Close',
          ru: 'Control Center: Wi-Fi, Bluetooth, Display, Sound и закрытие кликом вне панели',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Control Center now surfaces **Wi-Fi**, **Bluetooth**, **Display**, and **Sound** controls. It continues to open without stealing keyboard focus from your active application, and now sits above an invisible full-screen backdrop so clicking anywhere outside closes it cleanly.',
          ru: 'В Control Center добавлены разделы **Wi-Fi**, **Bluetooth**, **Display** и **Sound**. При открытии он по-прежнему не забирает фокус у активного окна, а клик вне панели теперь закрывает его благодаря невидимой подложке на весь экран.',
        },
      },
      {
        type: 'heading',
        id: 'window-bounds-closing-and-input',
        text: {
          en: 'Maximize Bounds, Polite Close & Input Fixes',
          ru: 'Разворачивание окон, закрытие и исправление ввода',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Maximize, Fullscreen & Panel Clamp** — Fixed Chromium sliding above the top panel. Added maximize and fullscreen handlers so windows fit cleanly within the work area below the panel and restore their prior geometry on unmaximize. Dragging and resizing also prevent windows from moving above the panel.',
            ru: '**Chromium под панелью и разворачивание** — добавлены запросы «развернуть» и «полный экран»: окно встаёт ровно в рабочую область под панелью и возвращает прежний размер при выходе. При перетаскивании и ресайзе окна больше не уезжают выше панели.',
          },
          {
            en: '**Polite Close Only (Double-× Force Kill)** — Removed the automatic 3-second kill timer. `✕` and `Super + Q` only send a polite close request; clicking `✕` a second time forcefully terminates an unresponsive client.',
            ru: '**Закрытие без таймера 3 секунд** — автоматическое завершение через 3 секунды убрано: `✕` и `Super + Q` вежливо просят клиента закрыться, а повторный клик по `✕` принудительно завершает зависшее приложение.',
          },
          {
            en: '**Stuck `Super` Release (`help;9;13~` Fix)** — Terminal escape garbage wasn’t a `foot` bug: when a `Super` release event went to the host session, the compositor treated `Super` as held and sent subsequent keys with `Super`. Before pressing a key when `Super` is stuck in this state, the compositor now forcefully releases it—fixing both terminal input garbage and accidental terminal launches from browsers.',
            ru: '**Мусор в терминале (`help;9;13~;9;13~`)** — проблема оказалась не в `foot`, а в том, что отпускание `Super` уходило хосту, и все клавиши приходили с зажатым `Super`. Теперь перед нажатием клавиши с таким «залипшим» `Super` композитор принудительно отпускает модификатор.',
          },
          {
            en: '**`text.rs` Type Fix** — Fixed a compile-time mismatch where `&Vec<u8>` was passed instead of `&[u8]`.',
            ru: '**Исправление типа в `text.rs`** — передача `&Vec<u8>` заменена на `&[u8]` для корректной компиляции.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'rendering-dither-corners-and-settings',
        text: {
          en: 'Disabling GL_DITHER, Rounded Inner Corners & Settings Contrast',
          ru: 'Отключение GL_DITHER, углы окон и контраст в настройках',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Disabled `GL_DITHER` Across All Passes** — The checkerboard dot grid on soft window shadows—as well as yellow/green fringes around titlebar glyphs (such as `t`) and the `×` close button—came from OpenGL’s default ordered dithering rather than alpha blending or uncleared buffers. `GL_DITHER` is now disabled across every render pass while preserving the existing shadow shader and blend mode.',
            ru: '**Шахматная сетка и точки на шрифтах (`GL_DITHER`)** — точечная сетка вокруг теней и жёлто-зелёные пиксели у букв (например, `t`) и крестика вызывались включённым по умолчанию дизерингом OpenGL. `GL_DITHER` отключён во всех проходах отрисовки без изменения шейдера тени и режима смешивания.',
          },
          {
            en: '**Nearest Pixel-Aligned Text Sampling** — Each title string renders into its own pixel-aligned texture (without a glyph atlas) using unsmoothed sampling to keep letters sharp.',
            ru: '**Выборка текста без сглаживания** — каждая строка заголовка рисуется в собственную текстуру без атласа и теперь использует выборку без сглаживания по пиксельной сетке.',
          },
          {
            en: '**1px Inward Rounded Corner Patch** — Because client buffers remain rectangular underneath, a faint light rim appeared along rounded corners. Corner background patches now overlap `1 px` inward underneath the window border.',
            ru: '**Углы внутри скруглённого окна** — чтобы скрыть светлую кайму прямоугольного буфера клиента, фоновая заплатка в углах заходит на `1 px` внутрь и закрывается рамкой.',
          },
          {
            en: '**Settings Contrast (`tint` Fix) & `50px` Sliders** — `caustic-settings` previously used `tint(0.5)` / `tint(0.55)` (translucent text color) for card backgrounds, making dark-mode cards light gray and light-mode cards dark gray. Cards now use subtle tint fills with a darkened dark-mode sidebar. *(Note: both `bar_height` and `dock_height` sliders show `50px` simply because both default to `50` in `caustic.toml` across different slider ranges `28–56` and `44–96`.)*',
            ru: '**Контраст в настройках и ползунки `50px`** — вместо цвета текста `tint(0.5)`/`tint(0.55)` карточки получили лёгкий тинт, сайдбар в тёмной теме затемнён, а светлая тема избавлена от тёмно-серых карточек. *(Оба ползунка показывают `50px`, так как `bar_height` и `dock_height` по умолчанию равны `50` на разных шкалах `28–56` и `44–96`.)*',
          },
        ],
      },
    ],
  },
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
