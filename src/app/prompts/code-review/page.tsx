import Link from 'next/link';
import { ArrowLeft, Copy, Star, Download, Eye, Filter, Search } from 'lucide-react';

export default function CodeReviewPage() {
  const prompts = [
    {
      id: 'comprehensive-code-review',
      title: 'Comprehensive Code Review Assistant',
      description: 'Complete code review covering security, performance, best practices, and maintainability',
      difficulty: 'Intermediate',
      rating: 4.9,
      downloads: 2340,
      tags: ['security', 'performance', 'best-practices', 'maintainability'],
      content: `# SuperPrompt: Comprehensive Code Review Assistant

You are an expert code reviewer with 10+ years of experience in software development and security. Please provide a thorough review of the following code.

## Review Areas

### 1. Security Analysis
- Identify potential security vulnerabilities (OWASP Top 10)
- Check for input validation and sanitization
- Look for authentication and authorization issues
- Assess data exposure risks

### 2. Performance Review
- Identify performance bottlenecks
- Suggest optimizations for algorithms and data structures
- Review database queries and API calls
- Check for memory leaks and resource management

### 3. Best Practices Compliance
- Verify adherence to coding standards and conventions
- Check for proper error handling and logging
- Assess code organization and structure
- Review naming conventions and documentation

### 4. Code Quality Assessment
- Evaluate readability and maintainability
- Check for code duplication and refactoring opportunities
- Assess complexity and suggest simplifications
- Review comments and documentation quality

### 5. Testing Recommendations
- Suggest unit test cases
- Identify edge cases and error scenarios
- Recommend integration test strategies
- Assess test coverage gaps

## Output Format
Please structure your review with:
1. **Overall Assessment** (1-5 stars with summary)
2. **Critical Issues** (must fix before production)
3. **Recommendations** (should fix for better quality)
4. **Suggestions** (nice to have improvements)
5. **Code Examples** (show before/after where applicable)

## Context
Technology Stack: [Specify your stack: React, Node.js, Python, etc.]
Project Type: [Web app, API, mobile app, etc.]
Team Standards: [Any specific coding standards or style guides]

## Code to Review
\`\`\`
[PASTE YOUR CODE HERE]
\`\`\`

Please be constructive, specific, and provide actionable feedback with examples.`,
      author: 'SuperPrompt Team',
      lastUpdated: '2025-09-08',
      category: 'Code Review',
    },
    {
      id: 'security-focused-review',
      title: 'Security-Focused Code Review',
      description: 'Specialized security analysis for identifying vulnerabilities and security best practices',
      difficulty: 'Advanced',
      rating: 4.8,
      downloads: 1890,
      tags: ['security', 'vulnerabilities', 'owasp', 'penetration-testing'],
      content: `# SuperPrompt: Security-Focused Code Review

You are a cybersecurity expert specializing in secure code review and vulnerability assessment. Analyze the provided code with a primary focus on security concerns.

## Security Review Checklist

### Input Validation & Sanitization
- [ ] All user inputs are properly validated
- [ ] SQL injection prevention measures
- [ ] XSS (Cross-Site Scripting) protection
- [ ] Command injection prevention
- [ ] File upload security

### Authentication & Authorization
- [ ] Proper authentication mechanisms
- [ ] Session management security
- [ ] Authorization checks at appropriate levels
- [ ] Password security and hashing
- [ ] Token validation and expiration

### Data Protection
- [ ] Sensitive data encryption
- [ ] Secure data transmission (HTTPS/TLS)
- [ ] Proper secrets management
- [ ] Data exposure prevention
- [ ] Privacy compliance (GDPR, CCPA)

### Common Vulnerabilities (OWASP Top 10)
1. Injection flaws
2. Broken authentication
3. Sensitive data exposure
4. XML external entities (XXE)
5. Broken access control
6. Security misconfiguration
7. Cross-site scripting (XSS)
8. Insecure deserialization
9. Known vulnerable components
10. Insufficient logging & monitoring

## Analysis Request
Please provide:
1. **Security Risk Rating** (Critical/High/Medium/Low)
2. **Vulnerability Assessment** with specific examples
3. **Exploitation Scenarios** for identified issues
4. **Remediation Steps** with code examples
5. **Security Best Practices** recommendations

## Code Context
Application Type: [Web app, API, mobile backend, etc.]
Framework/Language: [React, Spring Boot, Django, etc.]
Environment: [Development, staging, production]
Compliance Requirements: [PCI-DSS, HIPAA, SOC2, etc.]

## Code to Analyze
\`\`\`
[PASTE YOUR CODE HERE]
\`\`\`

Focus on actionable security improvements with specific code examples.`,
      author: 'Security Team',
      lastUpdated: '2025-09-07',
      category: 'Security',
    },
    {
      id: 'performance-optimization-review',
      title: 'Performance Optimization Review',
      description: 'Identify performance bottlenecks and suggest optimizations for better application speed',
      difficulty: 'Advanced',
      rating: 4.7,
      downloads: 1650,
      tags: ['performance', 'optimization', 'scalability', 'profiling'],
      content: `# SuperPrompt: Performance Optimization Review

You are a performance engineering expert with deep knowledge of application optimization, profiling, and scalability. Please analyze the provided code for performance improvements.

## Performance Analysis Areas

### Algorithm & Data Structure Optimization
- Time complexity analysis (Big O notation)
- Space complexity assessment
- Algorithm efficiency improvements
- Data structure selection optimization

### Memory Management
- Memory leak detection
- Garbage collection optimization
- Object pooling opportunities
- Memory usage patterns

### I/O Operations
- Database query optimization
- API call efficiency
- File system operations
- Network request optimization

### Concurrency & Parallelism
- Thread safety analysis
- Async/await optimization
- Parallel processing opportunities
- Race condition detection

### Caching Strategies
- In-memory caching opportunities
- Database query caching
- API response caching
- Static asset optimization

## Performance Metrics to Consider
- Response time / Latency
- Throughput (requests per second)
- Memory usage
- CPU utilization
- Database query performance
- Bundle size (for frontend)

## Optimization Techniques
1. **Code-level optimizations**
2. **Database optimization**
3. **Caching strategies**
4. **Lazy loading and pagination**
5. **Compression and minification**
6. **CDN and static asset optimization**

## Analysis Output
Please provide:
1. **Performance Score** (1-100 with breakdown)
2. **Bottleneck Identification** with specific line numbers
3. **Optimization Recommendations** with priority levels
4. **Before/After Code Examples** showing improvements
5. **Expected Performance Gains** with metrics

## Application Context
Type: [Frontend, Backend, Full-stack, Mobile]
Scale: [Small app, Medium scale, Enterprise level]
Traffic: [Users per day, requests per second]
Tech Stack: [Specific technologies and versions]

## Code to Optimize
\`\`\`
[PASTE YOUR CODE HERE]
\`\`\`

Focus on measurable performance improvements with specific metrics and examples.`,
      author: 'Performance Team',
      lastUpdated: '2025-09-06',
      category: 'Performance',
    },
    {
      id: 'clean-code-review',
      title: 'Clean Code & Best Practices Review',
      description: 'Ensure code follows clean code principles and industry best practices',
      difficulty: 'Beginner',
      rating: 4.6,
      downloads: 3200,
      tags: ['clean-code', 'refactoring', 'maintainability', 'readability'],
      content: `# SuperPrompt: Clean Code & Best Practices Review

You are a senior software engineer and clean code advocate. Review the provided code for adherence to clean code principles and software engineering best practices.

## Clean Code Principles

### Naming Conventions
- Meaningful and descriptive names
- Consistent naming patterns
- Avoid misleading or ambiguous names
- Use searchable names for important concepts

### Function Design
- Single Responsibility Principle (SRP)
- Small, focused functions
- Pure functions when possible
- Clear function signatures and parameters

### Code Organization
- Logical code structure and grouping
- Proper separation of concerns
- Appropriate abstraction levels
- Clear module and class organization

### Comments & Documentation
- Self-documenting code preferred
- Necessary comments for complex logic
- API documentation completeness
- Inline documentation quality

### Error Handling
- Consistent error handling strategy
- Appropriate exception types
- Graceful error recovery
- Proper logging and debugging info

## SOLID Principles Assessment
- **S**ingle Responsibility Principle
- **O**pen/Closed Principle  
- **L**iskov Substitution Principle
- **I**nterface Segregation Principle
- **D**ependency Inversion Principle

## Code Quality Metrics
1. **Readability** (1-10): How easy is it to understand?
2. **Maintainability** (1-10): How easy is it to modify?
3. **Testability** (1-10): How easy is it to test?
4. **Reusability** (1-10): How reusable are the components?

## Review Output
Please provide:
1. **Clean Code Score** with breakdown by category
2. **Refactoring Suggestions** with specific examples
3. **Best Practice Violations** and how to fix them
4. **Code Examples** showing before/after improvements
5. **Long-term Maintainability** recommendations

## Project Context
Team Size: [Solo, Small team, Large team]
Project Phase: [New project, Legacy code, Maintenance]
Code Style Guide: [Google, Airbnb, Company specific]
Target Audience: [Junior devs, Senior devs, Mixed team]

## Code to Review
\`\`\`
[PASTE YOUR CODE HERE]
\`\`\`

Focus on practical improvements that enhance code quality and team productivity.`,
      author: 'Clean Code Team',
      lastUpdated: '2025-09-05',
      category: 'Best Practices',
    },
  ];

  return (
    <div className="container-custom py-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link 
            href="/prompts" 
            className="inline-flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Prompt Library
          </Link>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-4xl">✅</div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              Code Review & Quality
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl">
            Professional code review prompts that ensure your code meets the highest 
            standards for security, performance, maintainability, and clean code principles. 
            Used by thousands of developers to improve code quality.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search code review prompts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>
          <div className="flex space-x-2">
            <select 
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
              aria-label="Filter by difficulty level"
            >
              <option value="">All Difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button 
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:border-gray-600 dark:hover:bg-gray-800"
              title="More filters"
              aria-label="More filters"
            >
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">32</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Total Prompts</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">4.8★</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">12K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Downloads</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Weekly</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Updates</div>
          </div>
        </div>

        {/* Prompts Grid */}
        <div className="space-y-6">
          {prompts.map((prompt) => (
            <div
              key={prompt.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left: Prompt Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                        {prompt.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-3">
                        {prompt.description}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1 text-yellow-500 ml-4">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">{prompt.rating}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {prompt.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <div className="flex items-center space-x-1">
                      <Download className="h-4 w-4" />
                      <span>{prompt.downloads}</span>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      prompt.difficulty === 'Beginner' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                        : prompt.difficulty === 'Intermediate'
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                    }`}>
                      {prompt.difficulty}
                    </span>
                    <span>By {prompt.author}</span>
                    <span>Updated {prompt.lastUpdated}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-3">
                    <button className="btn-primary">
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Prompt
                    </button>
                    <button className="btn-outline">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview
                    </button>
                  </div>
                </div>

                {/* Right: Prompt Preview */}
                <div className="lg:w-96">
                  <div className="bg-gray-900 rounded-lg p-4 h-64 overflow-y-auto">
                    <pre className="text-green-400 text-xs font-mono whitespace-pre-wrap">
                      {prompt.content.substring(0, 500)}...
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-outline">
            Load More Prompts
          </button>
        </div>
      </div>
    </div>
  );
}
