import type { DocSection } from '../types/site';

export const documentationSections: DocSection[] = [
  {
    id: 'getting-started',
    title: {
      en: 'Getting Started',
      ru: 'Начало работы',
    },
    description: {
      en: 'Overview of Caustic DE, the desktop experience, built-in features, and current Early Alpha status (v0.3.0).',
      ru: 'Обзор Caustic DE, устройство рабочего стола, встроенные возможности и текущий статус ранней альфа-версии (v0.3.0).',
    },
    status: 'available',
    headings: [
      {
        id: 'what-is-caustic',
        title: { en: 'What is Caustic DE', ru: 'Что такое Caustic DE' },
      },
      {
        id: 'desktop-experience',
        title: { en: 'The Desktop Experience', ru: 'Опыт рабочего стола' },
      },
      {
        id: 'built-in-features',
        title: { en: 'Built-in Features', ru: 'Встроенные возможности' },
      },
      {
        id: 'application-discovery',
        title: { en: 'Linux Application Discovery', ru: 'Поиск Linux-приложений' },
      },
    ],
    blocks: [
      {
        type: 'heading',
        id: 'what-is-caustic',
        text: { en: 'What is Caustic DE', ru: 'Что такое Caustic DE' },
      },
      {
        type: 'paragraph',
        text: {
          en: '**Caustic-DE** is a native Wayland desktop environment for **Arch Linux**, built from the ground up in **Rust** and licensed under **GPL-3.0**. Rather than layering a shell over an existing compositor, Caustic brings together its own compositor, desktop shell, settings app, and CLI utilities as parts of one cohesive system.',
          ru: '**Caustic-DE** — нативная Wayland-среда рабочего стола для **Arch Linux**, написанная с нуля на **Rust** и распространяемая под лицензией **GPL-3.0**. Вместо надстройки поверх чужого композитора проект объединяет собственный композитор, оболочку, приложение настроек и CLI-утилиты в единую систему.',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Caustic runs directly on **Wayland without XWayland** and follows three core principles: **Fast. Convenient. Beautiful.**',
          ru: 'Среда работает напрямую на **Wayland без XWayland** и опирается на три ключевых принципа: **Fast. Convenient. Beautiful.**',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Fast** — Efficient Rust components, hardware-accelerated rendering, and responsive interactions.',
            ru: '**Fast** — эффективные компоненты на Rust, аппаратно-ускоренная отрисовка и отзывчивый отклик интерфейса.',
          },
          {
            en: '**Convenient** — Straightforward layout, GNOME-style workspace dots, Control Center, and dedicated settings UI.',
            ru: '**Convenient** — понятная компоновка, рабочие столы с точками, Control Center и собственное приложение настроек.',
          },
          {
            en: '**Beautiful** — Balanced geometry, rounded screen & window corners, wallpapers or caustic shaders, and smooth surfaces.',
            ru: '**Beautiful** — выверенная геометрия, скругление углов экрана и окон, обои или каустический шейдер, полупрозрачные поверхности.',
          },
        ],
      },
      {
        type: 'note',
        title: {
          en: 'Early Alpha — Active Development (v0.3.0)',
          ru: 'Ранняя альфа — активная разработка (v0.3.0)',
        },
        text: {
          en: 'Caustic-DE is an experimental project and is not yet production-ready. Some functionality is incomplete, and bugs or window issues in real applications are actively being worked on.',
          ru: 'Caustic-DE — экспериментальный проект, который пока не готов к повседневному использованию. Часть функций ещё в разработке, а ошибки в поведении отдельных приложений активно исправляются.',
        },
      },
      {
        type: 'heading',
        id: 'desktop-experience',
        text: { en: 'The Desktop Experience', ru: 'Опыт рабочего стола' },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Top panel** — Displays the active application name in **bold** alongside its window title on the left; clicking the **Caustic** logo opens `caustic-settings`. Workspace dots switch workspaces on click or scroll wheel, and the right status icons toggle **Control Center**.',
            ru: '**Верхняя панель** — слева выводится имя активного приложения жирным шрифтом и заголовок окна; клик по логотипу **Caustic** открывает `caustic-settings`. Точки рабочих столов переключаются кликом и колесом мыши, а значки справа открывают **Control Center**.',
          },
          {
            en: '**Control Center** — Built-in **Wi-Fi**, **Bluetooth**, **Display**, and **Sound** (`wpctl`) controls, dark/light theme toggle, screen lock, Settings & Wallpaper shortcut, and battery status. Opens without stealing app focus and closes by clicking anywhere outside.',
            ru: '**Control Center** — разделы **Wi-Fi**, **Bluetooth**, **Display** и **Sound** (`wpctl`), переключатель темы, блокировка экрана, кнопка настроек и батарея. Не забирает фокус у окна и закрывается кликом в любом месте вне панели.',
          },
          {
            en: '**Bottom dock** — Combines pinned apps with running unpinned apps (matched by `app_id` with Papirus icons) backed by a `/proc` process registry. Clicking focuses open windows across workspaces, launches unstarted apps, or re-triggers a new window on live windowless processes.',
            ru: '**Нижний док** — объединяет закреплённые и запущенные приложения без ярлыка (по `app_id` с иконками Papirus) на базе реестра `/proc`. Клик выводит окна на передний план, запускает программу или открывает новое окно у живого процесса без окон.',
          },
          {
            en: '**Server-side Window Decorations & Popups** — Rounded top corners (`1 px` inward patch), `GL_DITHER` disabled, centered pixel-aligned title text via `fc-match` (`Inter` / `sans` fallback, `…` truncation; native CSD headers for Chromium/GTK), polite `×` close (second `×` click force-kills), maximize/fullscreen bounded below the panel, XDG popup menus, and 0.24s window fade-in.',
            ru: '**Серверные заголовки и всплывающие окна** — скругление углов с перекрытием `1 px`, отключённый `GL_DITHER`, центрированный чёткий заголовок через `fc-match` (`Inter` / `sans`, обрезка `…`; свои шапки у Chromium/GTK), вежливое закрытие по `×` (повторный клик убивает зависший процесс), разворачивание строго под панелью, XDG-меню и проявление за 0,24 с.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'built-in-features',
        text: { en: 'Built-in Features', ru: 'Встроенные возможности' },
      },
      {
        type: 'list',
        items: [
          {
            en: '**GPU-Accelerated GLSL Effects** — Background blur with configurable intensity, Dual-Kawase blur for the lock screen, specular highlights, and caustic background shader.',
            ru: '**GLSL-эффекты с GPU-ускорением** — настраиваемое размытие фона, размытие Dual-Kawase для экрана блокировки, блики и шейдер каустики.',
          },
          {
            en: '**Integrated Screen Capture** — Screenshot capture via `wlr-screencopy`, PipeWire streaming, and `causticctl` controls.',
            ru: '**Встроенный захват экрана** — скриншоты через `wlr-screencopy`, потоковая передача через PipeWire и управление из `causticctl`.',
          },
          {
            en: '**Native Screen Lock** — Wayland session lock via `ext-session-lock-v1`, PAM authentication, and Dual-Kawase background blur.',
            ru: '**Нативная блокировка экрана** — блокировка сессии через `ext-session-lock-v1`, аутентификация PAM и размытие Dual-Kawase.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'application-discovery',
        text: { en: 'Linux Application Discovery', ru: 'Поиск Linux-приложений' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Role-based discovery searches `PATH` for terminals, file managers, editors, system monitors, and launchers. The `@settings` role looks for `caustic-settings` alongside the binary or in `PATH` first, falling back to a config editor only if unavailable.',
          ru: 'Ролевой поиск сканирует `PATH` для терминалов, файловых менеджеров, редакторов, системных мониторов и лаунчеров. Роль `@settings` сначала ищет `caustic-settings` рядом с бинарником или в `PATH`, и только затем обращается к редактору конфига.',
        },
      },
    ],
  },
  {
    id: 'installation',
    title: {
      en: 'Installation',
      ru: 'Установка',
    },
    description: {
      en: 'Installing system dependencies on Arch Linux, configuring seatd, and installing via makepkg.',
      ru: 'Установка системных зависимостей на Arch Linux, настройка seatd и установка пакета через makepkg.',
    },
    status: 'available',
    headings: [
      {
        id: 'system-dependencies',
        title: { en: '1. Install Dependencies', ru: '1. Установка зависимостей' },
      },
      {
        id: 'seatd-setup',
        title: { en: '2. Enable seatd & User Group', ru: '2. Настройка seatd и группы seat' },
      },
      {
        id: 'arch-package',
        title: { en: '3. Install Arch Package', ru: '3. Сборка и установка пакета Arch' },
      },
    ],
    blocks: [
      {
        type: 'paragraph',
        text: {
          en: 'Caustic-DE targets **Arch Linux**. Install the required toolchain, Wayland libraries, PipeWire, `seatd`, and `pam` before building or packaging.',
          ru: 'Caustic-DE ориентирован на **Arch Linux**. Перед сборкой или установкой пакета установите инструменты сборки, библиотеки Wayland, PipeWire, `seatd` и `pam`.',
        },
      },
      {
        type: 'heading',
        id: 'system-dependencies',
        text: { en: '1. Install Dependencies', ru: '1. Установка зависимостей' },
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'pacman',
        code: `sudo pacman -S --needed \\
  git rust pkgconf clang \\
  wayland libinput mesa libxkbcommon \\
  pipewire dbus seatd pam \\
  tumbler inter-font ttf-dejavu`,
      },
      {
        type: 'heading',
        id: 'seatd-setup',
        text: { en: '2. Enable seatd & User Group', ru: '2. Настройка seatd и группы seat' },
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'seatd',
        code: `sudo systemctl enable --now seatd
sudo usermod -aG seat "$USER"`,
      },
      {
        type: 'note',
        title: {
          en: 'Re-login & Optional Runtime Packages',
          ru: 'Повторный вход и рекомендуемые пакеты',
        },
        text: {
          en: 'Log out and log back in for the `seat` group membership change to take effect. `tumbler` enables file manager thumbnails over D-Bus, and `inter-font` / `ttf-dejavu` provide full Latin + Cyrillic glyph coverage for server-side window titles via `fc-match`.',
          ru: 'Выйдите из системы и войдите снова, чтобы изменения членства в группе `seat` вступили в силу. Пакет `tumbler` нужен для миниатюр в Thunar через D-Bus, а `inter-font` / `ttf-dejavu` обеспечивают отображение латиницы и кириллицы в заголовках окон через `fc-match`.',
        },
      },
      {
        type: 'heading',
        id: 'arch-package',
        text: { en: '3. Install Arch Package', ru: '3. Сборка и установка пакета Arch' },
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'packaging',
        code: `git clone https://github.com/MaksLLL-prog/Caustic-DE.git
cd Caustic-DE/packaging
makepkg -si`,
      },
    ],
  },
  {
    id: 'build-run',
    title: {
      en: 'Build & Run',
      ru: 'Сборка и запуск',
    },
    description: {
      en: 'Building the Rust workspace, running nested fullscreen or windowed modes, and keyboard/mouse shortcuts.',
      ru: 'Сборка проекта на Rust, запуск в полноэкранном или оконном режиме, а также таблица горячих клавиш и мыши.',
    },
    status: 'available',
    headings: [
      {
        id: 'clone-and-build',
        title: { en: 'Clone & Build Workspace', ru: 'Клонирование и сборка проекта' },
      },
      {
        id: 'development-mode',
        title: { en: 'Nested Fullscreen & Windowed Mode', ru: 'Полноэкранный и оконный режим' },
      },
      {
        id: 'shortcuts-reference',
        title: { en: 'Keyboard & Mouse Shortcuts', ru: 'Сочетания клавиш и мыши' },
      },
      {
        id: 'backends-comparison',
        title: { en: 'Display & Testing Backends', ru: 'Бэкенды вывода и тестирования' },
      },
    ],
    blocks: [
      {
        type: 'heading',
        id: 'clone-and-build',
        text: { en: 'Clone & Build Workspace', ru: 'Клонирование и сборка проекта' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Clone the repository and build the workspace (`caustic-comp`, `caustic-shell`, `caustic-settings`, and `causticctl`):',
          ru: 'Клонируйте репозиторий и соберите рабочий проект (`caustic-comp`, `caustic-shell`, `caustic-settings` и `causticctl`):',
        },
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'cargo build',
        code: `git clone https://github.com/MaksLLL-prog/Caustic-DE.git
cd Caustic-DE
cargo build --workspace`,
      },
      {
        type: 'heading',
        id: 'development-mode',
        text: { en: 'Nested Fullscreen & Windowed Mode', ru: 'Полноэкранный и оконный режим' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'By default, the nested `winit` backend opens fullscreen using your native output size without stretching. Set `CAUSTIC_WINDOWED=1` to launch in a regular window inside your existing desktop session:',
          ru: 'По умолчанию вложенный бэкенд `winit` открывается на весь экран с родным размером вывода без растяжения. Чтобы запустить композитор в обычном окне, используйте `CAUSTIC_WINDOWED=1`:',
        },
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'nested winit',
        code: `# Recommended: run with D-Bus session (required for Thunar / thumbnailer)
dbus-run-session cargo run -p caustic-comp -- --backend winit

# Windowed mode instead of native fullscreen
CAUSTIC_WINDOWED=1 dbus-run-session cargo run -p caustic-comp -- --backend winit`,
      },
      {
        type: 'heading',
        id: 'shortcuts-reference',
        text: { en: 'Keyboard & Mouse Shortcuts', ru: 'Сочетания клавиш и мыши' },
      },
      {
        type: 'table',
        monoFirstCol: true,
        headers: [
          { en: 'Shortcut / Action', ru: 'Сочетание / Действие' },
          { en: 'Behavior', ru: 'Действие' },
        ],
        rows: [
          [
            { en: 'Super + Q / × button', ru: 'Super + Q / кнопка ×' },
            { en: 'Polite close (clicking × a second time force-kills an unresponsive app)', ru: 'Вежливое закрытие (повторный клик по × принудительно завершает зависшее приложение)' },
          ],
          [
            { en: 'Super + 1..5', ru: 'Super + 1..5' },
            { en: 'Switch to workspace 1–5', ru: 'Переключиться на рабочий стол 1–5' },
          ],
          [
            { en: 'Super + Left / Right', ru: 'Super + ← / →' },
            { en: 'Switch to previous / next workspace', ru: 'Переключиться на соседний рабочий стол' },
          ],
          [
            { en: 'Super + Enter', ru: 'Super + Enter' },
            { en: 'Open detected terminal', ru: 'Открыть терминал' },
          ],
          [
            { en: 'Super + Tab', ru: 'Super + Tab' },
            { en: 'Cycle open windows', ru: 'Переключение между окнами' },
          ],
          [
            { en: 'Titlebar / CSD header / Super or Alt + Left Drag', ru: 'Заголовок / CSD-шапка / Super или Alt + ЛКМ' },
            { en: 'Move window (including client-requested move)', ru: 'Переместить окно (включая запросы от GTK/Chromium)' },
          ],
          [
            { en: 'Any edge or corner (8px out / 3px in) / Super or Alt + Right Drag', ru: 'Любой край или угол (8 px снаружи / 3 px внутри) / Super или Alt + ПКМ' },
            { en: 'Resize window from any edge or corner', ru: 'Растянуть окно за любой край или угол' },
          ],
        ],
      },
      {
        type: 'heading',
        id: 'backends-comparison',
        text: { en: 'Display & Testing Backends', ru: 'Бэкенды вывода и тестирования' },
      },
      {
        type: 'table',
        headers: [
          { en: 'Display & Hardware', ru: 'Дисплей и оборудование' },
          { en: 'Development & Testing', ru: 'Разработка и тестирование' },
        ],
        rows: [
          [
            { en: 'Native Wayland operation without XWayland', ru: 'Нативный Wayland без XWayland' },
            { en: 'Nested `winit` backend (fullscreen by default)', ru: 'Вложенный бэкенд `winit` (полный экран по умолчанию)' },
          ],
          [
            { en: 'DRM/KMS hardware display backend', ru: 'Аппаратный бэкенд вывода DRM/KMS' },
            { en: 'Disable fullscreen with `CAUSTIC_WINDOWED=1`', ru: 'Оконный режим через `CAUSTIC_WINDOWED=1`' },
          ],
          [
            { en: 'Multi-monitor, HiDPI, fractional scaling', ru: 'Несколько мониторов, HiDPI и дробный масштаб' },
            { en: 'Test inside an existing graphical session without switching TTYs', ru: 'Тестирование внутри текущей сессии без переключения TTY' },
          ],
          [
            { en: 'VRR / Adaptive Sync, 120 Hz / 144 Hz', ru: 'VRR / Adaptive Sync, 120 Гц / 144 Гц' },
            { en: '—', ru: '—' },
          ],
        ],
      },
    ],
  },
  {
    id: 'configuration',
    title: {
      en: 'Configuration',
      ru: 'Конфигурация',
    },
    description: {
      en: 'Managing ~/.config/caustic/caustic.toml manually or via caustic-settings with live reload and .bak backups.',
      ru: 'Настройка ~/.config/caustic/caustic.toml вручную или через caustic-settings с обновлением на лету и резервными копиями .bak.',
    },
    status: 'available',
    headings: [
      {
        id: 'config-location',
        title: { en: 'Configuration File & caustic-settings', ru: 'Файл конфигурации и caustic-settings' },
      },
      {
        id: 'appearance-section',
        title: { en: '[appearance] — Theme, Corners & Wallpaper', ru: '[appearance] — тема, углы и обои' },
      },
      {
        id: 'shell-section',
        title: { en: '[shell] — Desktop Layout', ru: '[shell] — макет рабочего стола' },
      },
      {
        id: 'compositor-section',
        title: { en: 'Compositor — Window Appearance', ru: 'Композитор — оформление окон' },
      },
    ],
    blocks: [
      {
        type: 'heading',
        id: 'config-location',
        text: { en: 'Configuration File & caustic-settings', ru: 'Файл конфигурации и caustic-settings' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Caustic stores its configuration in TOML at `~/.config/caustic/caustic.toml`. You can edit this file directly or use the **caustic-settings** graphical app (with Appearance, Wallpaper, and Shell tabs), which writes the full config and creates a `.bak` backup beforehand.',
          ru: 'Конфигурация хранится в формате TOML по пути `~/.config/caustic/caustic.toml`. Файл можно редактировать вручную или через графическое приложение **caustic-settings** (вкладки «Оформление», «Обои», «Оболочка»), которое сохраняет конфиг целиком и предварительно создаёт резервную копию `.bak`.',
        },
      },
      {
        type: 'code',
        language: 'text',
        filename: 'config path',
        code: '~/.config/caustic/caustic.toml',
      },
      {
        type: 'note',
        title: {
          en: 'Live Reload Behavior',
          ru: 'Применение изменений на лету',
        },
        text: {
          en: 'The compositor watches and reloads configuration edits on the fly (appearance, corners, wallpaper, and window settings apply dynamically). Changes to `bar_height` and `dock_height` still take effect after restarting `caustic-shell`.',
          ru: 'Композитор перечитывает изменения конфига на лету: тема, акцент, скругления, обои и параметры окон применяются сразу. Высота панели (`bar_height`) и дока (`dock_height`) по-прежнему применяется после перезапуска `caustic-shell`.',
        },
      },
      {
        type: 'heading',
        id: 'appearance-section',
        text: { en: '[appearance] — Theme, Corners & Wallpaper', ru: '[appearance] — тема, углы и обои' },
      },
      {
        type: 'table',
        monoFirstCol: true,
        headers: [
          { en: 'Setting', ru: 'Параметр' },
          { en: 'Description', ru: 'Описание' },
        ],
        rows: [
          [
            { en: 'theme_mode', ru: 'theme_mode' },
            { en: 'Dark or light theme', ru: 'Тёмная или светлая тема оформления' },
          ],
          [
            { en: 'accent_color', ru: 'accent_color' },
            { en: 'Interface accent color', ru: 'Акцентный цвет интерфейса' },
          ],
          [
            { en: 'corner_radius', ru: 'corner_radius' },
            { en: 'Window and interface corner radius', ru: 'Радиус скругления окон и элементов интерфейса' },
          ],
          [
            { en: 'screen_corner_radius', ru: 'screen_corner_radius' },
            { en: 'Display corner rounding (default `14`; `0` disables)', ru: 'Скругление углов экрана (по умолчанию `14`; `0` выключает)' },
          ],
          [
            { en: 'wallpaper', ru: 'wallpaper' },
            { en: 'Path to PNG, JPEG, or WebP image (fills without stretching; falls back to caustic shader if missing)', ru: 'Путь к файлу PNG, JPEG или WebP (заполняет экран без растяжения; если файл не найден, остаётся каустика)' },
          ],
        ],
      },
      {
        type: 'heading',
        id: 'shell-section',
        text: { en: '[shell] — Desktop Layout', ru: '[shell] — макет рабочего стола' },
      },
      {
        type: 'table',
        monoFirstCol: true,
        headers: [
          { en: 'Setting', ru: 'Параметр' },
          { en: 'Description', ru: 'Описание' },
        ],
        rows: [
          [
            { en: 'bar_height', ru: 'bar_height' },
            { en: 'Top panel height (requires `caustic-shell` restart)', ru: 'Высота верхней панели (требует перезапуска `caustic-shell`)' },
          ],
          [
            { en: 'dock_height', ru: 'dock_height' },
            { en: 'Bottom dock height (requires `caustic-shell` restart)', ru: 'Высота нижнего дока (требует перезапуска `caustic-shell`)' },
          ],
        ],
      },
      {
        type: 'heading',
        id: 'compositor-section',
        text: { en: 'Compositor — Window Appearance', ru: 'Композитор — оформление окон' },
      },
      {
        type: 'table',
        monoFirstCol: true,
        headers: [
          { en: 'Setting', ru: 'Параметр' },
          { en: 'Description', ru: 'Описание' },
        ],
        rows: [
          [
            { en: 'border_width', ru: 'border_width' },
            { en: 'Window border thickness', ru: 'Толщина рамки окна' },
          ],
          [
            { en: 'active_border', ru: 'active_border' },
            { en: 'Focused window border color', ru: 'Цвет рамки активного окна' },
          ],
          [
            { en: 'inactive_border', ru: 'inactive_border' },
            { en: 'Unfocused window border color', ru: 'Цвет рамки неактивного окна' },
          ],
          [
            { en: 'caustic_intensity', ru: 'caustic_intensity' },
            { en: 'Intensity of the Caustic visual effect', ru: 'Интенсивность визуального эффекта каустики' },
          ],
        ],
      },
    ],
  },
  {
    id: 'architecture',
    title: {
      en: 'Architecture',
      ru: 'Архитектура',
    },
    description: {
      en: 'Workspace components, Unix Domain Socket IPC, per-corner window rounding, and technology stack.',
      ru: 'Компоненты среды, взаимодействие через Unix Domain Sockets, поугловое скругление и технологический стек.',
    },
    status: 'available',
    headings: [
      {
        id: 'workspace-components',
        title: { en: 'Workspace Components', ru: 'Компоненты среды' },
      },
      {
        id: 'ipc-and-protocols',
        title: { en: 'IPC & Rendering Details', ru: 'Межпроцессное взаимодействие и отрисовка' },
      },
      {
        id: 'technology-stack',
        title: { en: 'Technology Stack', ru: 'Технологический стек' },
      },
    ],
    blocks: [
      {
        type: 'heading',
        id: 'workspace-components',
        text: { en: 'Workspace Components', ru: 'Компоненты среды' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Caustic is split into dedicated Rust components that share a unified `caustic-ui` visual system across the shell, Control Center, and settings app:',
          ru: 'Проект разделён на независимые компоненты на Rust с единой визуальной системой `caustic-ui` для оболочки, Control Center и приложения настроек:',
        },
      },
      {
        type: 'table',
        monoFirstCol: true,
        headers: [
          { en: 'Component', ru: 'Компонент' },
          { en: 'Responsibility', ru: 'Назначение' },
        ],
        rows: [
          [
            { en: 'caustic-comp', ru: 'caustic-comp' },
            { en: 'Wayland compositor, /proc app registry, window/workspace bounds, server titlebars, and GL rendering (GL_DITHER disabled)', ru: 'Wayland-композитор, реестр приложений (/proc), границы окон, заголовки и отрисовка (без GL_DITHER)' },
          ],
          [
            { en: 'caustic-shell', ru: 'caustic-shell' },
            { en: 'Panel (active app/title & workspace dots), dynamic Papirus dock, and Control Center (Wi-Fi, Bluetooth, Display, Sound)', ru: 'Панель (имя приложения, заголовок, столы), динамический док Papirus и Control Center (Wi-Fi, Bluetooth, Display, Sound)' },
          ],
          [
            { en: 'caustic-settings', ru: 'caustic-settings' },
            { en: 'Graphical settings app (Appearance, Wallpaper, Shell tabs) with .bak config backups', ru: 'Графическое приложение настроек (Оформление, Обои, Оболочка) с копиями .bak' },
          ],
          [
            { en: 'causticctl', ru: 'causticctl' },
            { en: 'Command-line control and desktop utilities', ru: 'Управление из командной строки и утилиты среды' },
          ],
        ],
      },
      {
        type: 'heading',
        id: 'ipc-and-protocols',
        text: { en: 'IPC & Rendering Details', ru: 'Межпроцессное взаимодействие и отрисовка' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Components communicate over **Unix Domain Sockets**. OpenGL `GL_DITHER` is disabled across all render passes, per-line title textures use nearest pixel-aligned sampling, and corner patches extend `1 px` inward under the border (planned for full replacement by `rounded_surface.frag`).',
          ru: 'Компоненты взаимодействуют через **Unix Domain Sockets**. Во всех проходах OpenGL отключён `GL_DITHER`, строковые текстуры заголовков используют выборку без сглаживания, а заплатки скруглённых углов заходят на `1 px` внутрь под рамку (в будущем планируется переход на шейдер `rounded_surface.frag`).',
        },
      },
      {
        type: 'heading',
        id: 'technology-stack',
        text: { en: 'Technology Stack', ru: 'Технологический стек' },
      },
      {
        type: 'table',
        monoFirstCol: true,
        headers: [
          { en: 'Technology', ru: 'Технология' },
          { en: 'Purpose', ru: 'Роль в системе' },
        ],
        rows: [
          [
            { en: 'Rust', ru: 'Rust' },
            { en: 'Core development language', ru: 'Основной язык разработки' },
          ],
          [
            { en: 'Wayland / smithay 0.5.1', ru: 'Wayland / smithay 0.5.1' },
            { en: 'Native display protocol and compositor stack (no XWayland)', ru: 'Нативный протокол отображения и стек композитора (без XWayland)' },
          ],
          [
            { en: 'DRM/KMS & winit', ru: 'DRM/KMS и winit' },
            { en: 'Hardware and nested display backends', ru: 'Аппаратный и вложенный бэкенды вывода' },
          ],
          [
            { en: 'GLSL', ru: 'GLSL' },
            { en: 'Caustic, blur, and rounded corner shaders', ru: 'Шейдеры каустики, размытия и скругления' },
          ],
          [
            { en: 'PipeWire & wpctl', ru: 'PipeWire и wpctl' },
            { en: 'Screen capture streaming and Control Center audio controls', ru: 'Захват экрана и управление громкостью в Control Center' },
          ],
          [
            { en: 'PAM', ru: 'PAM' },
            { en: 'Lock screen authentication (`ext-session-lock-v1`)', ru: 'Аутентификация на экране блокировки (`ext-session-lock-v1`)' },
          ],
          [
            { en: 'TOML & Unix Domain Sockets', ru: 'TOML и Unix Domain Sockets' },
            { en: 'Configuration and inter-component IPC', ru: 'Конфигурация и межпроцессный обмен' },
          ],
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: {
      en: 'Troubleshooting',
      ru: 'Решение проблем',
    },
    description: {
      en: 'Known Early Alpha limitations, seatd checks, shell restarts, and reporting window or app bugs.',
      ru: 'Известные ограничения ранней альфа-версии, проверки seatd, перезапуск оболочки и отчёты об ошибках.',
    },
    status: 'available',
    headings: [
      {
        id: 'known-limitations',
        title: { en: 'Known Limitations & Active Issues', ru: 'Известные ограничения и активные проблемы' },
      },
      {
        id: 'seatd-permissions',
        title: { en: 'seatd & Group Permissions', ru: 'Права seatd и группа seat' },
      },
      {
        id: 'shell-restart',
        title: { en: 'Shell Layout Changes Not Applying', ru: 'Размеры панели и дока не обновились' },
      },
      {
        id: 'reporting-bugs',
        title: { en: 'Reporting Window & Mouse Issues', ru: 'Отчёты об ошибках окон и мыши' },
      },
    ],
    blocks: [
      {
        type: 'heading',
        id: 'known-limitations',
        text: { en: 'Known Limitations & Active Issues', ru: 'Известные ограничения и активные проблемы' },
      },
      {
        type: 'list',
        items: [
          {
            en: '**Clicking Outside Popup Menus** — XDG popups (Chromium menus, dropdowns, Thunar context menus) render, take clicks, and redraw, but clicking outside a menu does not dismiss it yet because popup grab is not implemented. Select an item or press `Esc` to close.',
            ru: '**Закрытие всплывающих меню кликом вне области** — XDG-меню (списки Chromium, контекстные меню Thunar) отрисовываются и принимают клики, но клик вне меню пока не закрывает их без popup grab. Для закрытия выберите пункт или нажмите `Esc`.',
          },
          {
            en: '**Thunar `FileManager1` / Thumbnailer Warnings** — These indicate missing D-Bus session services rather than a compositor bug. Install `tumbler` and launch the compositor through `dbus-run-session`. Chromium `chrome://newtab/` errors are harmless.',
            ru: '**Предупреждения Thunar (`FileManager1` / thumbnailer)** — означают отсутствие сервисов D-Bus в сеансе, а не ошибку композитора. Установите `tumbler` и запускайте композитор через `dbus-run-session`. Ошибки Chromium про `chrome://newtab/` безвредны.',
          },
          {
            en: '**`foot` Terminal Warnings & Exit Code 1** — `primary selection` and `XDG activation` are now supported. Remaining warnings about server cursors, `text-input`, and `xdg-toplevel-icon` are harmless, and `foot` exiting with status `1` is a normal Hangup signal on close.',
            ru: '**Предупреждения `foot` и код выхода 1** — `primary selection` (средняя кнопка) и `XDG activation` уже реализованы. Предупреждения про серверные курсоры, `text-input` и `xdg-toplevel-icon` безвредны, а статус выхода `1` у `foot` — обычный сигнал Hangup при закрытии.',
          },
          {
            en: '**Host Cursor in Nested Mode** — The compositor does not draw its own cursor yet; the host cursor remains visible.',
            ru: '**Курсор хоста** — композитор пока не рисует собственный курсор, отображается курсор хоста.',
          },
        ],
      },
      {
        type: 'heading',
        id: 'seatd-permissions',
        text: { en: 'seatd & Group Permissions', ru: 'Права seatd и группа seat' },
      },
      {
        type: 'code',
        language: 'bash',
        filename: 'verify seatd',
        code: `sudo systemctl enable --now seatd
sudo usermod -aG seat "$USER"`,
      },
      {
        type: 'heading',
        id: 'shell-restart',
        text: { en: 'Shell Layout Changes Not Applying', ru: 'Размеры панели и дока не обновились' },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Compositor settings, theme, accent color, corners, and wallpapers update dynamically when `~/.config/caustic/caustic.toml` changes, while `bar_height` and `dock_height` still require restarting `caustic-shell`.',
          ru: 'Параметры композитора, тема, акцент, углы и обои применяются на лету при изменении `~/.config/caustic/caustic.toml`, а изменение `bar_height` и `dock_height` по-прежнему требует перезапуска `caustic-shell`.',
        },
      },
      {
        type: 'heading',
        id: 'reporting-bugs',
        text: { en: 'Reporting App Freezes & Visual Artifacts', ru: 'Отчёты о зависаниях окон и артефактах' },
      },
      {
        type: 'paragraph',
        text: {
          en: '`Super+Q` and `✕` send a polite close request without automatically killing the process; click `✕` a second time to forcefully terminate a hung app. If a window freezes or any corner/glyph artifacts remain, include a zoomed screenshot and compositor logs on GitHub Issues (`MaksLLL-prog/Caustic-DE`).',
          ru: '`Super+Q` и `✕` отправляют вежливый запрос закрытия без автоматического убийства процесса — для принудительного завершения зависшего приложения нажмите `✕` повторно. Если окно зависло или остались артефакты углов/глифов, приложите увеличенный фрагмент скриншота и лог композитора в GitHub Issues (`MaksLLL-prog/Caustic-DE`).',
        },
      },
    ],
  },
];
