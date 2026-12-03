import type { DevlogCategory, Locale, RoadmapStatus, Section } from '../types/site';

export const GITHUB_URL = 'https://github.com/MaksLLL-prog/Caustic-DE';
export const GITHUB_ISSUES_URL = 'https://github.com/MaksLLL-prog/Caustic-DE/issues';

interface TranslationSchema {
  nav: {
    devlog: string;
    roadmap: string;
    documentation: string;
    github: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    primaryAria: string;
    mobileAria: string;
  };
  seo: Record<
    Section,
    {
      title: string;
      description: string;
    }
  >;
  heroStrip: {
    philosophy: string;
    stack: string;
  };
  devlog: {
    title: string;
    subtitle: string;
    categoriesAria: string;
    categories: Record<'all' | DevlogCategory, string>;
    readMore: string;
    backToList: string;
    noEntriesInCategory: string;
    emptyTitle: string;
    emptyDescription: string;
    emptySecondary: string;
    emptyCtaGithub: string;
    emptyCtaRoadmap: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  roadmap: {
    title: string;
    subtitle: string;
    stageNotice: string;
    issuesCta: string;
    filterAria: string;
    filters: Record<'all' | RoadmapStatus, string>;
    statuses: Record<RoadmapStatus, string>;
    emptyColumn: string;
    emptyFilter: string;
  };
  documentation: {
    title: string;
    subtitle: string;
    sidebarLabel: string;
    onThisPage: string;
    paginationAria: string;
    soonLabel: string;
    comingSoonTitle: string;
    comingSoonDescription: string;
    comingSoonNote: string;
    viewRepo: string;
    reportIssue: string;
    previous: string;
    next: string;
    copyCode: string;
    copiedCode: string;
  };
  footer: {
    tagline: string;
    stage: string;
    sectionsHeading: string;
    projectHeading: string;
    repository: string;
    issues: string;
  };
}

export const translations: Record<Locale, TranslationSchema> = {
  en: {
    nav: {
      devlog: 'Devlog',
      roadmap: 'Roadmap',
      documentation: 'Documentation',
      github: 'GitHub',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Switch language',
      primaryAria: 'Primary navigation',
      mobileAria: 'Mobile navigation',
    },
    seo: {
      devlog: {
        title: 'Devlog — Caustic DE',
        description:
          'Development log for Caustic DE: updates, architectural changes, interface work, and technical notes for the Rust Wayland desktop environment.',
      },
      roadmap: {
        title: 'Roadmap — Caustic DE',
        description:
          'Current development priorities and planned milestones for Caustic DE, a pure Wayland desktop environment for Arch Linux written in Rust.',
      },
      documentation: {
        title: 'Documentation — Caustic DE',
        description:
          'Technical documentation for Caustic DE covering architecture, getting started, and upcoming installation and configuration guides.',
      },
    },
    heroStrip: {
      philosophy: 'Fast. Convenient. Beautiful.',
      stack: 'Arch Linux · Rust · Pure Wayland',
    },
    devlog: {
      title: 'Devlog',
      subtitle:
        'Development notes, architectural decisions, interface refinements, bug fixes, and technical experiments for Caustic DE.',
      categoriesAria: 'Devlog categories',
      categories: {
        all: 'All',
        release: 'Release',
        architecture: 'Architecture',
        ui: 'Interface',
        fix: 'Fix',
        experiment: 'Experiment',
      },
      readMore: 'Read entry',
      backToList: 'Back to Devlog',
      noEntriesInCategory: 'No entries in this category yet.',
      emptyTitle: 'No devlog entries published yet',
      emptyDescription:
        'Caustic DE is in early active development. Progress updates, compositor experiments, and interface milestones will appear here as they are documented.',
      emptySecondary:
        'In the meantime, you can follow repository commits directly on GitHub or review the current development roadmap.',
      emptyCtaGithub: 'Follow on GitHub',
      emptyCtaRoadmap: 'View Roadmap',
      notFoundTitle: 'Entry not found',
      notFoundDescription:
        'The requested devlog post does not exist or has not been published yet.',
    },
    roadmap: {
      title: 'Roadmap',
      subtitle:
        'Development directions and current focus areas for Caustic DE. Statuses reflect actual project progress as an independent Early Alpha desktop environment.',
      stageNotice:
        'Caustic DE (v0.3.0 Early Alpha) is an experimental project under active development. Planned items are not yet implemented.',
      issuesCta: 'GitHub Issues',
      filterAria: 'Filter roadmap by status',
      filters: {
        all: 'All Directions',
        'in-progress': 'In Progress',
        planned: 'Planned',
        completed: 'Completed',
      },
      statuses: {
        'in-progress': 'In Progress',
        planned: 'Planned',
        completed: 'Completed',
      },
      emptyColumn: 'No completed milestones recorded yet.',
      emptyFilter: 'No roadmap items match this status yet.',
    },
    documentation: {
      title: 'Documentation',
      subtitle:
        'Reference documentation for Caustic DE (v0.3.0 Early Alpha): desktop experience, Arch Linux installation, build instructions, TOML configuration, and architecture.',
      sidebarLabel: 'Sections',
      onThisPage: 'On this page',
      paginationAria: 'Documentation pagination',
      soonLabel: 'Soon',
      comingSoonTitle: 'Documentation Coming Soon',
      comingSoonDescription:
        'This section has not been written yet because the underlying implementation is still evolving.',
      comingSoonNote:
        'To avoid outdated or inaccurate commands, setup instructions and configuration references will be published once the corresponding subsystems stabilize.',
      viewRepo: 'View Repository',
      reportIssue: 'Open GitHub Issues',
      previous: 'Previous',
      next: 'Next',
      copyCode: 'Copy',
      copiedCode: 'Copied',
    },
    footer: {
      tagline: 'Fast. Convenient. Beautiful.',
      stage: 'Native Wayland desktop environment for Arch Linux, built in Rust (GPL-3.0).',
      sectionsHeading: 'Sections',
      projectHeading: 'Project',
      repository: 'GitHub Repository',
      issues: 'Issues & Feedback',
    },
  },
  ru: {
    nav: {
      devlog: 'Девлог',
      roadmap: 'Дорожная карта',
      documentation: 'Документация',
      github: 'GitHub',
      openMenu: 'Открыть меню навигации',
      closeMenu: 'Закрыть меню навигации',
      languageLabel: 'Переключить язык',
      primaryAria: 'Основная навигация',
      mobileAria: 'Мобильная навигация',
    },
    seo: {
      devlog: {
        title: 'Девлог — Caustic DE',
        description:
          'Журнал разработки Caustic DE: обновления, архитектурные изменения, работа над интерфейсом и технические заметки о среде рабочего стола на Rust и чистом Wayland.',
      },
      roadmap: {
        title: 'Дорожная карта — Caustic DE',
        description:
          'Текущие направления и планы разработки Caustic DE — графической среды для Arch Linux на Rust и чистом Wayland без XWayland.',
      },
      documentation: {
        title: 'Документация — Caustic DE',
        description:
          'Документация проекта Caustic DE: установка на Arch Linux, сборка и запуск, конфигурация caustic.toml и архитектура компонентов.',
      },
    },
    heroStrip: {
      philosophy: 'Fast. Convenient. Beautiful.',
      stack: 'Arch Linux · Rust · Чистый Wayland',
    },
    devlog: {
      title: 'Девлог',
      subtitle:
        'Заметки о разработке, архитектурные решения, доработка интерфейса, исправления ошибок и технические эксперименты Caustic DE.',
      categoriesAria: 'Категории девлога',
      categories: {
        all: 'Все',
        release: 'Релиз',
        architecture: 'Архитектура',
        ui: 'Интерфейс',
        fix: 'Исправление',
        experiment: 'Эксперимент',
      },
      readMore: 'Читать запись',
      backToList: 'Назад в девлог',
      noEntriesInCategory: 'В этой категории пока нет публикаций.',
      emptyTitle: 'Публикаций пока нет',
      emptyDescription:
        'Caustic DE находится на ранней стадии разработки. Записи об обновлениях, архитектуре композитора и изменениях интерфейса будут появляться здесь по мере готовности.',
      emptySecondary:
        'Следить за текущими изменениями в коде можно напрямую в репозитории на GitHub или в разделе дорожной карты.',
      emptyCtaGithub: 'Перейти на GitHub',
      emptyCtaRoadmap: 'Открыть дорожную карту',
      notFoundTitle: 'Запись не найдена',
      notFoundDescription:
        'Запрошенная запись журнала разработки не существует или ещё не опубликована.',
    },
    roadmap: {
      title: 'Дорожная карта',
      subtitle:
        'Ключевые направления и прогресс разработки Caustic DE. Статусы отражают реальное состояние проекта на стадии ранней альфа-версии.',
      stageNotice:
        'Caustic DE (v0.3.0, ранняя альфа) — экспериментальный проект в активной разработке. Запланированные задачи не выдаются за реализованные.',
      issuesCta: 'GitHub Issues',
      filterAria: 'Фильтр задач по статусу',
      filters: {
        all: 'Все направления',
        'in-progress': 'В работе',
        planned: 'Запланировано',
        completed: 'Завершено',
      },
      statuses: {
        'in-progress': 'В работе',
        planned: 'Запланировано',
        completed: 'Завершено',
      },
      emptyColumn: 'Завершённых этапов пока нет.',
      emptyFilter: 'В этом статусе пока нет задач.',
    },
    documentation: {
      title: 'Документация',
      subtitle:
        'Техническая документация Caustic DE (v0.3.0, ранняя альфа): возможности среды, установка на Arch Linux, сборка, настройка caustic.toml и архитектура.',
      sidebarLabel: 'Разделы',
      onThisPage: 'Содержание',
      paginationAria: 'Навигация по разделам документации',
      soonLabel: 'Скоро',
      comingSoonTitle: 'Раздел в разработке',
      comingSoonDescription:
        'Документация для этого раздела ещё не опубликована, так как соответствующие механизмы продолжают разрабатываться.',
      comingSoonNote:
        'Чтобы не публиковать устаревшие команды или неподтверждённые параметры конфигурации, инструкции появятся здесь после стабилизации подсистем.',
      viewRepo: 'Репозиторий GitHub',
      reportIssue: 'Перейти в GitHub Issues',
      previous: 'Назад',
      next: 'Далее',
      copyCode: 'Копировать',
      copiedCode: 'Скопировано',
    },
    footer: {
      tagline: 'Fast. Convenient. Beautiful.',
      stage: 'Нативная среда рабочего стола на Wayland для Arch Linux, написанная на Rust (GPL-3.0).',
      sectionsHeading: 'Разделы',
      projectHeading: 'Проект',
      repository: 'Репозиторий GitHub',
      issues: 'Задачи и обратная связь',
    },
  },
};
