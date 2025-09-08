import Link from 'next/link';
import { Search, Star, Download, Eye, ArrowRight } from 'lucide-react';

export default function PromptsPage() {
  const categories = [
    {
      id: 'ai-machine-learning',
      title: 'AI & Machine Learning',
      description: 'Advanced AI/ML prompts with mathematical foundations and production optimization',
      href: '/prompts/ai-machine-learning',
      promptCount: 35,
      color: 'bg-purple-500',
      icon: '🧠',
    },
    {
      id: 'code-review',
      title: 'Code Review & Quality',
      description: 'Comprehensive code analysis and security review prompts',
      href: '/prompts/code-review',
      promptCount: 32,
      color: 'bg-green-500',
      icon: '✅',
    },
    {
      id: 'content-creation',
      title: 'Content Creation',
      description: 'Blog posts, social media, and marketing content prompts',
      href: '/prompts/content-creation',
      promptCount: 24,
      color: 'bg-blue-500',
      icon: '✍️',
    },
    {
      id: 'data-analysis',
      title: 'Data Analysis',
      description: 'Python, SQL, Excel analysis and visualization prompts',
      href: '/prompts/data-analysis',
      promptCount: 28,
      color: 'bg-indigo-500',
      icon: '📊',
    },
    {
      id: 'development-workflows',
      title: 'Development Workflows',
      description: 'Streamline your development process with comprehensive workflow prompts',
      href: '/prompts/development-workflows',
      promptCount: 45,
      color: 'bg-cyan-500',
      icon: '🔄',
    },
    {
      id: 'testing-debugging',
      title: 'Testing & Debugging',
      description: 'Comprehensive testing strategies and debugging assistance',
      href: '/prompts/testing-debugging',
      promptCount: 28,
      color: 'bg-red-500',
      icon: '🐛',
    },
  ];

  const featuredPrompts = [
    {
      title: 'Neural Network Architecture Designer',
      description: 'Design optimal neural network architectures based on mathematical foundations and computational efficiency',
      category: 'AI & Machine Learning',
      rating: 4.9,
      downloads: 3240,
      tags: ['deep-learning', 'architecture', 'optimization'],
    },
    {
      title: 'Comprehensive Code Review Assistant',
      description: 'Complete code review covering security, performance, best practices, and maintainability',
      category: 'Code Review',
      rating: 4.9,
      downloads: 2340,
      tags: ['security', 'performance', 'best-practices'],
    },
    {
      title: 'Professional Blog Post Creator',
      description: 'Generate engaging, SEO-optimized blog posts with research, structure, and compelling content',
      category: 'Content Creation',
      rating: 4.9,
      downloads: 5670,
      tags: ['blogging', 'seo', 'content-marketing'],
    },
    {
      title: 'Python Data Analysis Code Generator',
      description: 'Generate Python code for data analysis using pandas, matplotlib, and seaborn',
      category: 'Data Analysis',
      rating: 4.8,
      downloads: 2890,
      tags: ['python', 'pandas', 'visualization'],
    },
  ];

  return (
    <div className="container-custom py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Professional Prompt Library
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Curated collection of expert-level prompts for developers, content creators, and AI practitioners. 
            Each prompt includes technical foundations, proven methodologies, and real-world applications.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search prompts..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>
        </div>

        {/* Technical Excellence Badge */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 mb-12 border border-blue-200 dark:border-blue-800">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              🎯 Science-Based Prompting Excellence
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Every prompt is built with mathematical foundations, computational complexity analysis, 
              and proven methodologies from research papers and industry best practices.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                <div className="font-semibold text-blue-600 dark:text-blue-400">Mathematical Rigor</div>
                <div className="text-gray-600 dark:text-gray-300">Big O analysis, complexity bounds, convergence proofs</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                <div className="font-semibold text-purple-600 dark:text-purple-400">Production Ready</div>
                <div className="text-gray-600 dark:text-gray-300">Scalability, optimization, deployment considerations</div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                <div className="font-semibold text-green-600 dark:text-green-400">Research Based</div>
                <div className="text-gray-600 dark:text-gray-300">Latest papers, proven techniques, expert validation</div>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Prompts */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            🌟 Featured Prompts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredPrompts.map((prompt, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      {prompt.title}
                    </h3>
                    <span className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                      {prompt.category}
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="text-sm font-medium">{prompt.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {prompt.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Download className="h-4 w-4" />
                      <span>{prompt.downloads}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {prompt.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={category.href}
                className="group bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl">{category.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400">
                      {category.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {category.promptCount} prompts
                    </p>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {category.description}
                </p>
                <div className="flex items-center text-primary-600 dark:text-primary-400 text-sm font-medium">
                  <span>Explore category</span>
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/10 dark:to-secondary-900/10 rounded-lg p-8 text-center mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Growing Library of Excellence
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                250+
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Expert Prompts
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                4.8★
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Average Rating
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                50K+
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Downloads
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                95%
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                Success Rate
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Ready to elevate your AI-powered workflows with scientifically proven prompts?
          </p>
          <Link href="/getting-started" className="btn-primary inline-flex items-center">
            Get Started Now
            <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
