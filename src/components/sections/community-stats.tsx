export function CommunityStats() {
  const stats = [
    { label: "Active Developers", value: "10K+" },
    { label: "Prompt Templates", value: "500+" },
    { label: "Code Examples", value: "1K+" },
    { label: "Success Rate", value: "95%" }
  ];

  return (
    <section className="py-20 px-4 bg-primary-600 text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Join the Community</h2>
          <p className="text-xl opacity-90">
            Thousands of developers trust SuperPrompt
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
