import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative py-20 px-4 text-center bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container-custom">
        <h1 className="text-5xl md:text-7xl font-bold text-gradient-primary mb-6">
          SuperPrompt
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
          The ultimate platform for professional AI-powered software development. 
          Optimized prompts, pre-built contexts, and best practices.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/getting-started" className="btn-primary">
            Get Started
          </Link>
          <Link href="/prompts" className="btn-outline">
            View Prompts
          </Link>
        </div>
      </div>
    </section>
  );
}
