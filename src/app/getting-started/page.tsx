import Link from 'next/link';
import { ArrowRight, Zap, BookOpen, Code, Users, Brain, Wrench, GraduationCap } from 'lucide-react';

export default function GettingStartedPage() {
  const quickLinks = [
    {
      title: 'Quick Start',
      description: 'Get up and running with SuperPrompt in 5 minutes',
      href: '/getting-started/quick-start',
      icon: Zap,
      color: 'text-green-600 bg-green-100 dark:bg-green-900/20',
    },
    {
      title: 'Installation & Setup',
      description: 'Detailed installation guide and configuration',
      href: '/getting-started/installation',
      icon: Code,
      color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20',
    },
    {
      title: 'Your First Prompt',
      description: 'Create and use your first AI development prompt',
      href: '/getting-started/first-prompt',
      icon: BookOpen,
      color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20',
    },
    {
      title: 'Technical Foundations',
      description: 'Mathematical foundations and scientific rigor behind SuperPrompt',
      href: '/getting-started/technical-foundations',
      icon: Brain,
      color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/20',
    },
    {
      title: 'Implementation Guide',
      description: 'See real code examples comparing traditional vs optimized approaches',
      href: '/getting-started/implementation',
      icon: Wrench,
      color: 'text-cyan-600 bg-cyan-100 dark:bg-cyan-900/20',
    },
    {
      title: 'Research & Papers',
      description: 'Scientific papers and academic research backing our methodologies',
      href: '/getting-started/research',
      icon: GraduationCap,
      color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/20',
    },
    {
      title: 'Join the Community',
      description: 'Connect with other developers using SuperPrompt',
      href: '/community',
      icon: Users,
      color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/20',
    },
  ];

  return (
    <div className="container-custom py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Getting Started
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Welcome to SuperPrompt! This guide will help you get up and running with 
            professional AI-powered development prompts in minutes. Whether you're a 
            seasoned developer or just starting with AI assistance, we'll walk you 
            through everything you need to know.
          </p>
        </div>

        {/* Quick Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="group p-6 rounded-lg border border-gray-200 hover:border-primary-300 transition-all duration-200 hover:shadow-md dark:border-gray-700 dark:hover:border-primary-700"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-2 rounded-lg ${link.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 dark:text-gray-100 dark:group-hover:text-primary-400 mb-2">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {link.description}
                    </p>
                    <div className="flex items-center text-sm text-primary-600 dark:text-primary-400">
                      <span>Get started</span>
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Overview Section */}
        <div className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/10 dark:to-secondary-900/10 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            What is SuperPrompt?
          </h2>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p>
              SuperPrompt is a comprehensive platform designed to revolutionize how 
              developers work with AI agents for software development. Instead of 
              spending time crafting prompts from scratch or repeating configurations, 
              SuperPrompt provides:
            </p>
            <ul>
              <li><strong>Pre-optimized Prompts</strong> - Battle-tested prompts for every development scenario</li>
              <li><strong>Context Management</strong> - Smart context presets that adapt to your project</li>
              <li><strong>Best Practices</strong> - Industry-proven methodologies and guidelines</li>
              <li><strong>Team Collaboration</strong> - Tools for sharing and standardizing prompts across teams</li>
            </ul>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="h-6 w-6 text-primary-600 dark:text-primary-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Lightning Fast
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Get started in minutes with our quick setup process and ready-to-use templates.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Comprehensive Docs
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Detailed documentation with examples, tutorials, and best practices.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Active Community
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Join thousands of developers sharing knowledge and best practices.
            </p>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Ready to dive in?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Start with our Quick Start guide to see SuperPrompt in action, or jump 
            directly into the Prompt Library to explore our collection of 
            professional-grade prompts.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/getting-started/quick-start" className="btn-primary">
              Quick Start Guide
            </Link>
            <Link href="/prompts" className="btn-outline">
              Browse Prompts
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
