import type { RoadmapItem } from '../types/site';

/**
 * Caustic DE Roadmap items.
 *
 * Easily editable status field: 'in-progress' | 'planned' | 'completed'.
 */
export const roadmapItems: RoadmapItem[] = [
  // --- COMPLETED ---
  {
    id: 'dock-app-registry-and-panel-title',
    status: 'completed',
    area: {
      en: 'Shell & Compositor',
      ru: 'Оболочка и композитор',
    },
    title: {
      en: 'Dynamic Dock, /proc App Registry & Panel Active App',
      ru: 'Динамический док, реестр /proc и имя приложения на панели',
    },
    description: {
      en: 'Tracks live client PIDs and /proc cmdlines by app_id, shows unpinned running apps with Papirus icons, keeps live processes visible when windowless, focuses/relaunches on click, and shows active app + window title on the top panel.',
      ru: 'Реестр процессов по app_id (pid и cmdline из /proc), показ незакреплённых приложений с иконками Papirus, сохранение значка при живом процессе без окон, фокус/перезапуск по клику и вывод имени приложения + заголовка на верхней панели.',
    },
  },
  {
    id: 'control-center-v030',
    status: 'completed',
    area: {
      en: 'Shell & Control Center',
      ru: 'Оболочка и Control Center',
    },
    title: {
      en: 'Control Center (Wi-Fi, Bluetooth, Display, Sound) & Outside-Click Close',
      ru: 'Control Center (Wi-Fi, Bluetooth, Display, Sound) и закрытие кликом вне',
    },
    description: {
      en: 'Added Wi-Fi, Bluetooth, Display, and Sound controls without stealing app focus, plus an invisible full-screen backdrop so clicking outside closes Control Center cleanly.',
      ru: 'В Control Center добавлены Wi-Fi, Bluetooth, Display и Sound без перехвата фокуса у активного окна, а невидимая подложка на весь экран позволяет закрывать его кликом в любом месте.',
    },
  },
  {
    id: 'maximize-bounds-super-release-close',
    status: 'completed',
    area: {
      en: 'Window Management',
      ru: 'Управление окнами',
    },
    title: {
      en: 'Maximize/Fullscreen Bounds, Stuck Super Fix & Double-× Kill',
      ru: 'Разворачивание в рабочей области, сброс Super и повторный клик ×',
    },
    description: {
      en: 'Maximize & fullscreen requests snap to the work area under the top panel (restoring prior geometry on exit), drag/resize clamp below the panel, stuck Super keys are released before typing, and 3s auto-kill was replaced with double-× force kill.',
      ru: 'Окна разворачиваются ровно под верхней панелью и не уезжают выше неё при перетаскивании/ресайзе; залипший Super принудительно отпускается перед вводом; вместо автоубийства через 3 с остался вежливый запрос с принудительным закрытием по второму клику ×.',
    },
  },
  {
    id: 'gl-dither-corners-and-settings-contrast',
    status: 'completed',
    area: {
      en: 'Rendering & Settings UI',
      ru: 'Отрисовка и настройки',
    },
    title: {
      en: 'Disable GL_DITHER, Pixel-Aligned Text, 1px Corner Patch & Settings Contrast',
      ru: 'Отключение GL_DITHER, чёткий текст, заплатка углов 1 px и контраст настроек',
    },
    description: {
      en: 'Disabled OpenGL GL_DITHER across all render passes (removing shadow grids and text/icon fringes), switched text textures to nearest sampling, extended corner patches 1px inward, fixed caustic-settings card/sidebar tint contrast, and fixed text.rs &[u8] type.',
      ru: 'Отключён GL_DITHER во всех проходах отрисовки (исчезла сетка теней и цветные точки у букв/крестика), включена выборка текста без сглаживания, заплатка углов сдвинута на 1 px внутрь, исправлен контраст карточек в настройках и тип &[u8] в text.rs.',
    },
  },
  {
    id: 'edge-resize-client-drag-scroll',
    status: 'completed',
    area: {
      en: 'Window Management',
      ru: 'Управление окнами',
    },
    title: {
      en: 'Any-Edge/Corner Resize, Client Move & Discrete Scroll',
      ru: 'Ресайз за любой край, захват клиентских окон и прокрутка',
    },
    description: {
      en: 'Resize from any window edge or corner (8px outer / 3px inner grab zone), client-initiated move/resize for GTK and Chromium windows, discrete mouse wheel scroll forwarding, and Super modifier reset on focus loss.',
      ru: 'Растягивание окон за любой край и угол (зона 8 px снаружи / 3 px внутри), запросы перемещения и ресайза от GTK/Chromium, передача дискретных шагов колеса мыши и сброс Super при потере фокуса.',
    },
  },
  {
    id: 'popups-force-close-and-protocols',
    status: 'completed',
    area: {
      en: 'Compositor & Protocols',
      ru: 'Композитор и протоколы',
    },
    title: {
      en: 'XDG Popups, Primary Selection, XDG Activation & Light Caustic',
      ru: 'Всплывающие окна, Primary Selection, XDG Activation и светлая тема',
    },
    description: {
      en: 'Rendering, click input, and redraw for XDG popups/menus, primary selection (middle-click paste), XDG activation, and blue-water caustic light theme.',
      ru: 'Отрисовка и клики во всплывающих меню, средняя кнопка (primary selection), XDG activation и голубая вода с каустикой в светлой теме.',
    },
  },
  {
    id: 'titlebar-text-rendering',
    status: 'completed',
    area: {
      en: 'Compositor',
      ru: 'Композитор',
    },
    title: {
      en: 'Centered Window Titlebar Text (fc-match)',
      ru: 'Заголовки окон с текстом по центру',
    },
    description: {
      en: 'Draws centered window titles with ellipsis truncation on server-side titlebars using fc-match (Inter first, sans fallback; inter-font/ttf-dejavu for Cyrillic), while keeping native CSD headers on Chromium and GTK windows.',
      ru: 'Название окна рисуется по центру серверного заголовка с обрезкой «…», шрифт берётся через fc-match (Inter или любой sans), а для GTK-окон и Chromium остаётся их собственный заголовок.',
    },
  },
  {
    id: 'caustic-settings-and-control-center',
    status: 'completed',
    area: {
      en: 'Shell & Settings',
      ru: 'Оболочка и настройки',
    },
    title: {
      en: 'caustic-settings & Control Center',
      ru: 'caustic-settings и Control Center',
    },
    description: {
      en: 'Dedicated settings app (Appearance, Wallpaper, Shell tabs with .bak backups), @settings role priority, and Control Center with wpctl audio, theme toggle, lock, Wi-Fi, and battery.',
      ru: 'Новое приложение caustic-settings (Оформление, Обои, Оболочка, копия .bak), приоритет роли @settings и Control Center с громкостью через wpctl, темой, блокировкой, Wi-Fi и батареей.',
    },
  },
  {
    id: 'window-decorations-drag-resize',
    status: 'completed',
    area: {
      en: 'Compositor',
      ru: 'Композитор',
    },
    title: {
      en: 'Server Titlebars, Drag/Resize & Per-Corner Rounding',
      ru: 'Серверные заголовки, перемещение и поугловое скругление',
    },
    description: {
      en: 'Per-corner window rounding rules, server-side titlebars with × close button and active accent line, Super+Q close, Super/Alt drag & resize, and ~2/3 cascade placement.',
      ru: 'Скругление только свободных углов окон, серверный заголовок с кнопкой × и акцентной линией, закрытие Super+Q, перемещение/ресайз Super/Alt и каскадное открытие около 2/3 экрана.',
    },
  },
  {
    id: 'workspaces-dots-and-keybinds',
    status: 'completed',
    area: {
      en: 'Workspaces & Input',
      ru: 'Рабочие столы и ввод',
    },
    title: {
      en: 'GNOME-Style Workspace Dots & Shortcuts',
      ru: 'Точки рабочих столов и горячие клавиши',
    },
    description: {
      en: 'Dot workspace indicator with click/scroll switching, compositor hiding inactive workspace windows, Super+1..5, Super+Left/Right, Super+Enter, Super+Tab, and titlebar mouse handling.',
      ru: 'Точки рабочих столов как в GNOME с переключением кликом и колесом, скрытие окон неактивных столов, сочетания Super+1..5, Super+←/→, Super+Enter, Super+Tab и клики мыши по заголовкам.',
    },
  },
  {
    id: 'fullscreen-wallpaper-live-reload',
    status: 'completed',
    area: {
      en: 'Display & Config',
      ru: 'Вывод и конфиг',
    },
    title: {
      en: 'Native Fullscreen, Screen Corners, Wallpapers & Live Reload',
      ru: 'Полный экран, углы экрана, обои и перечитывание конфига',
    },
    description: {
      en: 'Native fullscreen output (CAUSTIC_WINDOWED=1 to disable), appearance.screen_corner_radius, PNG/JPEG/WebP wallpapers with caustic fallback, and live config reload.',
      ru: 'Полноэкранный вывод без растяжения (CAUSTIC_WINDOWED=1 отключает), скругление углов экрана, обои PNG/JPEG/WebP с фолбэком на каустику и подхват правок конфига на лету.',
    },
  },

  // --- IN PROGRESS ---
  {
    id: 'window-app-reliability-fixes',
    status: 'in-progress',
    issueNumber: 1,
    issueUrl: 'https://github.com/MaksLLL-prog/Caustic-DE/issues/1',
    area: {
      en: 'Window Management',
      ru: 'Управление окнами',
    },
    title: {
      en: 'Popup Grab, Freeze Diagnostics & Visual Verification',
      ru: 'Popup grab, диагностика зависаний и проверка рендера',
    },
    description: {
      en: 'Implementing popup grab to close menus on outside clicks, verifying inner rounded corners and crisp titlebar glyphs after GL_DITHER removal, and diagnosing any remaining app freezes.',
      ru: 'Добавление popup grab для закрытия меню кликом вне области, проверка углов и шрифтов после отключения GL_DITHER, а также диагностика зависаний приложений.',
    },
  },
  {
    id: 'smooth-animations',
    status: 'in-progress',
    area: {
      en: 'Rendering',
      ru: 'Отрисовка',
    },
    title: {
      en: 'Window Close Ghost & Workspace Switch Animations',
      ru: 'Анимации закрытия окон и перехода между столами',
    },
    description: {
      en: '0.24s window fade-in on open and workspace return is live; next up are optional ghost-surface fade-out on window close and animated workspace transitions.',
      ru: 'Плавное проявление за 0,24 с при открытии и возврате на стол уже работает; далее — анимация закрытия («призрак» окна) и плавное переключение рабочих столов.',
    },
  },

  // --- PLANNED ---
  {
    id: 'sdf-rounded-window-corners',
    status: 'planned',
    area: {
      en: 'Design · Shaders',
      ru: 'Дизайн · Шейдеры',
    },
    title: {
      en: 'SDF Shader Window Corner Clipping (wl_surface)',
      ru: 'Обрезка углов окон через SDF-шейдер (wl_surface)',
    },
    description: {
      en: 'Pass u_size and u_radius into the wl_surface fragment shader using a Rounded Rectangle SDF (discard / smoothstep alpha) instead of 1px corner patches—eliminating gray corner triangles in Mousepad and sharp bottom corners in Chromium.',
      ru: 'Передача u_size и u_radius в фрагментный шейдер wl_surface и расчёт SDF (discard / smoothstep) вместо заплаток 1 px — убирает серые треугольники в Mousepad и острые нижние углы в Chromium.',
    },
  },
  {
    id: 'accent-luminance-contrast',
    status: 'planned',
    area: {
      en: 'Design · caustic-ui',
      ru: 'Дизайн · caustic-ui',
    },
    title: {
      en: 'Luminance-Aware Text Contrast on Accent Surfaces',
      ru: 'Автоконтраст текста по яркости акцента',
    },
    description: {
      en: 'Compute relative luminance of the active accent color in caustic-ui so tiles and buttons switch text/icons to dark (#0B1120) on bright accents (#38BDF8, yellow, lime) and keep white on dark accents.',
      ru: 'Расчёт относительной яркости акцентного цвета в caustic-ui: на светлых акцентах (#38BDF8, жёлтый, салатовый) текст и иконки переключаются на тёмные (#0B1120), а на тёмных остаются белыми.',
    },
  },
  {
    id: 'shell-geometry-and-dock-polish',
    status: 'planned',
    area: {
      en: 'Design · Layout',
      ru: 'Дизайн · Геометрия',
    },
    title: {
      en: 'Titlebar Alignment, Clean Dock Icons, Dynamic CC & Bar Polish',
      ru: 'Выравнивание заголовков, чистый Dock, высота CC и слайдеры',
    },
    description: {
      en: 'Center titlebar text & × vertically with a circular hover highlight; dynamic Control Center height (+16px bottom padding); drop gray Dock icon boxes except on hover/active; match Top Bar US badge outline to battery; right-align fixed 40px slider values in Settings.',
      ru: 'Вертикальное центрирование заголовка и × с круглой подсветкой; динамическая высота Control Center (+16 px снизу); Dock без серых квадратов (только hover/active); единая обводка у US и батареи; выравнивание цифр слайдеров (40 px).',
    },
  },
  {
    id: 'window-minimize-and-snapping',
    status: 'planned',
    area: {
      en: 'Next · Windows',
      ru: 'Далее · Окна',
    },
    title: {
      en: 'Window Minimize (−) & Half-Screen Edge Snapping',
      ru: 'Сворачивание (−) и прилипание окон к краям',
    },
    description: {
      en: 'Support xdg_toplevel::set_minimized via a compact − button next to × (plus Super+H / Super+M) minimizing to Dock, and half-screen left/right snapping via drag or Super+Shift+←/→ respecting gaps and panel height.',
      ru: 'Поддержка xdg_toplevel::set_minimized с кнопкой − рядом с × и шорткатами Super+H / Super+M (сворачивание в Dock), а также деление экрана пополам перетаскиванием или по Super+Shift+←/→.',
    },
  },
  {
    id: 'unified-system-overlay',
    status: 'planned',
    area: {
      en: 'Next · caustic-ui',
      ru: 'Далее · Оверлей',
    },
    title: {
      en: 'Unified Launcher, Window Switcher, Calculator & Command Overlay',
      ru: 'Единый системный оверлей (лаунчер, окна, калькулятор)',
    },
    description: {
      en: 'Replace wofi/fuzzel with one non-stealing/backdrop-close Super / Super+Space overlay searching .desktop apps, open windows across all workspaces, system actions, math expressions, and direct > / $ commands.',
      ru: 'Единый оверлей в caustic-ui (Super / Super+Space) по логике Control Center: сквозной поиск по .desktop, открытым окнам на всех столах и действиям, встроенный калькулятор и запуск команд через > или $.',
    },
  },
  {
    id: 'notifications-and-osd',
    status: 'planned',
    area: {
      en: 'Next · Shell & D-Bus',
      ru: 'Далее · Уведомления',
    },
    title: {
      en: 'org.freedesktop.Notifications Daemon & Bottom-Center OSD',
      ru: 'Демон уведомлений и компактные OSD-индикаторы',
    },
    description: {
      en: 'Built-in caustic-shell notification popup cards plus bottom-center OSD overlays for volume, brightness, and clickable/hotkey Top Bar keyboard layout switching.',
      ru: 'Встроенный обработчик org.freedesktop.Notifications в стиле панелей и каустики, а также компактные OSD снизу по центру при смене громкости, яркости и раскладки клавиатуры.',
    },
  },
  {
    id: 'smart-dock-autohide-and-live-geometry',
    status: 'planned',
    area: {
      en: 'Next · Shell Config',
      ru: 'Далее · Живой конфиг',
    },
    title: {
      en: 'Window-Aware Dock Auto-Hide & Live Bar/Dock Height Reload',
      ru: 'Умное автоскрытие Dock и применение размеров на лету',
    },
    description: {
      en: 'Hide Dock only when overlapped by a window (returning on close/minimize or bottom-edge pointer), and update bar_height, dock_height, and window work-area dynamically without restarting caustic-shell.',
      ru: 'Автоскрытие Dock только при перекрытии окном (возврат при закрытии или наведении на нижний край) и динамическое обновление bar_height, dock_height и work-area без перезапуска caustic-shell.',
    },
  },
  {
    id: 'v060-native-lockscreen',
    status: 'planned',
    issueNumber: 2,
    issueUrl: 'https://github.com/MaksLLL-prog/Caustic-DE/issues/2',
    area: {
      en: 'v0.6.0 · Autonomy',
      ru: 'v0.6.0 · Автономность',
    },
    title: {
      en: 'Built-In ext-session-lock-v1 Screen Lock (caustic-ui + PAM)',
      ru: 'Встроенный экран блокировки (ext-session-lock-v1 + PAM)',
    },
    description: {
      en: 'Replace external swaylock with a native caustic-ui lockscreen over slowed/dimmed live caustics and PAM password verification, making Control Center lock work autonomously.',
      ru: 'Нативный lockscreen на базе caustic-ui поверх замедленной или приглушённой каустики с проверкой пароля через PAM — кнопка блокировки в Control Center станет полностью автономной.',
    },
  },
  {
    id: 'v060-xdg-desktop-portal',
    status: 'planned',
    area: {
      en: 'v0.6.0 · Autonomy',
      ru: 'v0.6.0 · Портал',
    },
    title: {
      en: 'Native XDG Desktop Portal (xdg-desktop-portal-caustic)',
      ru: 'Собственный XDG Desktop Portal (xdg-desktop-portal-caustic)',
    },
    description: {
      en: 'Support PipeWire + DMA-BUF screen sharing (Discord, Telegram, browsers), portal file chooser dialogs, and global shortcuts for Flatpak apps without third-party portal wrappers.',
      ru: 'Поддержка демонстрации экрана (PipeWire + DMA-BUF для Discord, Telegram и браузеров), системных диалогов выбора файлов и глобальных хоткеев в Flatpak.',
    },
  },
  {
    id: 'v060-clipboard-and-screenshot-tool',
    status: 'planned',
    area: {
      en: 'v0.6.0 · Autonomy',
      ru: 'v0.6.0 · Инструменты',
    },
    title: {
      en: 'Clipboard History Daemon & Region Screenshot/Record Tool',
      ru: 'Менеджер буфера обмена и выделение области экрана',
    },
    description: {
      en: 'Replace wl-clipboard with a built-in clipboard history daemon integrated into the launcher overlay plus native region-selection capture for screenshots and screen recording.',
      ru: 'Встроенный демон истории буфера обмена с интеграцией в лаунчер и нативный инструмент выделения области для скриншотов и записи видео без сторонних костылей.',
    },
  },
  {
    id: 'v070-multi-monitor',
    status: 'planned',
    area: {
      en: 'v0.7.0 · Hardware',
      ru: 'v0.7.0 · Мультимонитор',
    },
    title: {
      en: 'Multi-Monitor Workspaces, Mixed DPI & Bar/Dock Placement',
      ru: 'Мультимониторность, разный DPI и выбор экрана для панелей',
    },
    description: {
      en: 'Independent workspaces per output, smooth window transfer across displays with mixed fractional DPI scaling, and configuring which monitor hosts Top Bar and Dock.',
      ru: 'Независимые рабочие столы на каждом мониторе, корректный перенос окон между экранами с разным дробным масштабом и настройка экрана для Dock и Top Bar.',
    },
  },
  {
    id: 'v070-mpris-dock-badges-progress',
    status: 'planned',
    area: {
      en: 'v0.7.0 · Integration',
      ru: 'v0.7.0 · Интеграция',
    },
    title: {
      en: 'MPRIS Media Controls, Dock Unread Badges & Progress Bars',
      ru: 'MPRIS, счётчики уведомлений и прогресс-бары в Dock',
    },
    description: {
      en: 'Deep "App ≠ Window" integration: MPRIS playback controls in Control Center/Top Bar and com.canonical.Unity.LauncherEntry badges & download progress bars on Dock icons.',
      ru: 'Углублённая модель «Приложение ≠ Окно»: управление плеером по MPRIS из Control Center и панели, счётчики сообщений (Telegram) и индикаторы скачивания на иконках в Dock.',
    },
  },
  {
    id: 'v070-dnd-and-power-profiles',
    status: 'planned',
    area: {
      en: 'v0.7.0 · System',
      ru: 'v0.7.0 · Питание',
    },
    title: {
      en: 'Automatic Do Not Disturb & Power Profiles Switching',
      ru: 'Автоматический «Не беспокоить» и профили питания',
    },
    description: {
      en: 'Automatically mute notifications during fullscreen apps or screen sharing, and control power-profiles-daemon modes from Control Center.',
      ru: 'Автоотключение уведомлений при полноэкранных приложениях или демонстрации экрана и переключение профилей power-profiles-daemon из Control Center.',
    },
  },
  {
    id: 'v100-reactive-caustic-desktop',
    status: 'planned',
    area: {
      en: 'v1.0.0 · Signature',
      ru: 'v1.0.0 · Уникальность',
    },
    title: {
      en: 'Reactive OpenGL Caustic Desktop',
      ru: 'Интерактивная живая каустика (Reactive Desktop)',
    },
    description: {
      en: 'OpenGL caustics subtly reacting to cursor movement, clicks, or PipeWire audio rhythm—plus smooth color and glow shifts by time of day, battery level, or active workspace.',
      ru: 'Мягкая реакция шейдера каустики на движение курсора, клики или ритм музыки (PipeWire), а также плавная смена оттенка и свечения от времени суток, заряда и активного стола.',
    },
  },
  {
    id: 'v100-context-workspaces',
    status: 'planned',
    area: {
      en: 'v1.0.0 · Signature',
      ru: 'v1.0.0 · Сценарии',
    },
    title: {
      en: 'Role-Based Context Workspaces & Theme Presets',
      ru: 'Контекстные пространства под задачи',
    },
    description: {
      en: 'Workspace presets built on config roles (@terminal, @files, @editor): auto-launch a "Code" split with editor + terminal or a "Media" space with browser + player and its own caustic theme.',
      ru: 'Пресеты рабочих столов на базе ролей (@terminal, @files, @editor): автозапуск стола «Код» со сплитом редактора и терминала или «Медиа» со своей темой каустики.',
    },
  },
  {
    id: 'v100-scriptable-ipc-api',
    status: 'planned',
    area: {
      en: 'v1.0.0 · Signature',
      ru: 'v1.0.0 · IPC API',
    },
    title: {
      en: 'Scriptable UNIX Socket IPC API & Custom Top Bar Widgets',
      ru: 'Скриптуемый IPC API и виджеты для верхней панели',
    },
    description: {
      en: 'Public UNIX socket and causticctl commands (like hyprctl/swaymsg) to control windows, inspect /proc registry state, adjust shader parameters, and register custom Top Bar widgets.',
      ru: 'Открытый UNIX-сокет и causticctl (в духе hyprctl/swaymsg) для управления окнами, чтения реестра /proc, настройки шейдеров и добавления своих виджетов в панель.',
    },
  },
  {
    id: 'standalone-drm-tty-session',
    status: 'planned',
    area: {
      en: 'Platform',
      ru: 'Платформа',
    },
    title: {
      en: 'Standalone TTY / DRM + libinput Session',
      ru: 'Полноценный запуск вне nested-режима',
    },
    description: {
      en: 'Full standalone desktop session from TTY using the DRM/libinput backend rather than running nested inside another compositor.',
      ru: 'Запуск полноценного сеанса из TTY на бэкенде DRM/libinput вместо вложенного окна в другом композиторе.',
    },
  },
];
