import { NavigationItem } from '@/types';

export const siteConfig = {
  name: 'SuperPrompt',
  description: 'Professional AI Development Prompts & Best Practices',
  url: 'https://superprompt.dev',
  ogImage: 'https://superprompt.dev/og.jpg',
  links: {
    twitter: 'https://twitter.com/superprompt',
    github: 'https://github.com/mauricio-acuna-labs/SuperPrompt',
    discord: 'https://discord.gg/superprompt',
  },
};

export const mainNavigation: NavigationItem[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    href: '/getting-started',
    children: [
      {
        id: 'quick-start',
        title: 'Quick Start',
        href: '/getting-started/quick-start',
      },
      {
        id: 'installation',
        title: 'Installation & Setup',
        href: '/getting-started/installation',
      },
      {
        id: 'first-prompt',
        title: 'Your First Prompt',
        href: '/getting-started/first-prompt',
      },
    ],
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    href: '/core-concepts',
    children: [
      {
        id: 'prompt-engineering',
        title: 'Prompt Engineering',
        href: '/core-concepts/prompt-engineering',
      },
      {
        id: 'context-management',
        title: 'Context Management',
        href: '/core-concepts/context-management',
      },
      {
        id: 'agent-communication',
        title: 'Agent Communication',
        href: '/core-concepts/agent-communication',
      },
      {
        id: 'performance-optimization',
        title: 'Performance Optimization',
        href: '/core-concepts/performance-optimization',
      },
    ],
  },
  {
    id: 'prompt-library',
    title: 'Prompt Library',
    href: '/prompts',
    children: [
      {
        id: 'development-workflows',
        title: 'Development Workflows',
        href: '/prompts/development-workflows',
      },
      {
        id: 'code-review',
        title: 'Code Review & Quality',
        href: '/prompts/code-review',
      },
      {
        id: 'testing-debugging',
        title: 'Testing & Debugging',
        href: '/prompts/testing-debugging',
      },
      {
        id: 'documentation',
        title: 'Documentation Generation',
        href: '/prompts/documentation',
      },
      {
        id: 'architecture-design',
        title: 'Architecture & Design',
        href: '/prompts/architecture-design',
      },
      {
        id: 'devops-deployment',
        title: 'DevOps & Deployment',
        href: '/prompts/devops-deployment',
      },
    ],
  },
  {
    id: 'specialized-domains',
    title: 'Specialized Domains',
    href: '/domains',
    children: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        href: '/domains/frontend',
      },
      {
        id: 'backend',
        title: 'Backend Development',
        href: '/domains/backend',
      },
      {
        id: 'mobile',
        title: 'Mobile Development',
        href: '/domains/mobile',
      },
      {
        id: 'data-science',
        title: 'Data Science & ML',
        href: '/domains/data-science',
      },
      {
        id: 'cloud-infrastructure',
        title: 'Cloud & Infrastructure',
        href: '/domains/cloud-infrastructure',
      },
      {
        id: 'security',
        title: 'Security & Compliance',
        href: '/domains/security',
      },
    ],
  },
  {
    id: 'tools-templates',
    title: 'Tools & Templates',
    href: '/tools',
    children: [
      {
        id: 'prompt-templates',
        title: 'Prompt Templates',
        href: '/tools/prompt-templates',
      },
      {
        id: 'context-presets',
        title: 'Context Presets',
        href: '/tools/context-presets',
      },
      {
        id: 'workflow-automation',
        title: 'Workflow Automation',
        href: '/tools/workflow-automation',
      },
      {
        id: 'integration-scripts',
        title: 'Integration Scripts',
        href: '/tools/integration-scripts',
      },
    ],
  },
  {
    id: 'best-practices',
    title: 'Best Practices',
    href: '/best-practices',
    children: [
      {
        id: 'prompt-writing',
        title: 'Prompt Writing Guidelines',
        href: '/best-practices/prompt-writing',
      },
      {
        id: 'version-control',
        title: 'Version Control for Prompts',
        href: '/best-practices/version-control',
      },
      {
        id: 'team-collaboration',
        title: 'Team Collaboration',
        href: '/best-practices/team-collaboration',
      },
      {
        id: 'quality-assurance',
        title: 'Quality Assurance',
        href: '/best-practices/quality-assurance',
      },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Techniques',
    href: '/advanced',
    children: [
      {
        id: 'multi-agent',
        title: 'Multi-Agent Orchestration',
        href: '/advanced/multi-agent',
      },
      {
        id: 'custom-training',
        title: 'Custom Agent Training',
        href: '/advanced/custom-training',
      },
      {
        id: 'performance-tuning',
        title: 'Performance Tuning',
        href: '/advanced/performance-tuning',
      },
      {
        id: 'experimental',
        title: 'Experimental Features',
        href: '/advanced/experimental',
      },
    ],
  },
  {
    id: 'community',
    title: 'Community',
    href: '/community',
    children: [
      {
        id: 'contribution-guidelines',
        title: 'Contribution Guidelines',
        href: '/community/contributing',
      },
      {
        id: 'community-prompts',
        title: 'Community Prompts',
        href: '/community/prompts',
      },
      {
        id: 'case-studies',
        title: 'Case Studies',
        href: '/community/case-studies',
      },
      {
        id: 'support',
        title: 'Support & FAQ',
        href: '/community/support',
      },
    ],
  },
];

export const footerNavigation = [
  {
    title: 'Documentation',
    items: [
      { name: 'Getting Started', href: '/getting-started' },
      { name: 'Prompt Library', href: '/prompts' },
      { name: 'Best Practices', href: '/best-practices' },
      { name: 'API Reference', href: '/api' },
    ],
  },
  {
    title: 'Community',
    items: [
      { name: 'GitHub', href: siteConfig.links.github },
      { name: 'Discord', href: siteConfig.links.discord },
      { name: 'Twitter', href: siteConfig.links.twitter },
      { name: 'Contributing', href: '/community/contributing' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { name: 'Examples', href: '/examples' },
      { name: 'Templates', href: '/tools/prompt-templates' },
      { name: 'Case Studies', href: '/community/case-studies' },
      { name: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'License', href: '/license' },
    ],
  },
];
