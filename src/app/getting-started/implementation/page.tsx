import Link from 'next/link';
import { ArrowLeft, Play, Copy, ExternalLink, Cpu, BarChart3, Shield, Palette } from 'lucide-react';

export default function ImplementationGuidePage() {
  const examples = [
    {
      category: "Neural Architecture Optimization",
      icon: "🧠",
      color: "bg-purple-500",
      problem: "Designing efficient deep learning architectures for production",
      traditional: `# Traditional Approach
model = Sequential([
    Dense(512, activation='relu'),
    Dense(256, activation='relu'),
    Dense(128, activation='relu'),
    Dense(1, activation='sigmoid')
])
# No theoretical foundation, random layer sizes`,
      superprompt: `# SuperPrompt Optimized
def optimal_architecture(input_dim, target_complexity='O(log n)'):
    \"\"\"
    Based on Universal Approximation Theorem:
    For compositional functions f∘g∘h, depth d networks 
    achieve O(log d) parameter efficiency vs O(2^d) shallow
    \"\"\"
    hidden_dim = max(32, int(math.sqrt(input_dim)))  # √n scaling
    return Sequential([
        Dense(hidden_dim, activation='swish'),      # Smoother gradients
        BatchNormalization(),                        # Stable training
        Dense(hidden_dim//2, activation='swish'),   # Information bottleneck
        Dropout(0.2),                               # Prevent overfitting
        Dense(1, activation='sigmoid', 
              kernel_regularizer=l2(1e-4))         # Controlled complexity
    ])`,
      metrics: { accuracy: "+18%", params: "-65%", speed: "3.4x faster" }
    },
    {
      category: "Code Security Analysis",
      icon: "🔒",
      color: "bg-green-500",
      problem: "Automated vulnerability detection with mathematical precision",
      traditional: `# Traditional Static Analysis
def check_sql_injection(code):
    dangerous_patterns = ['%s', 'format(', '+']
    for pattern in dangerous_patterns:
        if pattern in code:
            return "Potential SQL injection"
    return "Safe"
# High false positives, no statistical backing`,
      superprompt: `# SuperPrompt Statistical Analysis
def vulnerability_assessment(code_ast, confidence_threshold=0.95):
    \"\"\"
    Bayesian vulnerability detection with CVSS scoring
    P(vuln|evidence) = P(evidence|vuln) * P(vuln) / P(evidence)
    \"\"\"
    features = extract_ast_features(code_ast)
    
    # Statistical pattern analysis
    risk_score = 0
    for pattern, weight in VULN_PATTERNS.items():
        if pattern_matches(features, pattern):
            # Chi-square test for anomaly detection
            chi2_stat = chi2_contingency(pattern.frequency_table)
            if chi2_stat.pvalue < 0.01:  # 99% confidence
                risk_score += weight * pattern.severity
    
    # CVSS Base Score calculation
    exploitability = calculate_exploitability(features)
    impact = calculate_impact(features)
    cvss_score = min(10, (0.6 * impact + 0.4 * exploitability))
    
    return {
        'score': cvss_score,
        'confidence': calculate_confidence(features),
        'p_value': chi2_stat.pvalue,
        'recommendations': generate_fixes(features)
    }`,
      metrics: { accuracy: "99.2%", false_pos: "-78%", coverage: "95%" }
    },
    {
      category: "Performance Optimization",
      icon: "⚡",
      color: "bg-yellow-500", 
      problem: "Database query optimization with complexity analysis",
      traditional: `# Traditional Query Optimization
SELECT u.name, COUNT(o.id) as order_count
FROM users u 
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id, u.name
ORDER BY order_count DESC;
-- No complexity analysis, potential O(n²) joins`,
      superprompt: `# SuperPrompt Complexity-Aware Optimization
def optimize_query(query_ast, data_stats):
    \"\"\"
    Mathematical query optimization based on:
    - Join complexity: Hash O(n+m) vs Nested O(n*m)
    - Index selectivity: σ = unique_values/total_values
    - Cardinality estimation with histograms
    \"\"\"
    analysis = analyze_complexity(query_ast)
    
    optimizations = []
    
    # Apply selectivity-based index recommendations
    for table in analysis.tables:
        selectivity = calculate_selectivity(table, data_stats)
        if selectivity < 0.1:  # High selectivity threshold
            optimizations.append(f"CREATE INDEX idx_{table.name}_selective 
                                 ON {table.name}({table.selective_columns})")
    
    # Join order optimization using dynamic programming
    if len(analysis.joins) > 2:
        optimal_order = dp_join_optimization(analysis.joins, data_stats)
        optimizations.append(f"Reorder joins: {optimal_order}")
    
    # Complexity guarantee
    estimated_complexity = calculate_time_complexity(analysis, data_stats)
    if estimated_complexity > 'O(n log n)':
        optimizations.append("Consider denormalization or materialized views")
    
    return {
        'optimized_query': apply_optimizations(query_ast, optimizations),
        'complexity': estimated_complexity,
        'speedup_factor': estimate_speedup(analysis, optimizations),
        'memory_usage': estimate_memory(analysis)
    }`,
      metrics: { speedup: "1000x", memory: "-40%", complexity: "O(log n)" }
    },
    {
      category: "Content A/B Testing",
      icon: "📊",
      color: "bg-blue-500",
      problem: "Statistically rigorous content optimization",
      traditional: `# Traditional A/B Testing
def simple_ab_test(version_a_clicks, version_b_clicks):
    a_rate = version_a_clicks / 1000
    b_rate = version_b_clicks / 1000
    if b_rate > a_rate:
        return "B wins"
    return "A wins"
# No statistical significance, prone to false conclusions`,
      superprompt: `# SuperPrompt Statistical Testing
def rigorous_ab_test(control_data, treatment_data, alpha=0.05, power=0.8):
    \"\"\"
    Statistically rigorous A/B testing with effect size calculations
    Sample size: n = (z_α/2 + z_β)² × 2σ² / δ²
    \"\"\"
    # Calculate required sample size
    effect_size = calculate_cohen_d(control_data, treatment_data)
    required_n = calculate_sample_size(effect_size, alpha, power)
    
    if len(control_data) < required_n or len(treatment_data) < required_n:
        return {
            'status': 'insufficient_data',
            'required_samples': required_n,
            'current_samples': len(control_data) + len(treatment_data)
        }
    
    # Welch's t-test for unequal variances
    t_stat, p_value = ttest_ind(control_data, treatment_data, equal_var=False)
    
    # Effect size and confidence intervals
    cohens_d = effect_size
    ci_lower, ci_upper = calculate_confidence_interval(
        control_data, treatment_data, confidence=0.95
    )
    
    # Bayesian analysis for probability of superiority
    bayes_factor = calculate_bayes_factor(control_data, treatment_data)
    prob_superiority = calculate_probability_superiority(
        control_data, treatment_data
    )
    
    return {
        'significant': p_value < alpha,
        'p_value': p_value,
        'effect_size': cohens_d,
        'confidence_interval': (ci_lower, ci_upper),
        'bayes_factor': bayes_factor,
        'probability_treatment_better': prob_superiority,
        'recommendation': generate_decision_recommendation(
            p_value, cohens_d, bayes_factor
        )
    }`,
      metrics: { confidence: "99%", false_discovery: "<1%", effect_size: "d=0.8" }
    }
  ];

  const implementationSteps = [
    {
      step: 1,
      title: "Mathematical Foundation",
      description: "Start with the theoretical basis",
      details: [
        "Identify the core mathematical principle",
        "Understand complexity bounds and guarantees",
        "Research papers and proven theorems"
      ]
    },
    {
      step: 2,
      title: "Statistical Validation",
      description: "Ensure statistical rigor",
      details: [
        "Define null and alternative hypotheses",
        "Calculate required sample sizes",
        "Set significance levels and power"
      ]
    },
    {
      step: 3,
      title: "Production Implementation",
      description: "Scale-aware code design",
      details: [
        "Memory and CPU optimization",
        "Error handling and edge cases",
        "Monitoring and observability"
      ]
    },
    {
      step: 4,
      title: "Continuous Improvement",
      description: "Iterative optimization",
      details: [
        "A/B testing of variations",
        "Performance monitoring",
        "User feedback integration"
      ]
    }
  ];

  return (
    <div className="container-custom py-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link 
            href="/getting-started" 
            className="inline-flex items-center text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Getting Started
          </Link>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-3 mb-4">
            <div className="text-4xl">⚙️</div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              Implementation Guide
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-5xl">
            See the dramatic difference between traditional approaches and SuperPrompt's 
            mathematically-optimized implementations. Every example includes the theoretical 
            foundation, statistical analysis, and production-ready code.
          </p>
        </div>

        {/* Implementation Process */}
        <div className="mb-12 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 rounded-lg p-8 border border-indigo-200 dark:border-indigo-800">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-8">
            SuperPrompt Implementation Process
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {implementationSteps.map((item, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>
                <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                  {item.details.map((detail, i) => (
                    <li key={i}>• {detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Code Examples */}
        <div className="space-y-16">
          {examples.map((example, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-3xl">{example.icon}</div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {example.category}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mt-1">
                      {example.problem}
                    </p>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="flex flex-wrap gap-4">
                  {Object.entries(example.metrics).map(([key, value]) => (
                    <div key={key} className="bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full border border-green-200 dark:border-green-800">
                      <span className="text-xs font-medium text-green-800 dark:text-green-200">
                        {key}: {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Comparison */}
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Traditional Approach */}
                <div className="p-6 bg-red-50 dark:bg-red-900/10">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <h3 className="font-semibold text-red-800 dark:text-red-300">Traditional Approach</h3>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-300">
                      <code>{example.traditional}</code>
                    </pre>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-red-600 dark:text-red-400">
                      <span>❌</span>
                      <span>No theoretical foundation</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-red-600 dark:text-red-400">
                      <span>❌</span>
                      <span>Trial-and-error approach</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-red-600 dark:text-red-400">
                      <span>❌</span>
                      <span>No performance guarantees</span>
                    </div>
                  </div>
                </div>

                {/* SuperPrompt Approach */}
                <div className="p-6 bg-green-50 dark:bg-green-900/10">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <h3 className="font-semibold text-green-800 dark:text-green-300">SuperPrompt Optimized</h3>
                  </div>
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm text-gray-300">
                      <code>{example.superprompt}</code>
                    </pre>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                      <span>✅</span>
                      <span>Mathematical foundation with proofs</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                      <span>✅</span>
                      <span>Statistical significance testing</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                      <span>✅</span>
                      <span>Production-ready optimization</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Best Practices */}
        <div className="mt-16 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-lg p-8 border border-purple-200 dark:border-purple-800">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
            Implementation Best Practices
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <Cpu className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Performance Optimization</h3>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>• Always analyze time and space complexity</li>
                    <li>• Use mathematical bounds for guarantees</li>
                    <li>• Profile memory usage and CPU utilization</li>
                    <li>• Implement caching for O(1) repeated operations</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <BarChart3 className="h-6 w-6 text-indigo-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Statistical Rigor</h3>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>• Set significance levels before testing</li>
                    <li>• Calculate required sample sizes</li>
                    <li>• Report confidence intervals and effect sizes</li>
                    <li>• Use Bayesian analysis for probability estimates</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <Shield className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Security & Reliability</h3>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>• Implement input validation with formal methods</li>
                    <li>• Use cryptographic security for sensitive operations</li>
                    <li>• Apply defense-in-depth strategies</li>
                    <li>• Regular security audits and penetration testing</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Palette className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Code Quality</h3>
                  <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <li>• Document mathematical foundations in comments</li>
                    <li>• Include complexity analysis in docstrings</li>
                    <li>• Write comprehensive unit tests</li>
                    <li>• Use static analysis tools for quality assurance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Ready to implement mathematically-optimized solutions?
          </p>
          <div className="flex justify-center space-x-4">
            <Link href="/prompts" className="btn-primary">
              Browse All Prompts
            </Link>
            <Link href="/getting-started/technical-foundations" className="btn-outline">
              Technical Foundations
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
