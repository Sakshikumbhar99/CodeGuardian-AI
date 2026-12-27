
const features = [
  {
    icon: '🔍',
    title: 'Bug Detection',
    description:
      'Identify potential bugs, logical errors, and code issues using static code analysis.',
  },
  {
    icon: '🔒',
    title: 'Security Analysis',
    description:
      'Detect common security vulnerabilities and risky coding patterns in Java applications.',
  },
  {
    icon: '⚡',
    title: 'Performance Insights',
    description:
      'Find inefficient code patterns and receive suggestions to improve performance.',
  },
  {
    icon: '🤖',
    title: 'AI-Powered Suggestions',
    description:
      'Understand code issues with AI-generated explanations and improvement recommendations.',
  },
  {
    icon: '📊',
    title: 'Code Quality Reports',
    description:
      'Get organized review reports with issue severity and detailed findings.',
  },
  {
    icon: '📝',
    title: 'Review History',
    description:
      'Access previous code reviews and track code quality improvements over time.',
  },
]

function FeaturesSection() {
  return (
    <section className="bg-slate-900 px-6 py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Features
          </p>

          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            Everything You Need for Better Code
          </h2>

          <p className="mx-auto max-w-2xl text-gray-400">
            Analyze, understand, and improve your Java code with
            intelligent code review capabilities.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-800 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-blue-500/50"
            >
              <div className="mb-5 text-3xl">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-xl font-semibold text-white">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default FeaturesSection
