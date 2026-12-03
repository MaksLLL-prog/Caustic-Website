import type { RoadmapItem } from '../types/site';

/**
 * Caustic DE Roadmap items.
 *
 * Easily editable status field: 'in-progress' | 'planned' | 'completed'.
 */
export const roadmapItems: RoadmapItem[] = [
  // --- COMPLETED ---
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
      en: 'XDG Popups, 3s Force-Close, Primary Selection & Light Caustic',
      ru: 'Всплывающие окна, закрытие за 3 с, Primary Selection и светлая тема',
    },
    description: {
      en: 'Rendering, click input, and redraw for XDG popups/menus, polite close with 3-second timeout or second-× force kill, primary selection (middle-click), XDG activation, and blue-water caustic light theme.',
      ru: 'Отрисовка и клики во всплывающих меню, принудительное закрытие через 3 с или повторным нажатием ×, средняя кнопка (primary selection), XDG activation и голубая вода с каустикой в светлой теме.',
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
      en: 'Popup Grab, Freeze Diagnostics & Remaining App Edge Cases',
      ru: 'Popup grab, диагностика зависаний и стабильность приложений',
    },
    description: {
      en: 'Implementing popup grab to close menus on outside clicks, verifying the Super focus-loss fix, and investigating any remaining client window freezes via compositor logs.',
      ru: 'Добавление popup grab для закрытия меню кликом вне области, проверка фикса залипания Super и поиск причин возможных зависаний приложений по логам композитора.',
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
    id: 'control-center-dismiss',
    status: 'planned',
    area: {
      en: 'Shell',
      ru: 'Оболочка',
    },
    title: {
      en: 'Control Center Outside-Click & Esc Dismissal',
      ru: 'Закрытие Control Center кликом вне панели и по Esc',
    },
    description: {
      en: 'Close Control Center by clicking anywhere outside or pressing Esc using a backdrop surface or keyboard focus request.',
      ru: 'Закрытие Control Center кликом вне панели и клавишей Esc через прозрачную поверхность или запрос фокуса клавиатуры.',
    },
  },
  {
    id: 'notifications-daemon',
    status: 'planned',
    area: {
      en: 'Shell & D-Bus',
      ru: 'Оболочка и D-Bus',
    },
    title: {
      en: 'System Notifications (org.freedesktop.Notifications)',
      ru: 'Уведомления через zbus',
    },
    description: {
      en: 'Implement org.freedesktop.Notifications via zbus with panel-styled popup cards and notification history inside Control Center.',
      ru: 'Реализация org.freedesktop.Notifications через zbus, всплывающие карточки в стиле панели и история уведомлений в Control Center.',
    },
  },
  {
    id: 'activities-overview',
    status: 'planned',
    area: {
      en: 'Workspaces',
      ru: 'Рабочие столы',
    },
    title: {
      en: 'Window & Workspace Overview',
      ru: 'Обзор окон и рабочих столов',
    },
    description: {
      en: 'GNOME Activities-style overview triggered by Super showing live window thumbnails, workspace dots, and drag-and-drop between workspaces.',
      ru: 'Обзор по клавише Super как Activities в GNOME: миниатюры окон, точки столов и перетаскивание окон между рабочими столами.',
    },
  },
  {
    id: 'native-app-launcher',
    status: 'planned',
    area: {
      en: 'Applications',
      ru: 'Приложения',
    },
    title: {
      en: 'Native .desktop Application Launcher',
      ru: 'Собственный лаунчер приложений',
    },
    description: {
      en: 'Built-in .desktop file search with Papirus icon support replacing external fuzzel.',
      ru: 'Собственный поиск по .desktop файлам с иконками Papirus вместо внешнего fuzzel.',
    },
  },
  {
    id: 'expanded-settings-and-cc',
    status: 'planned',
    area: {
      en: 'Shell & Settings',
      ru: 'Оболочка и настройки',
    },
    title: {
      en: 'Expanded Settings & Control Center Controls',
      ru: 'Расширение настроек и Control Center',
    },
    description: {
      en: 'Keyboard (layouts, hotkeys), mouse/touchpad, and display (scale, refresh rate) tabs; brightness, Wi-Fi/Bluetooth lists, and Do Not Disturb.',
      ru: 'Вкладки клавиатуры (раскладки, хоткеи), мыши/тачпада и экрана (масштаб, частота); яркость, списки Wi-Fi и Bluetooth, режим «Не беспокоить».',
    },
  },
  {
    id: 'lockscreen-launcher-caustic-ui',
    status: 'planned',
    issueNumber: 2,
    issueUrl: 'https://github.com/MaksLLL-prog/Caustic-DE/issues/2',
    area: {
      en: 'Interface',
      ru: 'Интерфейс',
    },
    title: {
      en: 'Lock Screen & Launcher caustic-ui Alignment',
      ru: 'Единый стиль экрана блокировки и лаунчера',
    },
    description: {
      en: 'Migrate the screen lock and application launcher to caustic-ui to match the panel, dock, settings, and Control Center.',
      ru: 'Перевод экрана блокировки и лаунчера на caustic-ui для полного визуального единства с панелью, доком и настройками.',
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
  {
    id: 'shader-rounded-windows',
    status: 'planned',
    area: {
      en: 'Rendering',
      ru: 'Отрисовка',
    },
    title: {
      en: 'Shader-Based Window Rounding (rounded_surface.frag)',
      ru: 'Скругление окон через шейдер без заплаток',
    },
    description: {
      en: 'Render window corners directly via rounded_surface.frag instead of covering corners with background patches, eliminating shadow edge artifacts.',
      ru: 'Отрисовка скруглённых углов окон напрямую через rounded_surface.frag вместо перекрытия фоном, чтобы убрать артефакты на краях теней.',
    },
  },
];
