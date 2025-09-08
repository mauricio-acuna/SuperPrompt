# SuperPrompt Developer Documentation Platform

<div align="center">

![SuperPrompt Logo](./public/images/logo.png)

**The Ultimate Platform for Professional AI-Powered Software Development**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3+-38B2AC)](https://tailwindcss.com/)

[🚀 Live Demo](https://superprompt.dev) • [📚 Documentation](https://docs.superprompt.dev) • [🤝 Contribute](./CONTRIBUTING.md)

</div>

## 🎯 Overview

**SuperPrompt** is a world-class static documentation platform that revolutionizes how developers interact with AI agents for software development. Inspired by the excellence of Angular Framework documentation, this platform provides optimized prompts, pre-built contexts, and proven methodologies that eliminate repetitive configuration and maximize development efficiency.

### ✨ Key Features

- 🎨 **Professional Design**: Angular Material-inspired design system
- 🚀 **Optimized Prompts**: Battle-tested prompts for every development scenario
- 🔧 **Pre-built Contexts**: Ready-to-use contexts for different project types
- 📱 **Responsive**: Perfect experience across all devices
- 🌙 **Dark Mode**: Beautiful dark/light theme support
- 🔍 **Smart Search**: Algolia-powered search functionality
- 📊 **Performance**: Static generation for blazing-fast loading
- 🔒 **Type Safe**: Full TypeScript implementation

## 🏗️ Architecture

### Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS + Custom Design System
- **Content**: MDX for interactive documentation
- **TypeScript**: Full type safety
- **Search**: Algolia DocSearch integration
- **Deployment**: Vercel/Netlify with GitHub Actions
- **Performance**: Static Site Generation (SSG)

### Project Structure

```
SuperPromptDEV/
├── 📁 src/
│   ├── 📁 app/                     # Next.js App Router
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Homepage
│   │   ├── 📁 getting-started/     # Getting started section
│   │   ├── 📁 prompts/             # Prompt library
│   │   ├── 📁 tools/               # Tools & templates
│   │   └── 📁 community/           # Community section
│   ├── 📁 components/              # React components
│   │   ├── 📁 ui/                  # Base UI components
│   │   ├── 📁 layout/              # Layout components
│   │   ├── 📁 sections/            # Page sections
│   │   └── 📁 providers/           # Context providers
│   ├── 📁 lib/                     # Utility functions
│   ├── 📁 hooks/                   # Custom React hooks
│   ├── 📁 types/                   # TypeScript definitions
│   └── 📁 styles/                  # CSS styles
├── 📁 content/                     # MDX content files
│   ├── 📁 prompts/                 # Prompt documentation
│   ├── 📁 guides/                  # User guides
│   └── 📁 examples/                # Code examples
├── 📁 public/                      # Static assets
└── 📁 docs/                        # Additional documentation
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0.0 or higher
- **npm** 8.0.0 or higher
- **Git** for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mauricio-acuna/SuperPrompt.git
   cd SuperPrompt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
# Build the static site
npm run build

# Export static files
npm run export

# Preview the build
npm run start
```

## 🛠️ Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run export` | Export static site |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Type checking |
| `npm run format` | Format code with Prettier |
| `npm run analyze` | Analyze bundle size |

### Environment Setup

Create a `.env.local` file in the root directory:

```env
# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=SuperPrompt

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Search (Optional)
NEXT_PUBLIC_ALGOLIA_APP_ID=your_algolia_app_id
NEXT_PUBLIC_ALGOLIA_SEARCH_API_KEY=your_algolia_search_key
NEXT_PUBLIC_ALGOLIA_INDEX_NAME=superprompt_docs
```

### Code Style

We use ESLint and Prettier for code formatting:

```bash
# Check code style
npm run lint

# Format code
npm run format

# Check formatting
npm run format:check
```

## 📚 Content Management

### Adding New Content

1. **Create MDX files** in the `content/` directory
2. **Add frontmatter** with metadata
3. **Use components** for interactive elements

Example MDX file:

```mdx
---
title: "Getting Started with AI Prompts"
description: "Learn the fundamentals of effective prompt engineering"
category: "guides"
tags: ["beginner", "prompts", "ai"]
author: "SuperPrompt Team"
date: "2025-09-08"
---

# Getting Started with AI Prompts

Your content here...

<Alert type="info">
  This is an interactive alert component!
</Alert>
```

### Content Categories

- **📖 Guides**: Step-by-step tutorials
- **🔧 Prompts**: Ready-to-use prompt templates
- **💡 Examples**: Real-world use cases
- **🏗️ Architecture**: System design patterns
- **🔒 Security**: Security-focused prompts

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--primary-500: #1976d2;    /* Professional Blue */
--secondary-500: #00bcd4;  /* Cyan Accent */
--success-500: #4caf50;    /* Green */
--warning-500: #ff9800;    /* Orange */
--error-500: #f44336;      /* Red */
```

### Typography

- **Display**: Poppins (headings)
- **Body**: Inter (body text)
- **Code**: JetBrains Mono (code blocks)

### Components

All components follow our design system principles:

- **Consistent spacing** using Tailwind scale
- **Accessible** ARIA labels and keyboard navigation
- **Responsive** design for all screen sizes
- **Dark mode** support

## 🔍 Search Integration

### Algolia DocSearch

1. **Apply for DocSearch**: [Algolia DocSearch](https://docsearch.algolia.com/apply/)
2. **Configure search**: Update environment variables
3. **Customize styling**: Modify search component

### Local Search (Fallback)

Uses Fuse.js for client-side search when Algolia is not available.

## 📊 Performance

### Optimization Features

- **Static Generation**: Pre-built pages for instant loading
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic bundle splitting
- **Font Optimization**: Optimized Google Fonts loading
- **SEO Optimized**: Complete meta tags and structured data

### Bundle Analysis

```bash
npm run analyze
```

This generates a detailed bundle analysis to help optimize performance.

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect repository** to Vercel
2. **Configure build settings**:
   - Build Command: `npm run build`
   - Output Directory: `out`
3. **Deploy automatically** on every push

### Netlify

1. **Connect repository** to Netlify
2. **Configure build settings**:
   - Build Command: `npm run export`
   - Publish Directory: `out`
3. **Enable form handling** for contact forms

### GitHub Pages

```bash
# Build and deploy to gh-pages branch
npm run export
npx gh-pages -d out
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch
3. **Make** your changes
4. **Add** tests if applicable
5. **Submit** a pull request

### Contribution Types

- 🐛 **Bug fixes**
- ✨ **New features**
- 📚 **Documentation improvements**
- 🎨 **Design enhancements**
- 🔧 **Performance optimizations**

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 👥 Team

- **Technical Lead**: [To be assigned]
- **Design Lead**: [To be assigned]
- **Community Manager**: [To be assigned]

## 🔗 Links

- **Repository**: https://github.com/mauricio-acuna/SuperPrompt.git
- **Documentation**: https://docs.superprompt.dev
- **Community**: [Discord](#) | [Twitter](#)
- **Support**: [GitHub Issues](https://github.com/mauricio-acuna/SuperPrompt/issues)

## 🙏 Acknowledgments

- **Angular Team** for design inspiration
- **Vercel** for hosting and development tools
- **Tailwind CSS** for the utility-first CSS framework
- **MDX** for interactive documentation
- **Open Source Community** for amazing tools and libraries

---

<div align="center">

**Built with ❤️ by the SuperPrompt Community**

[⭐ Star us on GitHub](https://github.com/mauricio-acuna/SuperPrompt) • [🐛 Report Bug](https://github.com/mauricio-acuna/SuperPrompt/issues) • [💡 Request Feature](https://github.com/mauricio-acuna/SuperPrompt/issues)

</div>
