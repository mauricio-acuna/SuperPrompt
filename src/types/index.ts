// Global type definitions for SuperPrompt

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  category: PromptCategory;
  tags: string[];
  content: string;
  variables?: PromptVariable[];
  examples?: PromptExample[];
  author: string;
  createdAt: string;
  updatedAt: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  rating?: number;
  usageCount?: number;
}

export interface PromptVariable {
  name: string;
  description: string;
  type: 'string' | 'number' | 'boolean' | 'array' | 'object';
  required: boolean;
  defaultValue?: any;
  examples?: string[];
}

export interface PromptExample {
  title: string;
  description: string;
  input: Record<string, any>;
  expectedOutput: string;
}

export interface PromptCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  parentId?: string;
  order: number;
}

export interface UserContext {
  projectType: 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'data-science' | 'devops';
  techStack: string[];
  experience: 'junior' | 'mid' | 'senior' | 'lead';
  preferences: {
    codeStyle: string;
    framework: string;
    language: string;
  };
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  type: 'prompt' | 'guide' | 'example' | 'tool';
  url: string;
  category: string;
  tags: string[];
  relevanceScore: number;
}

export interface NavigationItem {
  id: string;
  title: string;
  href: string;
  icon?: string;
  children?: NavigationItem[];
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter: string;
    github: string;
    discord: string;
  };
}

export interface Author {
  name: string;
  avatar?: string;
  bio?: string;
  twitter?: string;
  github?: string;
  website?: string;
}

export interface ContentMeta {
  title: string;
  description: string;
  category: string;
  tags: string[];
  author: string;
  date: string;
  readingTime?: string;
  featured?: boolean;
  draft?: boolean;
}

// Component Props Types
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  hoverable?: boolean;
}

export interface AlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface SearchResponse {
  results: SearchResult[];
  totalCount: number;
  facets: {
    categories: Array<{ name: string; count: number }>;
    tags: Array<{ name: string; count: number }>;
    types: Array<{ name: string; count: number }>;
  };
}

// Utility Types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] };

export type WithOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// Theme Types
export interface ThemeColors {
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
  };
}

// MDX Types
export interface MDXFrontmatter extends ContentMeta {
  slug: string;
  toc?: boolean;
  lastModified?: string;
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}
