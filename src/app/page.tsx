import Link from 'next/link';
import { Hero } from '@/components/sections/hero';
import { FeaturesGrid } from '@/components/sections/features-grid';
import { QuickStart } from '@/components/sections/quick-start';
import { PopularPrompts } from '@/components/sections/popular-prompts';
import { CommunityStats } from '@/components/sections/community-stats';
import { Newsletter } from '@/components/sections/newsletter';

export default function HomePage() {
  return (
    <main className='flex min-h-screen flex-col'>
      {/* Hero Section */}
      <Hero />

      {/* Features Grid */}
      <FeaturesGrid />

      {/* Quick Start Guide */}
      <QuickStart />

      {/* Popular Prompts Preview */}
      <PopularPrompts />

      {/* Community Stats */}
      <CommunityStats />

      {/* Newsletter Signup */}
      <Newsletter />
    </main>
  );
}
