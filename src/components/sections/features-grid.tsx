export function FeaturesGrid() {
  const features = [
    {
      title: "Optimized Prompts",
      description: "Battle-tested prompts for every development scenario",
      icon: "🎯"
    },
    {
      title: "Pre-built Contexts",
      description: "Ready-to-use contexts for different project types",
      icon: "🔧"
    },
    {
      title: "Best Practices",
      description: "Industry-proven methodologies and guidelines",
      icon: "⭐"
    },
    {
      title: "Professional Quality",
      description: "Angular-inspired design and documentation",
      icon: "💎"
    }
  ];

  return (
    <section className="py-20 px-4">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why SuperPrompt?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Everything you need to master AI-powered development
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="card-body">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
