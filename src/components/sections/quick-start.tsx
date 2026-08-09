export function QuickStart() {
  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-900">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Quick Start</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Get up and running in minutes
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 rounded-lg p-6 text-green-400 font-mono text-sm">
            <div className="mb-2"># Clone the repository</div>
            <div className="mb-2">git clone https://github.com/mauricio-acuna-labs/SuperPrompt.git</div>
            <div className="mb-2"></div>
            <div className="mb-2"># Install dependencies</div>
            <div className="mb-2">npm install</div>
            <div className="mb-2"></div>
            <div className="mb-2"># Start development server</div>
            <div>npm run dev</div>
          </div>
        </div>
      </div>
    </section>
  );
}
