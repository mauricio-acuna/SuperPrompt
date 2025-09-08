import Link from 'next/link';
import { CheckCircle, Copy, Terminal, Zap, ArrowRight, Play } from 'lucide-react';

export default function QuickStartPage() {
  const steps = [
    {
      number: '01',
      title: 'Choose Your Development Environment',
      description: 'Select your preferred AI agent and development setup',
      content: `SuperPrompt works with any AI agent that supports text-based prompts. Popular choices include:
      
• **Claude (Anthropic)** - Excellent for complex reasoning and code analysis
• **GPT-4 (OpenAI)** - Great for general development tasks
• **GitHub Copilot Chat** - Integrated directly in your IDE
• **Codeium** - Free alternative with good performance`,
      action: 'Choose your AI agent',
      icon: '🤖',
    },
    {
      number: '02',
      title: 'Install SuperPrompt CLI (Optional)',
      description: 'Get our command-line tool for enhanced productivity',
      content: `Install the SuperPrompt CLI to access prompts directly from your terminal:

\`\`\`bash
npm install -g @superprompt/cli
\`\`\`

Or use our web interface - no installation required!`,
      action: 'Install CLI or use web',
      icon: '💻',
    },
    {
      number: '03',
      title: 'Copy Your First Prompt',
      description: 'Start with our most popular development prompt',
      content: `Copy this prompt and paste it into your AI agent:

\`\`\`
# SuperPrompt: Code Review Assistant

You are an expert code reviewer with years of experience in software development. 
Please review the following code and provide:

1. **Security Analysis**: Identify potential security vulnerabilities
2. **Performance Review**: Suggest optimizations and efficiency improvements  
3. **Best Practices**: Point out deviations from coding standards
4. **Code Quality**: Assess readability, maintainability, and documentation
5. **Testing Suggestions**: Recommend test cases and testing strategies

Please be constructive, specific, and provide examples where possible.

Code to review:
[PASTE YOUR CODE HERE]
\`\`\``,
      action: 'Copy and try it',
      icon: '📋',
    },
    {
      number: '04',
      title: 'Customize for Your Project',
      description: 'Adapt the prompt to your specific technology stack',
      content: `Add context about your project to get better results:

• **Technology Stack**: React, Node.js, Python, etc.
• **Project Type**: Web app, API, mobile app, etc.
• **Team Standards**: Coding conventions, style guides
• **Special Requirements**: Performance, security, accessibility

Example context addition:
\`\`\`
Context: This is a React TypeScript project using Next.js 14, 
following Airbnb style guide with strict ESLint rules.
\`\`\``,
      action: 'Add your context',
      icon: '⚙️',
    },
  ];

  const popularPrompts = [
    {
      title: 'API Documentation Generator',
      description: 'Generate complete OpenAPI/Swagger documentation',
      category: 'Documentation',
      difficulty: 'Beginner',
      time: '2 min',
    },
    {
      title: 'Test Case Generator',
      description: 'Create comprehensive unit tests for any function',
      category: 'Testing',
      difficulty: 'Intermediate',
      time: '3 min',
    },
    {
      title: 'Performance Optimizer',
      description: 'Analyze and optimize code performance',
      category: 'Optimization',
      difficulty: 'Advanced',
      time: '5 min',
    },
  ];

  return (
    <div className="container-custom py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link 
            href="/getting-started" 
            className="inline-flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-4"
          >
            ← Back to Getting Started
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Quick Start Guide
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            Get up and running with SuperPrompt in under 10 minutes. This guide will 
            walk you through your first AI-powered development session using our 
            professional-grade prompts.
          </p>
        </div>

        {/* Time Estimate */}
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-lg p-4 mb-8 flex items-center space-x-3">
          <Zap className="h-5 w-5 text-primary-600 dark:text-primary-400" />
          <div>
            <span className="font-medium text-primary-900 dark:text-primary-100">
              Estimated time: 5-10 minutes
            </span>
            <p className="text-sm text-primary-700 dark:text-primary-300">
              No installation required, works with any AI agent
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-12 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-12 bg-gray-200 dark:bg-gray-700"></div>
              )}
              
              <div className="flex space-x-6">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                      {step.title}
                    </h3>
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {step.description}
                  </p>
                  
                  {/* Content Box */}
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
                    <div className="prose prose-sm dark:prose-invert max-w-none">
                      {step.content.split('\n').map((line, i) => {
                        if (line.startsWith('```')) {
                          return null; // Handle code blocks separately
                        }
                        if (line.trim() === '') {
                          return <br key={i} />;
                        }
                        if (line.startsWith('•')) {
                          return (
                            <div key={i} className="flex items-start space-x-2 mb-1">
                              <span className="text-primary-500 mt-1.5 w-1 h-1 bg-current rounded-full flex-shrink-0"></span>
                              <span>{line.substring(1).trim()}</span>
                            </div>
                          );
                        }
                        return <p key={i} className="mb-2">{line}</p>;
                      })}
                      
                      {/* Special handling for code blocks */}
                      {step.content.includes('```') && (
                        <div className="mt-4">
                          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                            <pre className="text-green-400 text-sm">
                              <code>
                                {step.content.split('```')[1]?.trim()}
                              </code>
                            </pre>
                          </div>
                          <button className="mt-2 inline-flex items-center space-x-2 text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                            <Copy className="h-4 w-4" />
                            <span>Copy to clipboard</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Action Button */}
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {step.action}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Success Message */}
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 mb-12">
          <div className="flex items-start space-x-3">
            <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-2">
                🎉 Congratulations! You're ready to go!
              </h3>
              <p className="text-green-700 dark:text-green-300 mb-4">
                You've successfully set up SuperPrompt and tried your first professional 
                prompt. You're now equipped to dramatically improve your development 
                workflow with AI assistance.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/prompts" className="btn-primary">
                  Explore More Prompts
                </Link>
                <Link href="/getting-started/first-prompt" className="btn-outline">
                  Advanced Tutorial
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Recommended Next Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularPrompts.map((prompt, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  {prompt.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {prompt.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-xs">
                      {prompt.category}
                    </span>
                    <span className="text-gray-500 dark:text-gray-400">
                      {prompt.time}
                    </span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    prompt.difficulty === 'Beginner' 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                      : prompt.difficulty === 'Intermediate'
                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                  }`}>
                    {prompt.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Help Section */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Need Help?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                Common Issues
              </h4>
              <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                <li>• AI agent not responding as expected</li>
                <li>• Prompt not working with your code</li>
                <li>• Need help customizing prompts</li>
                <li>• Questions about best practices</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">
                Get Support
              </h4>
              <div className="space-y-2">
                <Link href="/community/support" className="block text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                  → Visit our Support Center
                </Link>
                <Link href="/community" className="block text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                  → Join our Discord Community
                </Link>
                <Link href="/best-practices" className="block text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300">
                  → Read Best Practices Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
