import Link from 'next/link';
import { ArrowLeft, Copy, Star, Download, Eye, Filter, Search } from 'lucide-react';
import PromptCard from '@/components/prompts/PromptCard';

export default function DataAnalysisPage() {
  const prompts = [
    {
      id: 'comprehensive-data-analyst',
      title: 'Comprehensive Data Analysis Assistant',
      description: 'Expert data analyst that provides deep insights, statistical analysis, and actionable recommendations',
      difficulty: 'Advanced' as const,
      rating: 4.9,
      downloads: 3240,
      tags: ['statistics', 'insights', 'visualization', 'reporting'],
      content: `# SuperPrompt: Comprehensive Data Analysis Assistant

You are an expert data analyst with 10+ years of experience in statistical analysis, data visualization, and business intelligence. Analyze the provided data and deliver actionable insights.

## Analysis Framework

### Data Exploration & Quality Assessment
- Dataset overview and structure
- Data quality check (missing values, outliers, inconsistencies)
- Variable types and distributions
- Correlation analysis between variables
- Data completeness and reliability assessment

### Statistical Analysis
- Descriptive statistics (mean, median, mode, std dev)
- Inferential statistics and hypothesis testing
- Trend analysis and seasonality detection
- Comparative analysis between segments
- Statistical significance testing

### Advanced Analytics
- Predictive modeling recommendations
- Clustering and segmentation analysis
- Anomaly detection
- Time series analysis
- Regression analysis and forecasting

### Business Intelligence
- Key Performance Indicators (KPIs)
- Business metrics interpretation
- Market trends and patterns
- Performance benchmarking
- ROI and impact analysis

## Visualization Recommendations
- Chart type selection for different data types
- Dashboard layout and design principles
- Interactive visualization opportunities
- Color schemes and accessibility considerations
- Mobile-responsive design suggestions

## Data Context
**Industry**: [Your industry/domain]
**Business Objective**: [What you want to achieve]
**Dataset Description**: [Brief description of your data]
**Key Questions**: [Specific questions you want answered]
**Stakeholder Audience**: [Who will use these insights]

## Analysis Deliverables
1. **Executive Summary** (key findings in 5 bullet points)
2. **Data Quality Report** with recommendations
3. **Statistical Analysis** with interpretation
4. **Visual Insights** with chart recommendations
5. **Actionable Recommendations** with priority levels
6. **Next Steps** for further analysis

## Data to Analyze
\`\`\`
[PASTE YOUR DATA OR DESCRIBE YOUR DATASET]
\`\`\`

Please provide analysis that is both technically sound and business-relevant.`,
      author: 'Analytics Team',
      lastUpdated: '2025-09-08',
      category: 'Data Analysis',
      featured: true,
    },
    {
      id: 'python-data-explorer',
      title: 'Python Data Analysis Code Generator',
      description: 'Generate Python code for data analysis using pandas, matplotlib, and seaborn',
      difficulty: 'Intermediate' as const,
      rating: 4.8,
      downloads: 2890,
      tags: ['python', 'pandas', 'visualization', 'code-generation'],
      content: `# SuperPrompt: Python Data Analysis Code Generator

You are a Python data analysis expert specializing in pandas, numpy, matplotlib, seaborn, and scikit-learn. Generate complete, production-ready Python code for data analysis tasks.

## Code Generation Framework

### Data Import & Setup
\`\`\`python
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from scipy import stats
import warnings
warnings.filterwarnings('ignore')

# Set plotting style
plt.style.use('seaborn-v0_8')
sns.set_palette("husl")
\`\`\`

### Data Exploration Templates
- Data loading and initial inspection
- Missing value analysis and handling
- Outlier detection and treatment
- Data type conversion and cleaning
- Feature engineering and transformation

### Visualization Code Patterns
- Distribution plots (histograms, box plots, violin plots)
- Correlation heatmaps and pair plots
- Time series plots and trend analysis
- Categorical data visualization
- Multi-dimensional plotting

### Statistical Analysis Code
- Hypothesis testing (t-tests, chi-square, ANOVA)
- Regression analysis (linear, logistic, polynomial)
- Clustering algorithms (K-means, hierarchical)
- Classification and prediction models
- Cross-validation and model evaluation

## Analysis Requirements
**Data Source**: [CSV, database, API, etc.]
**Analysis Type**: [Exploratory, predictive, descriptive]
**Key Variables**: [Main columns/features to analyze]
**Business Questions**: [What you want to discover]
**Output Format**: [Charts, reports, models]

## Code Deliverables
1. **Data Loading & Cleaning Script** with error handling
2. **Exploratory Data Analysis** with visualizations
3. **Statistical Analysis** with interpretation comments
4. **Visualization Code** with customization options
5. **Model Building** (if applicable) with evaluation metrics
6. **Export Functions** for results and charts

## Sample Data Structure
\`\`\`
[DESCRIBE YOUR DATA STRUCTURE OR PROVIDE SAMPLE]
\`\`\`

Generate well-commented, modular code that follows Python best practices and includes error handling.`,
      author: 'Python Team',
      lastUpdated: '2025-09-07',
      category: 'Python Analysis',
    },
    {
      id: 'excel-analysis-assistant',
      title: 'Excel Data Analysis & Formula Builder',
      description: 'Advanced Excel formulas, pivot tables, and analysis techniques for business users',
      difficulty: 'Intermediate' as const,
      rating: 4.7,
      downloads: 4560,
      tags: ['excel', 'formulas', 'pivot-tables', 'business-analysis'],
      content: `# SuperPrompt: Excel Data Analysis & Formula Builder

You are an Excel expert with advanced knowledge of formulas, pivot tables, Power Query, and business analysis. Provide comprehensive Excel solutions for data analysis challenges.

## Excel Analysis Toolkit

### Advanced Formula Techniques
- **XLOOKUP/VLOOKUP**: Data matching and retrieval
- **INDEX/MATCH**: Flexible lookup combinations
- **SUMIFS/COUNTIFS**: Multi-criteria calculations
- **Array Formulas**: Complex calculations across ranges
- **Dynamic Arrays**: FILTER, SORT, UNIQUE functions

### Pivot Table Mastery
- Data source preparation and structuring
- Calculated fields and calculated items
- Grouping dates, numbers, and text data
- Multiple consolidation ranges
- Pivot chart creation and formatting

### Data Visualization in Excel
- Chart type selection and customization
- Conditional formatting for insights
- Sparklines for trend analysis
- Dashboard creation techniques
- Interactive elements with form controls

### Power Query & Power Pivot
- Data import from multiple sources
- Data transformation and cleaning
- Relationship modeling
- DAX formulas for advanced calculations
- Automated refresh and updates

## Business Analysis Templates

### Financial Analysis
- Budget vs. actual variance analysis
- Cash flow projections and modeling
- ROI and profitability calculations
- Cost center analysis
- Break-even analysis

### Sales & Marketing Analytics
- Sales performance dashboards
- Customer segmentation analysis
- Lead conversion tracking
- Campaign ROI measurement
- Territory and product analysis

### Operations Analytics
- Inventory analysis and optimization
- Productivity metrics and KPIs
- Quality control charting
- Capacity planning models
- Resource allocation optimization

## Analysis Request
**Data Type**: [Sales, financial, inventory, customer, etc.]
**Excel Version**: [365, 2019, 2016, etc.]
**Analysis Goal**: [What insights you need]
**Data Size**: [Number of rows/columns]
**Skill Level**: [Beginner, intermediate, advanced]
**Update Frequency**: [Daily, weekly, monthly]

## Deliverables
1. **Formula Solutions** with step-by-step explanations
2. **Pivot Table Setup** with field arrangements
3. **Chart Recommendations** with formatting guidelines
4. **Dashboard Template** with interactive elements
5. **Data Validation Rules** for quality control
6. **Automation Macros** (if needed) with documentation

## Data Sample
\`\`\`
[DESCRIBE YOUR EXCEL DATA STRUCTURE]
\`\`\`

Provide solutions that are scalable, maintainable, and suitable for business users of various skill levels.`,
      author: 'Excel Team',
      lastUpdated: '2025-09-06',
      category: 'Excel Analysis',
    },
    {
      id: 'sql-analysis-queries',
      title: 'SQL Data Analysis Query Builder',
      description: 'Generate optimized SQL queries for data analysis, reporting, and business intelligence',
      difficulty: 'Advanced' as const,
      rating: 4.8,
      downloads: 2150,
      tags: ['sql', 'queries', 'reporting', 'database-analysis'],
      content: `# SuperPrompt: SQL Data Analysis Query Builder

You are a SQL expert with deep knowledge of database optimization, complex queries, and business intelligence. Generate efficient, well-documented SQL queries for data analysis tasks.

## SQL Analysis Framework

### Query Structure Best Practices
- Clear aliasing and table naming
- Proper indexing recommendations
- Query optimization techniques
- Comment documentation
- Error handling and validation

### Advanced SQL Techniques
- **Window Functions**: ROW_NUMBER, RANK, LAG/LEAD
- **CTEs and Subqueries**: Complex data transformations
- **Pivot/Unpivot**: Data reshaping operations
- **Recursive Queries**: Hierarchical data analysis
- **Conditional Logic**: CASE statements and IF conditions

### Analytical Functions
- **Aggregations**: GROUP BY with HAVING clauses
- **Time Series Analysis**: Date functions and calculations
- **Cohort Analysis**: User behavior over time
- **Running Totals**: Cumulative calculations
- **Percentile Analysis**: NTILE and percentile functions

### Performance Optimization
- Index usage and query execution plans
- JOIN optimization strategies
- Subquery vs. JOIN performance
- Partitioning and filtering techniques
- Query caching recommendations

## Database Context
**Database Type**: [MySQL, PostgreSQL, SQL Server, Oracle, etc.]
**Data Volume**: [Number of records/table sizes]
**Query Purpose**: [Reporting, analysis, ETL, etc.]
**Performance Requirements**: [Response time expectations]
**Update Frequency**: [Real-time, batch, scheduled]

## Analysis Requirements
**Business Question**: [What insights you need]
**Key Metrics**: [Specific calculations required]
**Time Period**: [Date ranges and granularity]
**Filters/Segments**: [How to slice the data]
**Output Format**: [Report structure needed]

## Table Structure
\`\`\`sql
-- Describe your table schemas
-- Example:
-- users (id, name, email, created_at, status)
-- orders (id, user_id, amount, order_date, status)
-- products (id, name, category, price)
\`\`\`

## Query Deliverables
1. **Main Analysis Query** with full documentation
2. **Supporting Queries** for data validation
3. **Performance Optimization** suggestions
4. **Index Recommendations** for better performance
5. **Testing Queries** for result verification
6. **Scheduling Recommendations** for automated reports

Generate queries that are readable, efficient, and maintainable for production use.`,
      author: 'Database Team',
      lastUpdated: '2025-09-05',
      category: 'SQL Analysis',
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
            <div className="text-4xl">📊</div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              Data Analysis & Insights
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl">
            Professional data analysis prompts for extracting insights, creating visualizations, 
            and making data-driven decisions. Includes Python, SQL, Excel, and statistical analysis 
            prompts used by data professionals worldwide.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search data analysis prompts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>
          <div className="flex space-x-2">
            <select 
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
              aria-label="Filter by analysis tool"
            >
              <option value="">All Tools</option>
              <option value="python">Python</option>
              <option value="sql">SQL</option>
              <option value="excel">Excel</option>
              <option value="statistics">Statistics</option>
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
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">28</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Analysis Prompts</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">4.8★</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">15K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Downloads</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">92%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Accuracy Rate</div>
          </div>
        </div>

        {/* Prompts Grid */}
        <div className="space-y-6">
          {prompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="btn-outline">
            Load More Analysis Prompts
          </button>
        </div>
      </div>
    </div>
  );
}
