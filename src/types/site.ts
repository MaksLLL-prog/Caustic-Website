export type Locale = 'en' | 'ru';

export type Section = 'devlog' | 'roadmap' | 'documentation';

export type DevlogCategory =
  | 'release'
  | 'architecture'
  | 'ui'
  | 'fix'
  | 'experiment';

export interface LocalizedText {
  en: string;
  ru: string;
}

export type ContentBlock =
  | {
      type: 'paragraph';
      text: LocalizedText;
    }
  | {
      type: 'heading';
      id: string;
      text: LocalizedText;
    }
  | {
      type: 'list';
      items: LocalizedText[];
    }
  | {
      type: 'code';
      language: 'bash' | 'rust' | 'toml' | 'text';
      filename?: string;
      code: string;
    }
  | {
      type: 'note';
      title: LocalizedText;
      text: LocalizedText;
    }
  | {
      type: 'table';
      headers: LocalizedText[];
      rows: LocalizedText[][];
      monoFirstCol?: boolean;
    };

export interface DevlogPost {
  slug: string;
  date: string; // ISO YYYY-MM-DD
  category: DevlogCategory;
  title: LocalizedText;
  summary: LocalizedText;
  content: ContentBlock[];
}

export type RoadmapStatus = 'in-progress' | 'planned' | 'completed';

export interface RoadmapItem {
  id: string;
  status: RoadmapStatus;
  title: LocalizedText;
  description: LocalizedText;
  area: LocalizedText;
  issueNumber?: number;
  issueUrl?: string;
}

export type DocCategoryId =
  | 'getting-started'
  | 'installation'
  | 'build-run'
  | 'configuration'
  | 'architecture'
  | 'troubleshooting';

export interface DocHeading {
  id: string;
  title: LocalizedText;
}

export interface DocSection {
  id: DocCategoryId;
  title: LocalizedText;
  description: LocalizedText;
  status: 'available' | 'coming-soon';
  headings: DocHeading[];
  blocks: ContentBlock[];
}
