export function PopularPrompts() {
  return (
    <section className="py-20 px-4">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Popular Prompts</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Most used prompts by the community
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card">
              <div className="card-body">
                <h3 className="text-lg font-semibold mb-2">Code Review Assistant</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Comprehensive code review with suggestions and best practices
                </p>
                <div className="flex justify-between items-center">
                  <span className="badge-primary">Development</span>
                  <span className="text-sm text-gray-500">⭐ 4.9</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
