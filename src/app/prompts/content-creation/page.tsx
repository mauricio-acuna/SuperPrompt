import Link from 'next/link';
import { ArrowLeft, Copy, Star, Download, Eye, Filter, Search, Heart } from 'lucide-react';

export default function ContentCreationPage() {
  const prompts = [
    {
      id: 'blog-post-creator',
      title: 'Professional Blog Post Creator',
      description: 'Generate engaging, SEO-optimized blog posts with research, structure, and compelling content',
      difficulty: 'Intermediate',
      rating: 4.9,
      downloads: 5670,
      tags: ['blogging', 'seo', 'content-marketing', 'copywriting'],
      content: `# SuperPrompt: Professional Blog Post Creator

You are an expert content marketing strategist and SEO copywriter with 8+ years of experience creating viral blog content. Create a comprehensive, engaging blog post that drives traffic and converts readers.

## Content Requirements

### SEO Optimization
- Primary keyword integration (natural placement)
- Meta title and description
- Header structure (H1, H2, H3) with keyword variations
- Internal and external linking opportunities
- Image alt text suggestions

### Content Structure
1. **Compelling Headline** (5 variations)
2. **Hook Introduction** (grab attention in first 50 words)
3. **Value-Driven Body** (actionable insights)
4. **Engaging Conclusion** (call-to-action)
5. **Bonus Section** (additional resources)

### Writing Style
- Conversational yet professional tone
- Short paragraphs (2-3 sentences max)
- Bullet points and numbered lists
- Data and statistics integration
- Personal anecdotes or case studies

### Engagement Elements
- Questions to readers
- Interactive elements suggestions
- Social media pull quotes
- Key takeaways boxes
- FAQ section

## Content Brief
**Topic**: [Your blog post topic]
**Target Audience**: [Demographics and psychographics]
**Primary Keyword**: [Main SEO keyword]
**Word Count**: [Target length: 1000-3000 words]
**Brand Voice**: [Professional, casual, authoritative, etc.]
**Goal**: [Traffic, leads, brand awareness, etc.]

## Additional Context
**Industry**: [Your industry/niche]
**Competitor Analysis**: [Key competitors to outrank]
**Unique Angle**: [What makes this post different]
**Resources Available**: [Studies, data, interviews, etc.]

## Deliverables
1. **5 Headline Options** with click-through potential scores
2. **Complete Blog Post** with formatting markup
3. **SEO Meta Data** (title, description, keywords)
4. **Content Promotion Strategy** (social media, outreach)
5. **Performance Metrics** to track success

Please create content that educates, engages, and converts while maintaining E-A-T (Expertise, Authoritativeness, Trustworthiness) standards.`,
      author: 'Content Team',
      lastUpdated: '2025-09-08',
      category: 'Content Writing',
      featured: true,
    },
    {
      id: 'social-media-campaign',
      title: 'Social Media Campaign Generator',
      description: 'Create cohesive multi-platform social media campaigns with engaging content and strategy',
      difficulty: 'Advanced',
      rating: 4.8,
      downloads: 4230,
      tags: ['social-media', 'campaign', 'engagement', 'branding'],
      content: `# SuperPrompt: Social Media Campaign Generator

You are a social media marketing expert with proven experience in creating viral campaigns across all major platforms. Design a comprehensive social media campaign that maximizes engagement and achieves specific business objectives.

## Campaign Strategy Framework

### Platform Analysis
- **Instagram**: Visual storytelling, hashtag strategy, Stories/Reels
- **LinkedIn**: Professional content, thought leadership, B2B networking
- **Twitter/X**: Real-time engagement, trending topics, conversations
- **TikTok**: Creative videos, trending sounds, viral challenges
- **Facebook**: Community building, event promotion, detailed posts
- **YouTube**: Long-form content, tutorials, brand storytelling

### Content Pillars (80/20 Rule)
1. **Educational Content (40%)**: Tips, tutorials, industry insights
2. **Entertainment (20%)**: Memes, behind-scenes, fun content
3. **Inspirational (20%)**: Success stories, motivational posts
4. **Promotional (20%)**: Product features, offers, announcements

### Campaign Components
- Campaign theme and messaging
- Visual brand guidelines
- Content calendar (30-day plan)
- Hashtag strategy per platform
- Influencer collaboration opportunities
- User-generated content ideas
- Community engagement tactics

## Campaign Brief
**Campaign Goal**: [Brand awareness, lead generation, sales, etc.]
**Target Audience**: [Demographics, interests, behaviors]
**Budget Range**: [Organic, paid, or mixed approach]
**Timeline**: [Campaign duration and key dates]
**Brand**: [Company name, industry, brand personality]
**Key Message**: [Core message to communicate]

## Platform-Specific Requirements
**Primary Platforms**: [Which platforms to focus on]
**Content Types**: [Video, images, carousel, stories, etc.]
**Posting Frequency**: [Daily, weekly schedule preferences]
**Engagement Strategy**: [How to interact with audience]

## Success Metrics
- Reach and impressions
- Engagement rate (likes, comments, shares)
- Click-through rate to website
- Conversion rate and ROI
- Follower growth
- Brand mention sentiment

## Deliverables
1. **Campaign Strategy Document** with objectives and KPIs
2. **30-Day Content Calendar** with post ideas and timing
3. **Visual Content Guidelines** and template suggestions
4. **Hashtag Research** with platform-specific recommendations
5. **Engagement Playbook** for community management
6. **Performance Tracking Template** with key metrics

Create a campaign that builds authentic connections while driving measurable business results.`,
      author: 'Social Media Team',
      lastUpdated: '2025-09-07',
      category: 'Social Media',
    },
    {
      id: 'copywriting-conversion',
      title: 'High-Converting Sales Copy Creator',
      description: 'Write persuasive sales copy that converts visitors into customers using proven frameworks',
      difficulty: 'Advanced',
      rating: 4.9,
      downloads: 3890,
      tags: ['copywriting', 'sales', 'conversion', 'persuasion'],
      content: `# SuperPrompt: High-Converting Sales Copy Creator

You are a direct response copywriter with expertise in conversion optimization and consumer psychology. Create compelling sales copy that persuades readers to take action using proven copywriting frameworks and psychological triggers.

## Copywriting Frameworks

### AIDA Formula
- **Attention**: Hook that stops scrolling
- **Interest**: Build desire through benefits
- **Desire**: Create urgency and FOMO
- **Action**: Clear, compelling call-to-action

### PAS Formula
- **Problem**: Identify pain points
- **Agitation**: Amplify the pain
- **Solution**: Present your offer as relief

### Before/After/Bridge
- Current situation (Before)
- Desired outcome (After)
- Your product/service (Bridge)

### The 4 U's Headline Formula
- **Urgent**: Time-sensitive element
- **Unique**: Different from competition
- **Ultra-specific**: Precise numbers/details
- **Useful**: Clear benefit statement

## Psychological Triggers
1. **Scarcity**: Limited time/quantity
2. **Social Proof**: Testimonials, reviews, numbers
3. **Authority**: Expertise, credentials, endorsements
4. **Reciprocity**: Free value, bonuses, gifts
5. **Commitment**: Risk reversal, guarantees
6. **Contrast**: Before/after, with/without

## Copy Requirements
**Product/Service**: [What you're selling]
**Target Audience**: [Ideal customer profile]
**Price Point**: [Cost and payment options]
**Unique Value Proposition**: [What makes you different]
**Main Benefit**: [Primary outcome for customers]
**Key Features**: [Top 3-5 product features]
**Objections**: [Common customer concerns]
**Guarantees**: [Risk reversal offers]

## Market Research
**Competitor Analysis**: [Who are your main competitors]
**Customer Pain Points**: [What problems do they face]
**Buying Triggers**: [What motivates purchase decisions]
**Language Patterns**: [How does your audience speak]

## Copy Deliverables
1. **Headlines** (10 variations with A/B testing recommendations)
2. **Complete Sales Page** with conversion-optimized structure
3. **Email Sequence** (5-7 emails for nurturing leads)
4. **Ad Copy Variations** for different platforms
5. **FAQ Section** addressing common objections
6. **CTA Options** with urgency and benefit focus

## Copy Structure
- Attention-grabbing headline
- Problem identification and agitation
- Solution introduction with benefits
- Social proof and credibility indicators
- Feature/benefit breakdown
- Objection handling
- Risk reversal and guarantees
- Urgency and scarcity elements
- Strong call-to-action
- P.S. section with final incentive

Focus on emotional connection first, logical justification second. Write copy that feels like a conversation with your ideal customer.`,
      author: 'Conversion Team',
      lastUpdated: '2025-09-06',
      category: 'Copywriting',
    },
    {
      id: 'email-marketing-sequence',
      title: 'Email Marketing Sequence Builder',
      description: 'Design automated email sequences that nurture leads and drive conversions',
      difficulty: 'Intermediate',
      rating: 4.7,
      downloads: 2980,
      tags: ['email-marketing', 'automation', 'nurturing', 'retention'],
      content: `# SuperPrompt: Email Marketing Sequence Builder

You are an email marketing specialist with expertise in automation, segmentation, and conversion optimization. Create a strategic email sequence that nurtures leads, builds relationships, and drives consistent sales.

## Email Sequence Strategy

### Welcome Series (Days 1-7)
1. **Immediate Welcome** (0 minutes): Thank you + expectation setting
2. **Value Delivery** (Day 1): Free resource or quick win
3. **Brand Story** (Day 2): Behind-the-scenes, founder story
4. **Social Proof** (Day 3): Customer success stories
5. **Education** (Day 4): Industry insights, tips
6. **Community** (Day 5): Join social groups, engage
7. **Soft Pitch** (Day 7): Introduction to products/services

### Nurture Sequence (Ongoing)
- Educational content (40%)
- Entertainment/personal content (30%)
- Product promotions (20%)
- Customer spotlights (10%)

### Re-engagement Campaign
- "We miss you" emotional appeal
- Exclusive comeback offer
- Survey for feedback
- Win-back incentive
- Final goodbye (unsubscribe warning)

## Email Components

### Subject Line Formulas
- Curiosity: "The secret that changed everything..."
- Benefit: "How to [achieve goal] in [timeframe]"
- Personal: "[Name], this reminded me of you"
- Urgency: "24 hours left: [offer]"
- Question: "Quick question about [topic]?"

### Email Structure
1. **Pre-header**: Supplement to subject line
2. **Personal Greeting**: Use first name, conversational tone
3. **Opening Hook**: Story, question, or bold statement
4. **Value Content**: Tips, insights, entertainment
5. **Call-to-Action**: Clear, action-oriented button
6. **Signature**: Personal touch, contact info
7. **P.S.**: Additional value or urgency

## Sequence Requirements
**Business Type**: [E-commerce, SaaS, Coaching, etc.]
**Target Audience**: [Demographics and psychographics]
**Sequence Goal**: [Welcome, nurture, sales, retention]
**Sequence Length**: [Number of emails and timeline]
**Brand Voice**: [Professional, casual, humorous, etc.]
**Key Products/Services**: [What you want to promote]

## Personalization Elements
**Segmentation**: [How to divide your audience]
**Dynamic Content**: [Personalization based on behavior]
**Triggers**: [What actions start the sequence]
**Preferences**: [How subscribers can customize]

## Performance Metrics
- Open rates (target: 20-25%)
- Click-through rates (target: 2-5%)
- Conversion rates (target: 1-3%)
- Unsubscribe rates (keep under 2%)
- Revenue per email
- List growth rate

## Deliverables
1. **Complete Email Sequence** with subject lines and content
2. **Segmentation Strategy** for different audience groups
3. **A/B Testing Plan** for optimization
4. **Automation Workflow** diagram and triggers
5. **Performance KPIs** and tracking recommendations
6. **Email Design Guidelines** for consistent branding

Create emails that feel personal, provide genuine value, and build lasting relationships with your audience.`,
      author: 'Email Team',
      lastUpdated: '2025-09-05',
      category: 'Email Marketing',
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
            <div className="text-4xl">✍️</div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100">
              Content Creation & Marketing
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl">
            Professional content creation prompts for blogs, social media, email marketing, 
            and sales copy. Create engaging content that converts visitors into customers 
            and builds lasting brand relationships.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search content creation prompts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            />
          </div>
          <div className="flex space-x-2">
            <select 
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
              aria-label="Filter by content type"
            >
              <option value="">All Content Types</option>
              <option value="blogging">Blog Posts</option>
              <option value="social-media">Social Media</option>
              <option value="email">Email Marketing</option>
              <option value="copywriting">Sales Copy</option>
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
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">24</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Content Prompts</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">4.8★</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">18K+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Downloads</div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">95%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Success Rate</div>
          </div>
        </div>

        {/* Prompts Grid */}
        <div className="space-y-6">
          {prompts.map((prompt) => (
            <div
              key={prompt.id}
              className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow ${
                prompt.featured ? 'ring-2 ring-primary-500/20 bg-gradient-to-r from-primary-50/50 to-transparent dark:from-primary-900/20' : ''
              }`}
            >
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left: Prompt Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                          {prompt.title}
                        </h3>
                        {prompt.featured && (
                          <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            <Heart className="h-3 w-3 fill-current" />
                            <span>Featured</span>
                          </div>
                        )}
                      </div>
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
            Load More Content Prompts
          </button>
        </div>
      </div>
    </div>
  );
}
